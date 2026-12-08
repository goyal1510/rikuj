"use client";
import {
  appointmentInputSchema,
  type AppointmentInput,
  type AppointmentView,
  type AttendanceView,
} from "@rikuj/care-contracts/scheduling-view";
import { calendarStore, sessionContains } from "../setup/calendar-repository";
import { offeredServices } from "../setup/local-repository";
import { createBrowserStore } from "../local/browser-store";
import {
  patientRepository,
  operatingDate,
  type PatientActionContext,
} from "../patients/local-repository";
import { facilities, profiles } from "../../config/workspace";
export const doctors = profiles.filter((profile) => profile.id === "doctor");
type State = {
  version: 1;
  appointments: AppointmentView[];
  attendances: AttendanceView[];
  next: number;
  receipts: Record<string, { signature: string; id: string }>;
};
const initial: State = {
  version: 1,
  appointments: [
    {
      publicId: "SVR-APT-00000001",
      organizationId: "savera",
      facilityId: "north",
      timezone: "Asia/Kolkata",
      patientId: "SVR-PAT-00000001",
      service: "General Consultation",
      clinicianId: "doctor",
      localDate: operatingDate,
      localTime: "10:00",
      revision: 1,
      state: "confirmed",
      changes: [
        { at: "2026-12-01T04:00:00Z", actorId: "reception", kind: "confirmed" },
      ],
    },
  ],
  attendances: [],
  next: 2,
  receipts: {},
};
export const schedulingStore = createBrowserStore<State>(
  "rikuj.local.scheduling.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.appointments) &&
      Array.isArray(state.attendances) &&
      state.receipts
      ? state
      : initial;
  },
);
function contextCheck(context: PatientActionContext, patientId: string) {
  const profile = profiles.find((item) => item.id === context.actorId);
  if (
    !profile ||
    !(profile.facilities as readonly string[]).includes(context.facilityId) ||
    !(profile.capabilities as readonly string[]).includes("registration")
  )
    throw new Error("Reception Action Is Not Available For This User");
  if (
    !facilities.some(
      (item) =>
        item.id === context.facilityId &&
        item.organization === context.organizationId,
    ) ||
    !patientRepository.get(context, patientId)
  )
    throw new Error("Patient Not Found In This Workspace");
}
const scoped = (
  item: { organizationId: string; facilityId: string },
  context: PatientActionContext,
) =>
  item.organizationId === context.organizationId &&
  item.facilityId === context.facilityId;
