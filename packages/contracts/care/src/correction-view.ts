import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Correction Request Context")
  .max(5000);
export const correctionSourceSchema = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("patient"),
      id: text,
      version: z.number().int().positive(),
    })
    .strict(),
  z.object({ kind: z.literal("document"), id: text }).strict(),
  z
    .object({
      kind: z.literal("clinical_note"),
      id: text,
      version: z.number().int().positive(),
    })
    .strict(),
]);
export type CorrectionSource = z.infer<typeof correctionSourceSchema>;
export const correctionFields = [
  { key: "title", label: "Correction Request", mode: "text" },
  {
    key: "requesterContext",
    label: "Requester And Stated Authority",
    mode: "area",
  },
  { key: "requestedChange", label: "Requested Change And Scope", mode: "area" },
  { key: "reasonText", label: "Reason And Supporting Context", mode: "area" },
] as const;
export const correctionInputSchema = sourceEvidenceSchema
  .extend({
    source: correctionSourceSchema,
    sourceStamp: text,
    ownerId: text,
    title: text,
    requesterContext: text,
    requestedChange: text,
    reasonText: text,
  })
  .strict();
export const correctionActivityOptions = [
  { value: "accepted", label: "Owner Acceptance" },
  { value: "declined", label: "Owner Decline" },
  { value: "information_requested", label: "Further Information Requested" },
  { value: "information_supplied", label: "Further Information Supplied" },
  { value: "decision", label: "Source Decision Account" },
  { value: "result_linked", label: "Result Record Linked" },
  { value: "withdrawal", label: "Requester Withdrawal Account" },
] as const;
export const correctionActivityFields = [
  { key: "scopeText", label: "Action, Reason And Limits", mode: "area" },
  {
    key: "outcomeText",
    label: "Outcome And Remaining Responsibility",
    mode: "area",
  },
] as const;
export const correctionActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "accepted",
      "declined",
      "information_requested",
      "information_supplied",
      "decision",
      "result_linked",
      "withdrawal",
    ]),
    scopeText: text,
    outcomeText: text,
    resultSource: correctionSourceSchema.optional(),
    resultStamp: text.optional(),
    documentIds: z
      .array(z.string())
      .max(0, "General Correction Attachments Are Not Available"),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      value.kind === "result_linked" &&
      (!value.resultSource || !value.resultStamp)
    )
      ctx.addIssue({
        code: "custom",
        path: ["resultSource"],
        message: "Select The Exact Result Record",
      });
    if (
      value.kind !== "result_linked" &&
      (value.resultSource || value.resultStamp)
    )
      ctx.addIssue({
        code: "custom",
        path: ["resultSource"],
        message: "Keep Result Records With Their Result-Link Account",
      });
  });
export type CorrectionInput = z.input<typeof correctionInputSchema>;
export type CorrectionActivityInput = z.input<typeof correctionActivitySchema>;
export type CorrectionSnapshot = {
  source: CorrectionSource;
  patientId: string;
  patientName: string;
  label: string;
  stamp: string;
  authorId?: string;
};
export type CorrectionView = z.output<typeof correctionInputSchema> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  ownerName: string;
  snapshot: CorrectionSnapshot;
  events: (z.output<typeof correctionActivitySchema> & {
    publicId: string;
    recordedAt: string;
    recordedBy: string;
    resultSnapshot?: CorrectionSnapshot;
  })[];
};
export const correctionSourceKey = (source: CorrectionSource) =>
  JSON.stringify(source);
export function correctionOwnerAccepted(row: CorrectionView) {
  return (
    row.events
      .slice()
      .reverse()
      .find((event) => ["accepted", "declined"].includes(event.kind))?.kind ===
    "accepted"
  );
}
export function correctionStatus(row: CorrectionView) {
  if (row.events.some((event) => event.kind === "result_linked"))
    return "Result Record Linked";
  const event = row.events
    .slice()
    .reverse()
    .find((event) =>
      ["accepted", "declined", "information_requested", "decision"].includes(
        event.kind,
      ),
    );
  return event
    ? correctionActivityOptions.find((option) => option.value === event.kind)!
        .label
    : "Awaiting Owner";
}
