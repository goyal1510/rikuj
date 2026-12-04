import { z } from "zod";
const text = (label: string) => z.string().trim().min(1, label).max(5000);
export const appointmentRequestInputSchema = z
  .object({
    patientId: text("Select A Local Patient"),
    requestedService: text("Record The Requested Service Or Doctor"),
    timingPreference: text("Record The Requested Timing Or Its Uncertainty"),
    bookerContext: text("Record Who Requested The Appointment"),
    contactPurpose: text("Record The Contact And Appointment-Message Purpose"),
    sourceContext: text("Record How This Request Was Received"),
  })
  .strict();
export type AppointmentRequestInput = z.infer<
  typeof appointmentRequestInputSchema
>;
export type AppointmentRequestView = AppointmentRequestInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  revision: number;
  recordedAt: string;
  recordedBy: string;
  events: {
    kind: "clarification" | "withdrawn" | "arranged";
    at: string;
    actorId: string;
    note: string;
    appointmentId?: string;
  }[];
};
export function appointmentRequestState(row: AppointmentRequestView) {
  const latest = row.events.at(-1);
  return latest?.kind === "withdrawn"
    ? "Withdrawn"
    : row.events.some((event) => event.kind === "arranged")
      ? "Arranged"
      : latest?.kind === "clarification"
        ? "Needs Clarification"
        : "Received";
}
