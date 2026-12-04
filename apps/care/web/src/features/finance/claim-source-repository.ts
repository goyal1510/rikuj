"use client";
import {
  claimSourceInputSchema,
  claimSourceEventSchema,
  type ClaimSourceInput,
  type ClaimSourceEventInput,
  type ClaimSourceView,
} from "@rikuj/care-contracts/claim-source-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { selectLocalSourceDocuments } from "../documents/source-selection";
import { fundingCaseStore } from "./funding-case-repository";
type State = {
  version: 1;
  next: number;
  rows: ClaimSourceView[];
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
export const claimSourceStore = createBrowserStore<State>(
  "rikuj.local.claim-sources.v1",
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
  change: (state: State) => { state: State; row: ClaimSourceView },
) {
  assertLocalDuty(context, "finance");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = claimSourceStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = state.rows.find(
      (row) => row.publicId === prior.id && inLocalScope(row, context),
    );
    if (!row) throw new Error("Claim Source Is Unavailable");
    return row;
  }
  const result = change(state);
  claimSourceStore.write({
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
export const claimSourceRepository = {
  record(input: ClaimSourceInput, context: LocalActionContext, key: string) {
    const data = claimSourceInputSchema.parse(input);
    check(context, data.patientId);
    return transact(context, key, { op: "record", data }, (state) => {
      let fundingSnapshot: ClaimSourceView["fundingSnapshot"];
      if (data.fundingCaseId) {
        const funding = fundingCaseStore
          .read()
          .rows.find(
            (row) =>
              row.publicId === data.fundingCaseId &&
              row.patientId === data.patientId &&
              inLocalScope(row, context),
          );
        if (!funding)
          throw new Error(
            "Funding Work Does Not Belong To This Patient And Workspace",
          );
        fundingSnapshot = {
          publicId: funding.publicId,
          purpose: funding.purpose,
          serviceScope: funding.serviceScope,
          eventIds: funding.events.map((event) => event.publicId),
        };
      }
      const row: ClaimSourceView = {
        ...data,
        publicId: ref("CLM", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        fundingSnapshot,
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
    input: ClaimSourceEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = claimSourceEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current)
          throw new Error("Claim Source Not Found In This Workspace");
        check(context, current.patientId);
        if (current.events.length !== expectedEvents)
          throw new Error("Claim Source Changed; Reload Before Saving");
        const row = {
          ...current,
          events: [
            ...current.events,
            {
              ...data,
              publicId: ref("CSE", state, context),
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
export function claimSourceReview(row: ClaimSourceView) {
  const notes: string[] = [];
  if (row.fundingSnapshot) {
    const current = fundingCaseStore
      .read()
      .rows.find(
        (r) =>
          r.publicId === row.fundingSnapshot!.publicId &&
          r.patientId === row.patientId &&
          inLocalScope(r, row),
      );
    if (!current)
      notes.push("Linked Funding Work Is Unavailable; Captured Scope Retained");
    else if (
      current.events.map((e) => e.publicId).join("|") !==
      row.fundingSnapshot.eventIds.join("|")
    )
      notes.push(
        "Later Funding Evidence Needs Review; Captured Scope Retained",
      );
  }
  if (!row.events.some((event) => event.kind === "receipt"))
    notes.push("Receiving Claim Acknowledgement Not Recorded");
  if (
    claimSourceStore
      .read()
      .rows.some(
        (other) =>
          other.publicId !== row.publicId &&
          other.organizationId === row.organizationId &&
          other.facilityId === row.facilityId &&
          other.sourceReference === row.sourceReference &&
          other.referenceIssuer === row.referenceIssuer,
      )
  )
    notes.push(
      "Another Record Uses This Source Claim Reference; Review The Association",
    );
  return notes;
}
