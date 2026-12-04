"use client";
import {
  appointmentRequestInputSchema,
  type AppointmentRequestInput,
  type AppointmentRequestView,
} from "@rikuj/care-contracts/appointment-request-view";
import { type AppointmentInput } from "@rikuj/care-contracts/scheduling-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { schedulingRepository, schedulingStore } from "./local-repository";
type State = {
  version: 1;
  next: number;
  rows: AppointmentRequestView[];
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
export const appointmentRequestStore = createBrowserStore<State>(
  "rikuj.local.appointment-requests.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  },
);
export function getAppointmentRequest(context: LocalActionContext, id: string) {
  return appointmentRequestStore
    .read()
    .rows.find((row) => row.publicId === id && inLocalScope(row, context));
}
function patientCheck(context: LocalActionContext, id: string) {
  assertLocalDuty(context, "registration");
  if (!patientRepository.get(context, id))
    throw new Error("Patient Not Found In This Workspace");
}
function transact(
  context: LocalActionContext,
  key: string,
  input: unknown,
  change: (state: State) => { state: State; row: AppointmentRequestView },
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const state = appointmentRequestStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = state.rows.find(
      (row) => row.publicId === prior.id && inLocalScope(row, context),
    );
    if (!row) throw new Error("Request Is Unavailable");
    return row;
  }
  const result = change(state);
  appointmentRequestStore.write({
    ...result.state,
    receipts: {
      ...state.receipts,
      [key]: { signature, id: result.row.publicId },
    },
  });
  return result.row;
}
function current(
  state: State,
  id: string,
  revision: number,
  context: LocalActionContext,
) {
  const row = state.rows.find(
    (row) => row.publicId === id && inLocalScope(row, context),
  );
  if (!row) throw new Error("Request Not Found In This Workspace");
  patientCheck(context, row.patientId);
  if (row.revision !== revision)
    throw new Error("Request Changed; Reload Before Saving");
  if (
    row.events.some(
      (event) => event.kind === "withdrawn" || event.kind === "arranged",
    )
  )
    throw new Error("This Request Already Has A Recorded Disposition");
  return row;
}
function append(
  state: State,
  row: AppointmentRequestView,
  event: AppointmentRequestView["events"][number],
) {
  const next = {
    ...row,
    revision: row.revision + 1,
    events: [...row.events, event],
  };
  return {
    state: {
      ...state,
      rows: state.rows.map((item) =>
        item.publicId === row.publicId ? next : item,
      ),
    },
    row: next,
  };
}
export const appointmentRequestRepository = {
  record(
    input: AppointmentRequestInput,
    context: LocalActionContext,
    key: string,
  ) {
    const data = appointmentRequestInputSchema.parse(input);
    patientCheck(context, data.patientId);
    return transact(context, key, { op: "record", data }, (state) => {
      const row: AppointmentRequestView = {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-ARQ-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        revision: 1,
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
  note(
    id: string,
    revision: number,
    kind: "clarification" | "withdrawn",
    note: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "registration");
    if (!note.trim() || note.length > 5000)
      throw new Error("Record The Clarification Or Withdrawal Context");
    return transact(context, key, { op: kind, id, revision, note }, (state) => {
      const row = current(state, id, revision, context);
      return append(state, row, {
        kind,
        note: note.trim(),
        at: new Date().toISOString(),
        actorId: context.actorId,
      });
    });
  },
  arrange(
    id: string,
    revision: number,
    input: AppointmentInput,
    note: string,
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "registration");
    if (!note.trim() || note.length > 5000)
      throw new Error(
        "Record How The Confirmed Arrangement Relates To The Request",
      );
    const key = `request-arrangement:${context.organizationId}:${context.facilityId}:${id}:${revision}`;
    return transact(
      context,
      key,
      { op: "arrange", id, revision, input, note },
      (state) => {
        const row = current(state, id, revision, context);
        if (input.patientId !== row.patientId)
          throw new Error("Arrange This Request For Its Own Patient");
        if (!input.serviceOfferId || !input.serviceSessionId)
          throw new Error("Select A Configured Service Offering And Session");
        const appointment = schedulingRepository.confirm(input, context, key);
        if (
          !schedulingStore
            .read()
            .appointments.some(
              (item) =>
                item.publicId === appointment.publicId &&
                inLocalScope(item, context),
            )
        )
          throw new Error("Confirmed Appointment Is Unavailable");
        return append(state, row, {
          kind: "arranged",
          note: note.trim(),
          appointmentId: appointment.publicId,
          at: new Date().toISOString(),
          actorId: context.actorId,
        });
      },
    );
  },
};
