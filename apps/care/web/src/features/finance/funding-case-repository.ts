"use client";
import {
  fundingCaseInputSchema,
  fundingCaseEventSchema,
  type FundingCaseInput,
  type FundingCaseEventInput,
  type FundingCaseView,
} from "@rikuj/care-contracts/funding-case-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { selectLocalSourceDocuments } from "../documents/source-selection";
import { fundingIntakeStore } from "./funding-intake-repository";
type State = {
  version: 1;
  next: number;
  rows: FundingCaseView[];
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
export const fundingCaseStore = createBrowserStore<State>(
  "rikuj.local.funding-cases.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  },
);
function check(context: LocalActionContext, patientId: string) {
  assertLocalDuty(context, "finance");
  if (!patientRepository.get(context, patientId))
    throw new Error("Patient Not Found In This Workspace");
}
function transact(
  context: LocalActionContext,
  key: string,
  input: unknown,
  change: (state: State) => { state: State; row: FundingCaseView },
) {
  assertLocalDuty(context, "finance");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = fundingCaseStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = state.rows.find(
      (row) => row.publicId === prior.id && inLocalScope(row, context),
    );
    if (!row) throw new Error("Funding Work Is Unavailable");
    return row;
  }
  const result = change(state);
  fundingCaseStore.write({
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
export const fundingCaseRepository = {
  record(input: FundingCaseInput, context: LocalActionContext, key: string) {
    const data = fundingCaseInputSchema.parse(input);
    check(context, data.patientId);
    return transact(context, key, { op: "record", data }, (state) => {
      let arrangementSnapshot: FundingCaseView["arrangementSnapshot"];
      if (data.arrangementId) {
        const arrangement = fundingIntakeStore
            .read()
            .arrangements.find(
              (row) =>
                row.publicId === data.arrangementId &&
                row.patientId === data.patientId &&
                inLocalScope(row, context),
            ),
          version = arrangement?.versions.find(
            (version) => version.version === data.arrangementVersion,
          );
        if (!version)
          throw new Error("Exact Patient Arrangement Version Is Unavailable");
        arrangementSnapshot = {
          name: version.data.name,
          arrangementTypeText: version.data.arrangementTypeText,
          version: version.version,
          policyReference: version.data.policyReference,
          memberReference: version.data.memberReference,
        };
      }
      const row: FundingCaseView = {
        ...data,
        publicId: ref("FCS", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        arrangementSnapshot,
        documents: selectLocalSourceDocuments(
          data.documentIds,
          data.patientId,
          context,
        ),
        events: [],
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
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
    input: FundingCaseEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = fundingCaseEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current)
          throw new Error("Funding Work Not Found In This Workspace");
        check(context, current.patientId);
        if (current.events.length !== expectedEvents)
          throw new Error("Funding Work Changed; Reload Before Saving");
        const row = {
          ...current,
          events: [
            ...current.events,
            {
              ...data,
              publicId: ref("FCE", state, context),
              documents: selectLocalSourceDocuments(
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
export function fundingCaseReview(row: FundingCaseView) {
  const notes: string[] = [];
  if (row.arrangementId) {
    const current = fundingIntakeStore
      .read()
      .arrangements.find(
        (item) =>
          item.publicId === row.arrangementId &&
          item.patientId === row.patientId &&
          item.organizationId === row.organizationId &&
          item.facilityId === row.facilityId,
      );
    if (current?.versions.at(-1)?.version !== row.arrangementVersion)
      notes.push(
        "A Newer Or Unavailable Arrangement Needs Review; Original Snapshot Retained",
      );
  }
  if (!row.events.some((event) => event.kind === "decision"))
    notes.push("No Source Decision Recorded");
  return notes;
}
