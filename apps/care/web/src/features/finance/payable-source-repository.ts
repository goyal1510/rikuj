"use client";
import {
  payableSourceInputSchema,
  payableSourceEventSchema,
  type PayableSourceInput,
  type PayableSourceEventInput,
  type PayableSourceView,
} from "@rikuj/care-contracts/payable-source-view";
import {
  createSourceWorkStore,
  type SourceWorkState,
} from "../local/source-work-store";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import {
  getPurchaseOrder,
  purchaseOrderStore,
} from "../purchasing/order-repository";
import {
  getGoodsReceipt,
  goodsReceiptStore,
} from "../purchasing/receipt-repository";
type State = SourceWorkState<PayableSourceView>;
const { store: payableSourceStore, transact } =
  createSourceWorkStore<PayableSourceView>(
    "rikuj.local.payable-sources.v1",
    "Obligation Source Is Unavailable",
  );
export { payableSourceStore };
const ref = (prefix: string, state: State, context: LocalActionContext) =>
  `${context.organizationId === "savera" ? "SVR" : "RVB"}-${prefix}-${String(state.next).padStart(8, "0")}`;
export const payableSourceRepository = {
  record(input: PayableSourceInput, context: LocalActionContext, key: string) {
    const data = payableSourceInputSchema.parse(input);
    return transact(context, key, { op: "record", data }, (state) => {
      let orderSnapshot: PayableSourceView["orderSnapshot"],
        receiptSnapshot: PayableSourceView["receiptSnapshot"];
      if (data.orderId) {
        const order = getPurchaseOrder(data.orderId, context),
          version = order.versions.find(
            (version) => version.version === data.orderVersion,
          );
        if (!version) throw new Error("Order Version Is Unavailable");
        orderSnapshot = {
          publicId: order.publicId,
          version: version.version,
          supplierName: version.supplierName,
          sourceIssueRecorded: !!version.sourceIssue,
          items: version.items.map(
            ({ lineId, description, quantity, unitText }) => ({
              lineId,
              description,
              quantity,
              unitText,
            }),
          ),
        };
      }
      if (data.goodsReceiptId) {
        const receipt = getGoodsReceipt(data.goodsReceiptId, context);
        if (
          data.orderId &&
          (receipt.orderId !== data.orderId ||
            receipt.orderVersion !== data.orderVersion)
        )
          throw new Error("Select The Receipt's Exact Order Version");
        receiptSnapshot = {
          publicId: receipt.publicId,
          orderId: receipt.orderId,
          orderVersion: receipt.orderVersion,
          lineId: receipt.lineId,
          deliveredQuantity: receipt.deliveredQuantity,
          deliveredUnit: receipt.deliveredUnit,
          acceptedQuantity: receipt.acceptance?.acceptedQuantity,
          heldQuantity: receipt.acceptance?.heldQuantity,
          rejectedQuantity: receipt.acceptance?.rejectedQuantity,
          decisionUnit: receipt.acceptance?.unitText,
          acceptanceRecordedAt: receipt.acceptance?.recordedAt,
        };
      }
      const row: PayableSourceView = {
        ...data,
        publicId: ref("PAY", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        orderSnapshot,
        receiptSnapshot,
        events: [],
      };
      return {
        state: { ...state, next: state.next + 1, rows: [...state.rows, row] },
        row,
      };
    });
  },
  evidence(
    id: string,
    expectedEvents: number,
    input: PayableSourceEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = payableSourceEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current) throw new Error("Obligation Not Found In This Workspace");
        if (current.events.length !== expectedEvents)
          throw new Error("Obligation Changed; Reload Before Saving");
        const row: PayableSourceView = {
          ...current,
          events: [
            ...current.events,
            {
              ...data,
              publicId: ref("PSE", state, context),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
              documents: [],
            },
          ],
        };
        return {
          state: {
            ...state,
            next: state.next + 1,
            rows: state.rows.map((item) => (item.publicId === id ? row : item)),
          },
          row,
        };
      },
    );
  },
};
export function payableSourceReview(row: PayableSourceView) {
  const notes = [
    "Payable Balance And Bank Realisation Are Not Established By These Reports",
  ];
  if (!row.events.some((event) => event.kind === "acceptance"))
    notes.push("No Supplied Invoice Acceptance Recorded");
  if (row.orderSnapshot) {
    const current = purchaseOrderStore
      .read()
      .orders.find(
        (item) =>
          item.publicId === row.orderSnapshot?.publicId &&
          item.organizationId === row.organizationId &&
          item.facilityId === row.facilityId,
      );
    if (
      !current?.versions.some(
        (version) => version.version === row.orderSnapshot!.version,
      )
    )
      notes.push(
        "Linked Order Version Is Unavailable; Captured Version Retained",
      );
    else if (current.versions.at(-1)?.version !== row.orderSnapshot.version)
      notes.push("Newer Order Version Needs Review; Captured Version Retained");
    if (row.counterpartyName !== row.orderSnapshot.supplierName)
      notes.push("Reported Counterparty Differs From Linked Order Supplier");
  }
  if (row.receiptSnapshot) {
    const current = goodsReceiptStore
      .read()
      .deliveries.find(
        (item) =>
          item.publicId === row.receiptSnapshot?.publicId &&
          item.organizationId === row.organizationId &&
          item.facilityId === row.facilityId,
      );
    if (!current)
      notes.push(
        "Linked Goods Receipt Is Unavailable; Captured Receipt Context Retained",
      );
    else if (
      current.acceptance?.recordedAt !==
      row.receiptSnapshot.acceptanceRecordedAt
    )
      notes.push(
        "Later Goods Acceptance Needs Review; Captured Receipt Context Retained",
      );
  }

  return notes;
}
