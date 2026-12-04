import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
/** Local UI projections. Production command envelopes remain owned by the execution registry. */
export const appointmentInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    service: z.string().trim().min(1, "Enter A Service").max(200),
    serviceOfferId: z.string().min(1).optional(),
    serviceSessionId: z.string().min(1).optional(),
    clinicianId: z.string().min(1, "Select A Doctor"),
    localDate: z.string().refine(isCivilDate, "Enter A Valid Date"),
    localTime: z
      .string()
      .regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Enter A Valid Time"),
  })
  .strict();
export type AppointmentInput = z.infer<typeof appointmentInputSchema>;
export type AppointmentView = AppointmentInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  timezone: string;
  revision: number;
  state: "confirmed" | "cancelled";
  changes: {
    at: string;
    actorId: string;
    kind: "confirmed" | "rescheduled" | "cancelled";
    previous?: AppointmentInput;
    reason?: string;
  }[];
};
export type AttendanceView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  appointmentId?: string;
  entryRoute: "booked" | "walk_in";
  recordedAt: string;
  recordedBy: string;
  reportedArrivalAt?: string;
  destination: string;
  clinicianId: string;
  routedAt?: string;
  routedBy?: string;
  departedAt?: string;
};

export type ServiceSessionView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  offerId: string;
  startsOn: string;
  startsAt: string;
  endsOn: string;
  endsAt: string;
  bookingCapacity?: number;
  closed: boolean;
  recordedAt: string;
  recordedBy: string;
  /** closed is the prior state before this recorded toggle, not the resulting state. */
  history: { at: string; actorId: string; closed: boolean }[];
};
