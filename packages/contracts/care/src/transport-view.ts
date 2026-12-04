import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Patient Transport Context")
  .max(5000);
export const transportFields = [
  { key: "title", label: "Transport Request", mode: "text" },
  {
    key: "recipientContext",
    label: "Patient And Identity Context",
    mode: "area",
  },
  { key: "originContext", label: "Pickup Or Sending Place", mode: "text" },
  {
    key: "destinationContext",
    label: "Intended Destination And Receiving Service",
    mode: "text",
  },
  {
    key: "journeyContext",
    label: "Requested Journey And Timing",
    mode: "area",
  },
  {
    key: "assistanceContext",
    label: "Supplied Assistance Requirements Or Uncertainty",
    mode: "area",
  },
  {
    key: "requestedOperator",
    label: "Requested Transport Team Or Operator",
    mode: "text",
  },
  { key: "sourceReference", label: "Source Transport Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
] as const;
export const transportSchema = sourceEvidenceSchema
  .extend({
    title: text,
    patientId: optionalSourceText,
    referralId: optionalSourceText,
    recipientContext: text,
    originContext: text,
    destinationContext: text,
    journeyContext: text,
    assistanceContext: text,
    requestedOperator: text,
    sourceReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.sourceReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep The Transport Reference And Issuer Together",
      });
    if (value.referralId && !value.patientId)
      context.addIssue({
        code: "custom",
        path: ["patientId"],
        message: "Keep A Referral Linked To Its Actual Patient",
      });
  });
export const transportActivityOptions = [
  { value: "operator_acceptance", label: "Transport Team Acceptance" },
  { value: "vehicle_assignment", label: "Vehicle And Crew Assignment" },
  { value: "vehicle_dispatch", label: "Vehicle Dispatch Report" },
  { value: "patient_departure", label: "Patient Departure Report" },
  { value: "arrival", label: "Destination Arrival Report" },
  { value: "receiving_handoff", label: "Receiving Team Acknowledgement" },
  { value: "completion", label: "Operator Completion Account" },
  { value: "cancellation", label: "Cancellation Account" },
  { value: "exception", label: "Journey Exception" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const transportActivityFields = [
  {
    key: "scopeText",
    label: "Reported Journey Action And Known Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Responsible Or Receiving Person And Team",
    mode: "text",
  },
  {
    key: "vehicleContext",
    label: "Reported Vehicle And Crew Context",
    mode: "area",
  },
] as const;
export const transportActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "operator_acceptance",
      "vehicle_assignment",
      "vehicle_dispatch",
      "patient_departure",
      "arrival",
      "receiving_handoff",
      "completion",
      "cancellation",
      "exception",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    vehicleContext: optionalSourceText,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Transport File Storage Is Not Available"),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.kind === "vehicle_assignment" && !value.vehicleContext)
      context.addIssue({
        code: "custom",
        path: ["vehicleContext"],
        message: "Describe The Assigned Vehicle And Crew Or Their Uncertainty",
      });
  });
export type TransportInput = z.input<typeof transportSchema>;
export type TransportActivityInput = z.input<typeof transportActivitySchema>;
export type TransportActivity = z.output<typeof transportActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type TransportView = z.output<typeof transportSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName?: string;
    referralSnapshot?: {
      kind: string;
      requestedService: string;
      destinationContext: string;
      knownEventIds: string[];
    };
    events: TransportActivity[];
  };
export function transportReview(row: TransportView) {
  const kinds = new Set(row.events.map((event) => event.kind)),
    flags: string[] = [];
  if (kinds.has("arrival") && !kinds.has("patient_departure"))
    flags.push("Arrival Reported Without Patient Departure Evidence");
  if (kinds.has("receiving_handoff") && !kinds.has("arrival"))
    flags.push("Receiving Acknowledgement Without Arrival Evidence");
  if (kinds.has("completion") && !kinds.has("arrival"))
    flags.push("Operator Completion Without Arrival Evidence");
  if (kinds.has("arrival") && !kinds.has("receiving_handoff"))
    flags.push("Receiving Team Acknowledgement Not Recorded");
  if (
    kinds.has("cancellation") &&
    ["patient_departure", "arrival"].some((kind) =>
      kinds.has(kind as TransportActivity["kind"]),
    )
  )
    flags.push("Cancellation And Movement Accounts Need Review");
  return flags;
}
