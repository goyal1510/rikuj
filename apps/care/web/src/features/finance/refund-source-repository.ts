"use client";
import {
  refundSourceInputSchema,
  refundSourceEventSchema,
  type RefundSourceInput,
  type RefundSourceEventInput,
  type RefundSourceView,
} from "@rikuj/care-contracts/refund-source-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { selectLocalSourceDocuments } from "../documents/source-selection";
import { getCollection, collectionStore } from "./collection-repository";
type State = {
  version: 1;
  next: number;
  rows: RefundSourceView[];
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
export const refundSourceStore = createBrowserStore<State>(
  "rikuj.local.refund-sources.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  },
);
function check(context: LocalActionContext, patientId?: string) {
  assertLocalDuty(context, "finance");
  if (patientId && !patientRepository.get(context, patientId))
    throw new Error("Patient Not Found In This Workspace");
}
function documents(
  ids: string[],
  patientId: string | undefined,
  context: LocalActionContext,
) {
  if (ids.length && !patientId)
    throw new Error(
      "Associate A Local Patient Before Selecting Their Documents",
    );
  return ids.length ? selectLocalSourceDocuments(ids, patientId!, context) : [];
}
function transact(
  context: LocalActionContext,
  key: string,
  input: unknown,
  change: (state: State) => { state: State; row: RefundSourceView },
) {
  assertLocalDuty(context, "finance");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = refundSourceStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = state.rows.find(
      (row) => row.publicId === prior.id && inLocalScope(row, context),
    );
    if (!row) throw new Error("Refund Source Is Unavailable");
    return row;
  }
  const result = change(state);
  refundSourceStore.write({
    ...result.state,
    receipts: {
      ...state.receipts,
      [key]: { signature, id: result.row.publicId },
    },
  });
  return result.row;
}
const ref = (prefix: string, state: State, context: LocalActionContext) =>
  `${context.organizationId === "savera" ? "SVR" : "RVB"}-${prefix}-${String(state.next).padStart(8, "0")}`;
export const refundSourceRepository = {
  record(input: RefundSourceInput, context: LocalActionContext, key: string) {
    const data = refundSourceInputSchema.parse(input);
    check(context, data.patientId);
    return transact(context, key, { op: "record", data }, (state) => {
      let collectionSnapshot: RefundSourceView["collectionSnapshot"];
      if (data.collectionId) {
        const collection = getCollection(data.collectionId, context);
        if (collection.patientId && collection.patientId !== data.patientId)
          throw new Error("Confirm The Same Patient As The Linked Collection");
        const last = collection.events.at(-1);
        collectionSnapshot = {
          publicId: collection.publicId,
          reportedAmount: collection.reportedAmount,
          currency: collection.currency,
          payerContext: collection.payerContext,
          recipientContext: collection.recipientContext,
          latestSourceEvidence: last
            ? {
                publicId: last.publicId,
                outcome: last.outcome,
                amount: last.amount,
                currency: last.currency,
              }
            : undefined,
        };
      }
      const row: RefundSourceView = {
        ...data,
        publicId: ref("RFD", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        collectionSnapshot,
        documents: documents(data.documentIds, data.patientId, context),
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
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
    input: RefundSourceEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = refundSourceEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current)
          throw new Error("Refund Source Not Found In This Workspace");
        check(context, current.patientId);
        if (current.events.length !== expectedEvents)
          throw new Error("Refund Source Changed; Reload Before Saving");
        const row = {
          ...current,
          events: [
            ...current.events,
            {
              ...data,
              publicId: ref("RFS", state, context),
              documents: documents(
                data.documentIds,
                current.patientId,
                context,
              ),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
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
export function refundSourceReview(row: RefundSourceView) {
  const notes: string[] = [];
  if (!row.patientId) notes.push("Patient Association Is Unmatched");
  if (row.collectionSnapshot) {
    if (row.collectionSnapshot.latestSourceEvidence?.outcome !== "received")
      notes.push("Original Collection Receipt Was Not Established At Capture");
    const current = collectionStore
      .read()
      .collections.find(
        (item) =>
          item.publicId === row.collectionId &&
          item.organizationId === row.organizationId &&
          item.facilityId === row.facilityId,
      );
    if (!current)
      notes.push(
        "Original Collection Is Unavailable; Captured Evidence Retained",
      );
    else if (
      current.events.at(-1)?.publicId !==
      row.collectionSnapshot.latestSourceEvidence?.publicId
    )
      notes.push(
        "Later Collection Evidence Needs Review; Original Snapshot Retained",
      );
  } else notes.push("Original Collection Is Not Linked");
  if (!row.events.some((event) => event.kind === "decision"))
    notes.push("No Supplied Decision Recorded");
  return notes;
}
