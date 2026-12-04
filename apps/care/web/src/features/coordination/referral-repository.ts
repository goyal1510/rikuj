"use client";
import {
  referralInputSchema,
  referralEventSchema,
  type ReferralInput,
  type ReferralEventInput,
  type ReferralView,
} from "@rikuj/care-contracts/referral-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { selectLocalSourceDocuments as documents } from "../documents/source-selection";
type State = {
  version: 1;
  next: number;
  rows: ReferralView[];
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
export const referralStore = createBrowserStore<State>(
  "rikuj.local.referrals.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  },
);
function check(context: LocalActionContext, patientId: string) {
  assertLocalContext(context);
  if (!patientRepository.get(context, patientId))
    throw new Error("Patient Not Found In This Workspace");
}
function transact(
  context: LocalActionContext,
  key: string,
  input: unknown,
  change: (state: State) => { state: State; row: ReferralView },
) {
  assertLocalContext(context);
  if (!key) throw new Error("A Save Reference Is Required");
  const state = referralStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = state.rows.find(
      (row) => row.publicId === prior.id && inLocalScope(row, context),
    );
    if (!row) throw new Error("Referral Is Unavailable");
    return row;
  }
  const result = change(state);
  referralStore.write({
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
export const referralRepository = {
  record(input: ReferralInput, context: LocalActionContext, key: string) {
    const data = referralInputSchema.parse(input);
    check(context, data.patientId);
    return transact(context, key, { op: "record", data }, (state) => {
      const row: ReferralView = {
        ...data,
        publicId: ref("RFL", state, context),
        organizationId: context.organizationId,
        facilityId: context.facilityId,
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
    input: ReferralEventInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = referralEventSchema.parse(input);
    return transact(
      context,
      key,
      { op: "evidence", id, expectedEvents, data },
      (state) => {
        const current = state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        );
        if (!current) throw new Error("Referral Not Found In This Workspace");
        check(context, current.patientId);
        if (current.events.length !== expectedEvents)
          throw new Error("Referral Changed; Reload Before Saving");
        const event = {
          ...data,
          publicId: ref("RFE", state, context),
          documents: documents(data.documentIds, current.patientId, context),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        };
        const row = { ...current, events: [...current.events, event] };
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
export function referralReview(row: ReferralView) {
  const notes: string[] = [];
  const responses = row.events.filter((event) => event.kind === "response"),
    response = responses.at(-1);
  if (!response) notes.push("Receiving Response Not Recorded");
  else if (response.response !== "accepted")
    notes.push("Latest Source Response Does Not Establish Acceptance");
  if (
    row.events.some((event) => event.kind === "arrival") &&
    !row.events.some((event) => event.kind === "departure")
  )
    notes.push("Arrival Reported Without Source Departure Evidence");
  if (
    row.events.some((event) => event.kind === "handoff") &&
    !row.events.some((event) => event.kind === "arrival")
  )
    notes.push("Receiving Responsibility Reported Without Arrival Evidence");
  if (
    row.events.some((event) => event.kind === "departure") &&
    !row.events.some((event) => event.kind === "arrival")
  )
    notes.push("Destination Arrival Not Recorded");
  return notes;
}
