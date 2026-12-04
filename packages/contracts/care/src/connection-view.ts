import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Connection Source Context")
  .max(5000);
export const connectionFields = [
  { key: "name", label: "Connection Name", mode: "text" },
  {
    key: "providerContext",
    label: "Provider And Service Purpose",
    mode: "area",
  },
  { key: "origin", label: "HTTPS Origin If Known", mode: "text" },
  {
    key: "accountContext",
    label: "Account Alias And Owning Entity",
    mode: "area",
  },
  {
    key: "scopeText",
    label: "Permitted Transaction Scope As Supplied",
    mode: "area",
  },
  {
    key: "readinessContext",
    label: "Source Configuration And Verification Limits",
    mode: "area",
  },
  { key: "changeReason", label: "Configuration Change Reason", mode: "area" },
] as const;
const origin = optionalSourceText.refine((value) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      !url.username &&
      !url.password &&
      url.pathname === "/" &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}, "Use An HTTPS Origin Without Credentials, Paths, Queries Or Fragments");
export const connectionSchema = sourceEvidenceSchema
  .extend({
    name: text,
    providerContext: text,
    origin,
    accountContext: text,
    scopeText: text,
    readinessContext: text,
    changeReason: optionalSourceText,
  })
  .strict();
export const deliveryCaseFields = [
  { key: "title", label: "Delivery Exception", mode: "text" },
  {
    key: "intendedEffect",
    label: "Intended Exchange And Known Limits",
    mode: "area",
  },
  {
    key: "sourceReference",
    label: "Source Request Or Operation Reference",
    mode: "text",
  },
  { key: "referenceIssuer", label: "Request Reference Issuer", mode: "text" },
  {
    key: "exceptionContext",
    label: "Reported Failure Or Uncertain Outcome",
    mode: "area",
  },
  { key: "nextOwner", label: "Next Responsible Function", mode: "text" },
] as const;
export const deliveryCaseSchema = sourceEvidenceSchema
  .extend({
    connectionId: z.string().min(1),
    connectionVersion: z.number().int().positive(),
    title: text,
    intendedEffect: text,
    sourceReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    exceptionContext: text,
    nextOwner: text,
  })
  .strict()
  .superRefine((v, c) => {
    if (Boolean(v.sourceReference) !== Boolean(v.referenceIssuer))
      c.addIssue({
        code: "custom",
        path: ["sourceReference"],
        message: "Keep Source Operation Reference And Issuer Together",
      });
  });
export const deliveryAccountOptions = [
  { value: "confirmation", label: "Source Outcome Confirmation" },
  { value: "retry_review", label: "Retry Review Request" },
  { value: "attempt", label: "Source Attempt Account" },
  { value: "receipt", label: "Source Acknowledgement Or Receipt" },
  { value: "replay_review", label: "Duplicate Or Replay Review" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const deliveryOutcomeOptions = [
  { value: "unknown", label: "Not Established" },
  { value: "not_executed", label: "Source Reports No Effect" },
  { value: "executed", label: "Source Reports Effect Completed" },
  { value: "rejected", label: "Source Reports Rejection" },
] as const;
export const deliveryAccountFields = [
  {
    key: "scopeText",
    label: "Source Action And Exact Request Basis",
    mode: "area",
  },
  {
    key: "recipientContext",
    label: "Receiving Account Or Destination Context",
    mode: "text",
  },
  {
    key: "remainingWork",
    label: "Remaining Work And Duplicate Risk",
    mode: "area",
  },
] as const;
export const deliveryAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "confirmation",
      "retry_review",
      "attempt",
      "receipt",
      "replay_review",
      "clarification",
    ]),
    outcome: z.enum(["unknown", "not_executed", "executed", "rejected"]),
    scopeText: text,
    recipientContext: text,
    remainingWork: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "General Delivery Payload Or File Capture Is Not Available"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "receipt" && !v.relatedActivityId)
      c.addIssue({
        code: "custom",
        path: ["relatedActivityId"],
        message: "Link The Exact Source Confirmation Or Attempt",
      });
  });
export type ConnectionInput = z.input<typeof connectionSchema>;
export type ConnectionVersion = z.output<typeof connectionSchema> &
  RecordedSourceEvidence & { version: number };
export type ConnectionView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: ConnectionVersion[];
};
export type DeliveryCaseInput = z.input<typeof deliveryCaseSchema>;
export type DeliveryAccountInput = z.input<typeof deliveryAccountSchema>;
export type DeliveryCaseView = z.output<typeof deliveryCaseSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    connectionSnapshot: ConnectionVersion;
    events: (z.output<typeof deliveryAccountSchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export function deliverySourceOutcome(row: DeliveryCaseView) {
  return (
    row.events
      .filter((e) => ["confirmation", "attempt"].includes(e.kind))
      .at(-1)?.outcome ?? "unknown"
  );
}
export function deliveryReview(row: DeliveryCaseView) {
  const flags: string[] = [];
  if (deliverySourceOutcome(row) === "unknown")
    flags.push("Prior Outcome Unconfirmed; Retry Safety Not Established");
  return flags;
}
