"use client";
import {
  purchaseRequestSchema,
  type PurchaseRequestInput,
  type PurchaseRequestView,
} from "@rikuj/care-contracts/purchasing-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
type State = {
  version: 1;
  next: number;
  requests: PurchaseRequestView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, requests: [], receipts: {} };
export const purchaseRequestStore = createBrowserStore(
  "rikuj.local.purchase-requests.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.requests) &&
      state.receipts
      ? state
      : initial;
  },
);
export function getPurchaseRequest(
  publicId: string,
  context: LocalActionContext,
) {
  const row = purchaseRequestStore
    .read()
    .requests.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row) throw new Error("Purchase Request Not Available In This Workspace");
  return row;
}
export const purchaseRequestRepository = {
  create(
    input: PurchaseRequestInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = purchaseRequestSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const signature = JSON.stringify({ action: "request", data, context });
    const state = purchaseRequestStore.read();
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For Different Request Details",
        );
      return getPurchaseRequest(prior.publicId, context);
    }
    for (const item of data.items)
      if (
        item.productId &&
        !directoryRepository.get("products", item.productId, context)
      )
        throw new Error("Requested Product Not Available In This Workspace");
    let next = state.next;
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const ref = (kind: string) =>
      `${prefix}-${kind}-${String(next++).padStart(8, "0")}`;
    const row: PurchaseRequestView = {
      ...data,
      publicId: ref("PRQ"),
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      items: data.items.map((item) => ({ ...item, publicId: ref("PRL") })),
    };
    purchaseRequestStore.write({
      ...state,
      next,
      requests: [...state.requests, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
};
