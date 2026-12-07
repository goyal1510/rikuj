import { z } from "zod";
import {
  sourceEvidenceSchema,
  sourceDocumentSnapshotSchema,
} from "./source-evidence-view";
const text = z.string().trim().min(1, "Describe The Sharing Context").max(5000);
export const disclosureFields = [
  { key: "title", label: "Record-Sharing Request", mode: "text" },
  {
    key: "requesterContext",
    label: "Requester And Claimed Authority",
    mode: "area",
  },
  { key: "purposeText", label: "Requested Purpose", mode: "area" },
  {
    key: "recipientContext",
    label: "Requested Recipient And Collector",
    mode: "area",
  },
  {
    key: "recordsContext",
    label: "Requested Records And Period",
    mode: "area",
  },
] as const;
export const disclosureSchema = sourceEvidenceSchema
  .extend({
    patientId: text,
    reviewerId: text,
    title: text,
    requesterContext: text,
    purposeText: text,
    recipientContext: text,
    recordsContext: text,
  })
  .strict();
export const disclosurePacketFields = [
  { key: "purposeText", label: "Selection Purpose", mode: "area" },
  {
    key: "recipientContext",
    label: "Exact Recipient And Collector Context",
    mode: "area",
  },
  { key: "scopeText", label: "Selected Scope And Exclusions", mode: "area" },
  {
    key: "restrictionContext",
    label: "Source Restrictions And Known Gaps",
    mode: "area",
  },
] as const;
export const disclosurePacketSchema = sourceEvidenceSchema
  .extend({
    purposeText: text,
    recipientContext: text,
    scopeText: text,
    restrictionContext: text,
    documents: z
      .array(sourceDocumentSnapshotSchema)
      .min(1, "Select At Least One Document")
      .max(100),
  })
  .strict();
export const disclosureActivityOptions = [
  { value: "identity_check", label: "Recipient Verification Account" },
  { value: "authority_check", label: "Authority Verification Account" },
  { value: "restriction_check", label: "Source Restriction Review Account" },
  { value: "approved", label: "Approval Account" },
  { value: "refused", label: "Refusal Account" },
  { value: "release_account", label: "Release Account" },
  { value: "receipt_account", label: "Recipient Receipt Account" },
  { value: "exception", label: "Exception Or Additional Information" },
] as const;
export const disclosureActivityFields = [
  { key: "scopeText", label: "Action, Evidence And Limits", mode: "area" },
  {
    key: "recipientContext",
    label: "Actual Recipient Or Collector Context",
    mode: "area",
  },
] as const;
export const disclosureVerificationOptions = [
  { value: "not_applicable", label: "Not A Verification Account" },
  { value: "satisfied", label: "Source Reports Satisfied" },
  { value: "concern", label: "Concern Recorded" },
  { value: "unestablished", label: "Not Established" },
] as const;
export function disclosureVerificationLabel(
  result: (typeof disclosureVerificationOptions)[number]["value"],
) {
  return disclosureVerificationOptions.find(
    (option) => option.value === result,
  )!.label;
}
export const disclosureActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "identity_check",
      "authority_check",
      "restriction_check",
      "approved",
      "refused",
      "release_account",
      "receipt_account",
      "exception",
    ]),
    scopeText: text,
    recipientContext: text,
    result: z.enum(["not_applicable", "satisfied", "concern", "unestablished"]),
    relatedReleaseId: z.string().optional(),
    documentIds: z
      .array(z.string())
      .max(0, "General Disclosure Attachments Are Not Available"),
  })
  .strict()
  .superRefine((value, ctx) => {
    const check = [
      "identity_check",
      "authority_check",
      "restriction_check",
    ].includes(value.kind);
    if (check === (value.result === "not_applicable"))
      ctx.addIssue({
        code: "custom",
        path: ["result"],
        message: check
          ? "Record The Verification Result"
          : "Keep Verification Results With Their Check Accounts",
      });
    if (value.kind === "receipt_account" && !value.relatedReleaseId)
      ctx.addIssue({
        code: "custom",
        path: ["relatedReleaseId"],
        message: "Link The Exact Release Account",
      });
    if (value.kind !== "receipt_account" && value.relatedReleaseId)
      ctx.addIssue({
        code: "custom",
        path: ["relatedReleaseId"],
        message: "Only Receipt Accounts Link A Release Account",
      });
  });
export type DisclosureInput = z.input<typeof disclosureSchema>;
export type DisclosurePacketInput = z.input<typeof disclosurePacketSchema>;
export type DisclosureActivityInput = z.input<typeof disclosureActivitySchema>;
export type DisclosurePacket = DisclosurePacketInput & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
  frozenAt?: string;
  frozenBy?: string;
};
export type DisclosureEvent = z.output<typeof disclosureActivitySchema> & {
  publicId: string;
  packetVersion: number;
  recordedAt: string;
  recordedBy: string;
  verificationIds?: string[];
  decisionId?: string;
};
export type DisclosureView = z.output<typeof disclosureSchema> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientName: string;
  reviewerName: string;
  recordedAt: string;
  recordedBy: string;
  packets: DisclosurePacket[];
  events: DisclosureEvent[];
};
export const disclosureCheckKinds = [
  "identity_check",
  "authority_check",
  "restriction_check",
] as const;
export function disclosureChecks(row: DisclosureView, version: number) {
  return disclosureCheckKinds.map((kind) =>
    row.events
      .slice()
      .reverse()
      .find((event) => event.packetVersion === version && event.kind === kind),
  );
}
export function disclosureDecision(row: DisclosureView, version: number) {
  return row.events
    .slice()
    .reverse()
    .find(
      (event) =>
        event.packetVersion === version &&
        ["approved", "refused"].includes(event.kind),
    );
}
export function disclosureStatus(row: DisclosureView) {
  const packet = row.packets.at(-1);
  if (!packet) return "Selection Not Recorded";
  const events = row.events.filter(
    (event) => event.packetVersion === packet.version,
  );
  if (events.some((event) => event.kind === "receipt_account"))
    return "Receipt Account Recorded";
  if (events.some((event) => event.kind === "release_account"))
    return "Release Account Recorded";
  const decision = disclosureDecision(row, packet.version);
  return decision?.kind === "approved"
    ? "Approval Account Recorded"
    : decision?.kind === "refused"
      ? "Refusal Account Recorded"
      : packet.frozenAt
        ? "Selection Frozen"
        : "Selection Draft";
}
export { sameSourceDocuments as sameDisclosureDocuments } from "./source-evidence-view";
