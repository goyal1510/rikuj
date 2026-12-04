import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Handover Context")
  .max(5000);
export const homeHandoverFields = [
  { key: "title", label: "Pending Handover", mode: "text" },
  { key: "scopeText", label: "Requested Next Work And Limits", mode: "area" },
  {
    key: "remainingContext",
    label: "Unfinished Work And Known Gaps",
    mode: "area",
  },
] as const;
export const homeHandoverSchema = sourceEvidenceSchema
  .extend({
    serviceId: text,
    serviceVersion: z.number().int().positive(),
    serviceEventCount: z.number().int().nonnegative(),
    receiverActorId: text,
    title: text,
    scopeText: text,
    remainingContext: text,
  })
  .strict();
export const homeHandoverActivityOptions = [
  { value: "accepted", label: "Receiver Acceptance" },
  { value: "declined", label: "Receiver Decline" },
  { value: "progress", label: "Receiver Progress Account" },
  { value: "completed", label: "Receiver Completion Account" },
  { value: "clarification", label: "Clarification Account" },
  { value: "withdrawal", label: "Sender Withdrawal Account" },
] as const;
export const homeHandoverActivityFields = [
  { key: "scopeText", label: "Action And Accepted Scope", mode: "area" },
  {
    key: "remainingContext",
    label: "Remaining Work And Next Responsibility",
    mode: "area",
  },
] as const;
export const homeHandoverActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "accepted",
      "declined",
      "progress",
      "completed",
      "clarification",
      "withdrawal",
    ]),
    scopeText: text,
    remainingContext: text,
    documentIds: z
      .array(z.string())
      .max(0, "Handover Source Files Are Not Available"),
  })
  .strict();
export type HomeHandoverInput = z.input<typeof homeHandoverSchema>;
export type HomeHandoverActivityInput = z.input<
  typeof homeHandoverActivitySchema
>;
export type HomeHandoverView = z.output<typeof homeHandoverSchema> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  senderName: string;
  receiverName: string;
  serviceTitle: string;
  patientName?: string;
  patientContext?: string;
  serviceScopeSnapshot: string;
  instructionSnapshot: string;
  events: (z.output<typeof homeHandoverActivitySchema> & {
    publicId: string;
    recordedAt: string;
    recordedBy: string;
  })[];
};
/** Sender accounts do not silently end accepted receiver responsibility. */
export function homeHandoverReceiverAccount(row: HomeHandoverView) {
  return row.events
    .slice()
    .reverse()
    .find((event) =>
      ["accepted", "declined", "completed"].includes(event.kind),
    );
}
export function homeHandoverLabel(row: HomeHandoverView) {
  const kind = homeHandoverReceiverAccount(row)?.kind;
  return kind === "accepted"
    ? "Accepted — Work Pending"
    : kind === "declined"
      ? "Decline Recorded"
      : kind === "completed"
        ? "Completion Recorded"
        : "Awaiting Receiver";
}

export function homeHandoverPending(row: HomeHandoverView) {
  return homeHandoverReceiverAccount(row)?.kind !== "completed";
}
