"use client";
import {
  purchaseOrderSchema,
  type PurchaseOrderInput,
  type PurchaseOrderView,
  type PurchaseOrderVersion,
} from "@rikuj/care-contracts/purchasing-view";
import {
  sourceEvidenceSchema,
  type SourceEvidenceInput,
} from "@rikuj/care-contracts/source-evidence-view";
import {
  appendVersion,
  recordLatestVersionFact,
} from "@rikuj/values/version-history";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
import { getPurchaseRequest } from "./request-repository";
type State = {
  version: 1;
  next: number;
  orders: PurchaseOrderView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, orders: [], receipts: {} };
export const purchaseOrderStore = createBrowserStore(
  "rikuj.local.purchase-orders.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.orders) && state.receipts
      ? state
      : initial;
  },
);
export function getPurchaseOrder(
  publicId: string,
  context: LocalActionContext,
) {
  const row = purchaseOrderStore
    .read()
    .orders.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row) throw new Error("Purchase Order Not Available In This Workspace");
  return row;
}
export const purchaseOrderRepository = {
  save(
    input: PurchaseOrderInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    basis?: number,
  ) {
    assertLocalDuty(context, "operations");
    const data = purchaseOrderSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = purchaseOrderStore.read();
    const signature = JSON.stringify({
      action: "save",
      data,
      context,
      publicId,
      basis,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For Different Order Details");
      return getPurchaseOrder(prior.publicId, context);
    }
    const existing = publicId ? getPurchaseOrder(publicId, context) : undefined;
    const latest = existing?.versions.at(-1);
    if (existing && latest?.version !== basis)
      throw new Error("Order Changed; Reload Before Saving");
    if (existing && !data.changeReason)
      throw new Error("Record Why This Order Version Changes");
    let next = state.next;
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const ref = (kind: string) =>
      `${prefix}-${kind}-${String(next++).padStart(8, "0")}`;
    const seen = new Set<string>();
    const items = data.items.map((item) => {
      if (
        item.lineId &&
        !latest?.items.some((line) => line.lineId === item.lineId)
      )
        throw new Error("Order Line Does Not Belong To The Prior Version");
      if (item.lineId && seen.has(item.lineId))
        throw new Error("Order Lines Must Be Distinct");
      const lineId = item.lineId ?? ref("POL");
      seen.add(lineId);
      if (
        item.productId &&
        !directoryRepository.get("products", item.productId, context)
      )
        throw new Error("Product Not Available In This Workspace");
      const links = new Set<string>();
      for (const link of item.requestLinks) {
        const request = getPurchaseRequest(link.requestId, context);
        if (!request.items.some((line) => line.publicId === link.itemId))
          throw new Error("Requested Item Does Not Belong To This Request");
        const pair = `${link.requestId}:${link.itemId}`;
        if (links.has(pair))
          throw new Error("Requested Item Is Linked Twice To This Line");
        links.add(pair);
      }
      return { ...item, lineId };
    });
    const version: PurchaseOrderVersion = {
      ...data,
      items,
      version: (latest?.version ?? 0) + 1,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const row: PurchaseOrderView = {
      publicId: existing?.publicId ?? ref("POR"),
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      versions: appendVersion(existing?.versions ?? [], basis ?? 0, version),
    };
    purchaseOrderStore.write({
      ...state,
      next,
      orders: existing
        ? state.orders.map((order) =>
            order.publicId === row.publicId ? row : order,
          )
        : [...state.orders, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  recordSourceIssue(
    publicId: string,
    version: number,
    input: SourceEvidenceInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = sourceEvidenceSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = purchaseOrderStore.read();
    const signature = JSON.stringify({
      action: "source_issue",
      publicId,
      version,
      data,
      context,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For A Different Order Event");
      return getPurchaseOrder(prior.publicId, context);
    }
    const row = getPurchaseOrder(publicId, context);
    const saved = {
      ...row,
      versions: recordLatestVersionFact(row.versions, version, "sourceIssue", {
        ...data,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      }),
    };
    purchaseOrderStore.write({
      ...state,
      orders: state.orders.map((order) =>
        order.publicId === publicId ? saved : order,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
