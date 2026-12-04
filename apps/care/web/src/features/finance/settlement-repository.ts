"use client";
import {
  settlementInputSchema,
  settlementEventSchema,
  settlementReviewSchema,
  settlementComparison,
  type SettlementInput,
  type SettlementEventInput,
  type SettlementReviewInput,
  type SettlementView,
} from "@rikuj/care-contracts/settlement-view";
import {
  createSourceWorkStore,
  type SourceWorkState,
} from "../local/source-work-store";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import { getCollection, collectionStore } from "./collection-repository";
type State = SourceWorkState<SettlementView>;
const { store: settlementStore, transact } =
  createSourceWorkStore<SettlementView>(
    "rikuj.local.settlement-sources.v1",
    "Settlement Source Is Unavailable",
  );
export { settlementStore };
const ref = (prefix: string, state: State, context: LocalActionContext) =>
  `${context.organizationId === "savera" ? "SVR" : "RVB"}-${prefix}-${String(state.next).padStart(8, "0")}`;
export const settlementRepository = {
  record(input: SettlementInput, context: LocalActionContext, key: string) {
    const data = settlementInputSchema.parse(input);
    return transact(context, key, { op: "record", data }, (state) => {
      const collectionSnapshots = [...new Set(data.collectionIds)].map((id) => {
        const row = getCollection(id, context),
          last = row.events.at(-1);
        return {
          publicId: row.publicId,
          reportedAmount: row.reportedAmount,
          currency: row.currency,
          patientId: row.patientId,
          latestEvidenceId: last?.publicId,
          receiptOutcome: last?.outcome,
          receiptAmount: last?.amount,
          receiptCurrency: last?.currency,
        };
      });
      const row: SettlementView = {
        ...data,
        collectionIds: collectionSnapshots.map((row) => row.publicId),
        collectionSnapshots,
        publicId: ref("SET", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        events: [],
        reviews: [],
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
    input: SettlementEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = settlementEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current) throw new Error("Settlement Not Found In This Workspace");
        if (current.events.length !== expectedEvents)
          throw new Error("Settlement Changed; Reload Before Saving");
        const row: SettlementView = {
          ...current,
          events: [
            ...current.events,
            {
              ...data,
              publicId: ref("SSE", state, context),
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
  review(
    id: string,
    expectedEvents: number,
    expectedReviews: number,
    input: SettlementReviewInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = settlementReviewSchema.parse(input);
    return transact(
      context,
      key,
      { op: "review", id, expectedEvents, expectedReviews, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current) throw new Error("Settlement Not Found In This Workspace");
        if (
          current.events.length !== expectedEvents ||
          current.reviews.length !== expectedReviews
        )
          throw new Error("Settlement Changed; Reload Before Saving");
        const row: SettlementView = {
          ...current,
          reviews: [
            ...current.reviews,
            {
              ...data,
              publicId: ref("SRV", state, context),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
              basedOnEventIds: current.events.map((event) => event.publicId),
              collectionEvidenceIds: current.collectionSnapshots.map(
                (item) => item.latestEvidenceId,
              ),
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
export function settlementReviewNotes(row: SettlementView) {
  const notes = [...settlementComparison(row).notes];
  if (!row.collectionSnapshots.length)
    notes.push("No Local Collection Association");
  if (
    row.collectionSnapshots.some((item) => item.receiptOutcome !== "received")
  )
    notes.push("Captured Collection Receipt Not Established");
  if (
    row.collectionSnapshots.some(
      (item) =>
        item.currency !== row.currency ||
        (item.receiptCurrency && item.receiptCurrency !== row.currency),
    )
  )
    notes.push("Linked Collection Currency Needs Review");
  if (
    row.collectionSnapshots.some(
      (item) =>
        collectionStore
          .read()
          .collections.find(
            (other) =>
              other.publicId === item.publicId &&
              other.organizationId === row.organizationId &&
              other.facilityId === row.facilityId,
          )
          ?.events.at(-1)?.publicId !== item.latestEvidenceId,
    )
  )
    notes.push(
      "Later Collection Evidence Needs Review; Original Snapshot Retained",
    );
  const review = row.reviews.at(-1);
  if (review?.conclusion === "unresolved")
    notes.push("Comparison Remains Unresolved");
  if (!review) notes.push("No Comparison Review Recorded");
  else if (
    review.basedOnEventIds.join("|") !==
      row.events.map((event) => event.publicId).join("|") ||
    review.collectionEvidenceIds.some(
      (id, index) =>
        id !==
        collectionStore
          .read()
          .collections.find(
            (other) =>
              other.publicId === row.collectionSnapshots[index]?.publicId &&
              other.organizationId === row.organizationId &&
              other.facilityId === row.facilityId,
          )
          ?.events.at(-1)?.publicId,
    )
  )
    notes.push("Newer Evidence Requires Another Review");
  if (
    settlementStore
      .read()
      .rows.some(
        (other) =>
          other.publicId !== row.publicId &&
          other.organizationId === row.organizationId &&
          other.facilityId === row.facilityId &&
          ((other.sourceBatchReference === row.sourceBatchReference &&
            other.referenceIssuer === row.referenceIssuer) ||
            other.collectionIds.some((id) => row.collectionIds.includes(id))),
      )
  )
    notes.push(
      "Another Batch Shares A Source Reference Or Collection; Review Association",
    );
  return notes;
}
