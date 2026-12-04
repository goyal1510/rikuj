"use client";
import {
  collectionInputSchema,
  collectionEvidenceSchema,
  collectionOutcomeLabels,
  type CollectionInput,
  type CollectionEvidenceInput,
  type CollectionView,
} from "@rikuj/care-contracts/collection-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository, patientStore } from "../patients/local-repository";
import {
  patientRecordsInScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
type State = {
  version: 1;
  next: number;
  collections: CollectionView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, collections: [], receipts: {} };
export const collectionStore = createBrowserStore(
  "rikuj.local.collection-sources.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.collections) &&
      state.receipts
      ? state
      : initial;
  },
);
/** One readable collection population for queues, counts and direct records; genuine unmatched sources remain supported. */
export function collectionsFor(
  state: Pick<State, "collections">,
  patients: readonly PatientView[],
  context: LocalActionContext,
) {
  return patientRecordsInScope(state.collections, patients, context, true);
}
export function getCollection(publicId: string, context: LocalActionContext) {
  const row = collectionsFor(
    collectionStore.read(),
    patientStore.read().patients,
    context,
  ).find((row) => row.publicId === publicId);
  if (!row)
    throw new Error("Collection Source Not Available In This Workspace");
  return row;
}
export function collectionContext(row: CollectionView) {
  const latest = row.events.at(-1);
  return latest ? collectionOutcomeLabels[latest.outcome] : "Reported";
}
export function collectionReview(row: CollectionView) {
  const notes: string[] = [];
  if (!row.patientId) notes.push("Patient Association Unmatched");
  const latest = row.events.at(-1);
  if (!latest) notes.push("Receipt Of Money Not Confirmed");
  else {
    if (latest.outcome !== "received")
      notes.push("Latest Source Evidence Requires Receipt Reconciliation");
    if (
      latest.amount !== undefined &&
      (latest.currency !== row.currency ||
        compareDecimalAmounts(latest.amount, row.reportedAmount) !== 0)
    )
      notes.push(
        "Evidenced Amount Or Currency Differs From The Original Report",
      );
  }
  if (
    row.transactionReference &&
    collectionStore
      .read()
      .collections.some(
        (other) =>
          other.publicId !== row.publicId &&
          other.organizationId === row.organizationId &&
          other.facilityId === row.facilityId &&
          other.transactionReference === row.transactionReference &&
          other.referenceIssuer === row.referenceIssuer,
      )
  )
    notes.push(
      "Another Collection Report Uses This Issuer And Transaction Reference",
    );
  return notes;
}
export const collectionRepository = {
  record(input: CollectionInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "finance");
    const data = collectionInputSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = collectionStore.read();
    const signature = JSON.stringify({ action: "report", data, context });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For Different Collection Details",
        );
      return getCollection(prior.publicId, context);
    }
    if (data.patientId && !patientRepository.get(context, data.patientId))
      throw new Error("Patient Not Available In This Workspace");
    const row: CollectionView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-COL-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      events: [],
    };
    collectionStore.write({
      ...state,
      next: state.next + 1,
      collections: [...state.collections, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  evidence(
    publicId: string,
    expectedCount: number,
    input: CollectionEvidenceInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "finance");
    const data = collectionEvidenceSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = collectionStore.read();
    const signature = JSON.stringify({
      action: "evidence",
      publicId,
      expectedCount,
      data,
      context,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For Different Collection Evidence",
        );
      return getCollection(prior.publicId, context);
    }
    const row = getCollection(publicId, context);
    if (row.events.length !== expectedCount)
      throw new Error("Collection Evidence Changed; Review The Latest Record");
    const fact = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-CEV-${String(state.next).padStart(8, "0")}`,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const saved = { ...row, events: [...row.events, fact] };
    collectionStore.write({
      ...state,
      next: state.next + 1,
      collections: state.collections.map((item) =>
        item.publicId === publicId ? saved : item,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