function command<T extends { publicId: string }>(
  state: State,
  context: PatientActionContext,
  key: string,
  input: unknown,
  records: T[],
  change: () => { state: State; record: T },
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const signature = JSON.stringify({ context, input });
  const receipt = state.receipts[key];
  if (receipt) {
    if (receipt.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const record = records.find((item) => item.publicId === receipt.id);
    if (!record) throw new Error("Saved Record Is Unavailable");
    return record;
  }
  const result = change();
  schedulingStore.write({
    ...result.state,
    receipts: {
      ...state.receipts,
      [key]: { signature, id: result.record.publicId },
    },
  });
  return result.record;
}
function checkDoctor(id: string, facilityId: string) {
  if (
    !doctors.some(
      (item) =>
        item.id === id &&
        (item.facilities as readonly string[]).includes(facilityId),
    )
  )
    throw new Error("Doctor Is Not Assigned To This Facility");
}
const id = (kind: string, state: State, context: PatientActionContext) =>
  `${context.organizationId === "savera" ? "SVR" : "RVB"}-${kind}-${String(state.next).padStart(8, "0")}`;
function checkOffering(data: AppointmentInput, context: PatientActionContext) {
  if (!data.serviceOfferId) return undefined;
  const offering = offeredServices(context, data.localDate).find(
    (offer) =>
      offer.publicId === data.serviceOfferId &&
      offer.clinicianId === data.clinicianId,
  );
  if (!offering)
    throw new Error(
      "The Selected Offering Is No Longer Available For This Date And Doctor",
    );
  return offering;
}
function checkSession(
  data: AppointmentInput,
  context: PatientActionContext,
  state: State,
  excludeId?: string,
) {
  if (!data.serviceOfferId) return;
  const session = calendarStore
    .read()
    .sessions.find(
      (session) =>
        session.publicId === data.serviceSessionId &&
        scoped(session, context) &&
        session.offerId === data.serviceOfferId,
    );
  if (!session || session.closed)
    throw new Error("Choose An Open Session For This Offering");
  if (!sessionContains(session, data.localDate, data.localTime))
    throw new Error("Appointment Time Is Outside The Selected Session");
  const booked = state.appointments.filter(
    (appointment) =>
      appointment.publicId !== excludeId &&
      appointment.serviceSessionId === session.publicId &&
      appointment.state !== "cancelled",
  ).length;
  if (
    session.bookingCapacity !== undefined &&
    booked >= session.bookingCapacity
  )
    throw new Error("This Session Has Reached Its Configured Booking Capacity");
}
export const schedulingRepository = {
  confirmForPatient(
    patientId: string,
    input: AppointmentInput,
    context: PatientActionContext,
    key: string,
  ): AppointmentView {
    if (input.patientId !== patientId)
      throw new Error("Keep This Appointment Linked To The Open Patient");
    return schedulingRepository.confirm(input, context, key);
  },
  arriveForPatient(
    patientId: string,
    input: { clinicianId: string; destination: string },
    context: PatientActionContext,
    key: string,
  ): AttendanceView {
    return schedulingRepository.arrive(
      {
        patientId,
        clinicianId: input.clinicianId,
        destination: input.destination,
      },
      context,
      key,
    );
  },
  confirm(input: AppointmentInput, context: PatientActionContext, key: string) {
    const data = appointmentInputSchema.parse(input);
    contextCheck(context, data.patientId);
    checkDoctor(data.clinicianId, context.facilityId);
    const state = schedulingStore.read();
    return command(
      state,
      context,
      key,
      { op: "confirm", data },
      state.appointments,
      () => {
        const offering = checkOffering(data, context);
        checkSession(data, context, state);
        const record: AppointmentView = {
          ...data,
          service: offering?.serviceName ?? data.service,
          publicId: id("APT", state, context),
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          timezone: facilities.find((item) => item.id === context.facilityId)!
            .timezone,
          revision: 1,
          state: "confirmed",
          changes: [
            {
              at: new Date().toISOString(),
              actorId: context.actorId,
              kind: "confirmed",
            },
          ],
        };
        return {
          state: {
            ...state,
            next: state.next + 1,
            appointments: [...state.appointments, record],
          },
          record,
        };
      },
    );
  },
  change(
    publicId: string,
    revision: number,
    input: AppointmentInput | undefined,
    reason: string,
    context: PatientActionContext,
    key: string,
  ) {
    const state = schedulingStore.read();
    const current = state.appointments.find(
      (item) => item.publicId === publicId && scoped(item, context),
    );
    if (!current) throw new Error("Appointment Not Found");
    contextCheck(context, current.patientId);
    const data = input ? appointmentInputSchema.parse(input) : undefined;
    if (data) {
      if (data.patientId !== current.patientId)
        throw new Error("Appointment Patient Cannot Be Changed");
      checkDoctor(data.clinicianId, context.facilityId);
    }
    return command(
      state,
      context,
      key,
      { op: "change", publicId, revision, data, reason },
      state.appointments,
      () => {
        if (current.revision !== revision)
          throw new Error("Appointment Changed. Reload Before Saving.");
        if (
          current.state === "cancelled" ||
          state.attendances.some((item) => item.appointmentId === publicId)
        )
          throw new Error("This Appointment Can No Longer Be Changed");
        const offering = data ? checkOffering(data, context) : undefined;
        if (data) checkSession(data, context, state, current.publicId);
        const record: AppointmentView = {
          ...current,
          ...data,
          service:
            data?.serviceOfferId === current.serviceOfferId
              ? current.service
              : (offering?.serviceName ?? data?.service ?? current.service),
          state: data ? "confirmed" : "cancelled",
          revision: revision + 1,
          changes: [
            ...current.changes,
            {
              at: new Date().toISOString(),
              actorId: context.actorId,
              kind: data ? "rescheduled" : "cancelled",
              previous: appointmentInputSchema.parse(
                Object.fromEntries(
                  Object.keys(appointmentInputSchema.shape).map((key) => [
                    key,
                    current[key as keyof AppointmentView],
                  ]),
                ),
              ),
              reason: reason.trim() || undefined,
            },
          ],
        };
        return {
          state: {
            ...state,
            appointments: state.appointments.map((item) =>
              item.publicId === publicId ? record : item,
            ),
          },
          record,
        };
      },
    );
  },
  arrive(
    input: {
      patientId: string;
      appointmentId?: string;
      clinicianId: string;
      destination: string;
    },
    context: PatientActionContext,
    key: string,
  ) {
    contextCheck(context, input.patientId);
    checkDoctor(input.clinicianId, context.facilityId);
    if (!input.destination.trim()) throw new Error("Select A Destination");
    const state = schedulingStore.read();
    return command(
      state,
      context,
      key,
      { op: "arrive", input },
      state.attendances,
      () => {
        if (input.appointmentId) {
          const appointment = state.appointments.find(
            (item) =>
              item.publicId === input.appointmentId &&
              scoped(item, context) &&
              item.patientId === input.patientId,
          );
          if (!appointment || appointment.state !== "confirmed")
            throw new Error("Appointment Is Not Available For Check-In");
          const existing = state.attendances.find(
            (item) => item.appointmentId === input.appointmentId,
          );
          if (existing) return { state, record: existing };
        }
        const record: AttendanceView = {
          ...input,
          publicId: id("ATT", state, context),
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          entryRoute: input.appointmentId ? "booked" : "walk_in",
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        };
        return {
          state: {
            ...state,
            next: state.next + 1,
            attendances: [...state.attendances, record],
          },
          record,
        };
      },
    );
  },
  route(publicId: string, context: PatientActionContext) {
    const state = schedulingStore.read();
    const current = state.attendances.find(
      (item) => item.publicId === publicId && scoped(item, context),
    );
    if (!current) throw new Error("Attendance Not Found");
    contextCheck(context, current.patientId);
    if (current.routedAt) return current;
    const record = {
      ...current,
      routedAt: new Date().toISOString(),
      routedBy: context.actorId,
    };
    schedulingStore.write({
      ...state,
      attendances: state.attendances.map((item) =>
        item.publicId === publicId ? record : item,
      ),
    });
    return record;
  },
};
