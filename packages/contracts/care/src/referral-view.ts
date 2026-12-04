import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
  type SourceDocumentSnapshot,
} from "./source-evidence-view";
const text = (message: string) => z.string().trim().min(1, message).max(5000);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const referralInputSchema = sourceEvidenceSchema
  .extend({
    patientId: text("Select A Local Patient"),
    kind: z.enum(["referral", "transfer"]),
    senderContext: text("Record The Sending Person Or Service"),
    destinationContext: text(
      "Record The Intended Receiving Service And Location",
    ),
    requestedService: text("Record The Requested Work"),
    reason: text("Record The Referral Or Transfer Reason"),
    decisionContext: text("Record The Source Clinical Decision And Its Limits"),
    coordinationContext: text("Record The Coordination Scope And Open Work"),
    documentIds: z.array(z.string().min(1)).max(50),
    reference: optional,
    referenceIssuer: optional,
  })
  .superRefine((value, ctx) => {
    if (!!value.reference !== !!value.referenceIssuer)
      ctx.addIssue({
        code: "custom",
        path: ["referenceIssuer"],
        message: "Record Both Source Reference And Its Issuer, Or Neither",
      });
  });
export const referralEventSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum(["response", "departure", "arrival", "handoff"]),
    response: z
      .enum(["accepted", "declined", "more_information", "uncertain"])
      .optional(),
    factContext: text("Record What Happened, By Whom And What Remains Open"),
    documentIds: z.array(z.string().min(1)).max(50),
  })
  .superRefine((value, ctx) => {
    if (value.kind === "response" && !value.response)
      ctx.addIssue({
        code: "custom",
        path: ["response"],
        message: "Record The Source Response",
      });
    if (value.kind !== "response" && value.response)
      ctx.addIssue({
        code: "custom",
        path: ["response"],
        message: "Only A Response Event Has A Response Decision",
      });
  });
export type ReferralInput = z.infer<typeof referralInputSchema>;
export type ReferralEventInput = z.infer<typeof referralEventSchema>;
export type ReferralDocument = SourceDocumentSnapshot;
export type ReferralEvent = ReferralEventInput &
  RecordedSourceEvidence & { publicId: string; documents: ReferralDocument[] };
export type ReferralView = ReferralInput &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    documents: ReferralDocument[];
    events: ReferralEvent[];
  };
export const referralKindOptions = [
  { value: "referral", label: "Referral" },
  { value: "transfer", label: "Transfer" },
] as const;
export const referralEventOptions = [
  { value: "response", label: "Receiving Response" },
  { value: "departure", label: "Source Departure" },
  { value: "arrival", label: "Destination Arrival" },
  { value: "handoff", label: "Receiving Responsibility" },
] as const;
export const referralResponseOptions = [
  { value: "accepted", label: "Accepted As Reported" },
  { value: "declined", label: "Declined As Reported" },
  { value: "more_information", label: "More Information Requested" },
  { value: "uncertain", label: "Uncertain Or Conditional" },
] as const;
export function referralProgress(row: ReferralView) {
  return row.events.some((event) => event.kind === "handoff")
    ? "Responsibility Reported"
    : row.events.some((event) => event.kind === "arrival")
      ? "Arrival Reported"
      : row.events.some((event) => event.kind === "departure")
        ? "Departure Reported"
        : row.events.some((event) => event.kind === "response")
          ? "Response Recorded"
          : "Request Recorded";
}
