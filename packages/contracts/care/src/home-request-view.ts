import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Home-Service Request Context")
  .max(5000);
export const homeRequestFields = [
  { key: "title", label: "Home-Service Request", mode: "text" },
  {
    key: "patientContext",
    label: "Patient And Identity Context",
    mode: "area",
  },
  {
    key: "requesterContext",
    label: "Requester And Their Stated Relationship",
    mode: "area",
  },
  {
    key: "requestedService",
    label: "Requested Service And Scope",
    mode: "area",
  },
  {
    key: "locationContext",
    label: "Home Location And Access Context",
    mode: "area",
  },
  {
    key: "timingContext",
    label: "Requested Timing And Coverage",
    mode: "area",
  },
  {
    key: "instructionContext",
    label: "Supplied Clinical Instructions Or Known Gaps",
    mode: "area",
  },
  {
    key: "receivingTeam",
    label: "Requested Home-Service Team Or Organisation",
    mode: "text",
  },
  {
    key: "payerContext",
    label: "Supplied Payer Or Purchaser Context",
    mode: "area",
  },
] as const;
export const homeRequestSchema = sourceEvidenceSchema
  .extend({
    title: text,
    patientId: optionalSourceText,
    patientContext: text,
    requesterContext: text,
    requestedService: text,
    locationContext: text,
    timingContext: text,
    instructionContext: text,
    receivingTeam: text,
    payerContext: optionalSourceText,
  })
  .strict();
export const homeRequestActivityOptions = [
  { value: "information_query", label: "Information Requested" },
  { value: "information_received", label: "Source Information Received" },
  { value: "assessment_account", label: "Receiving Assessment Account" },
  { value: "acceptance_account", label: "Scoped Service Acceptance Account" },
  { value: "decline_account", label: "Service Decline Account" },
  { value: "withdrawal", label: "Request Withdrawal Account" },
  { value: "coordination", label: "Coordination Note" },
] as const;
export const homeRequestActivityFields = [
  {
    key: "scopeText",
    label: "Source Decision Or Information And Its Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Named Source Or Receiving Responsibility",
    mode: "text",
  },
  {
    key: "instructionContext",
    label: "Instruction And Packet Receipt Or Review Context",
    mode: "area",
  },
] as const;
export const homeRequestActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "information_query",
      "information_received",
      "assessment_account",
      "acceptance_account",
      "decline_account",
      "withdrawal",
      "coordination",
    ]),
    scopeText: text,
    responsibleContext: text,
    instructionContext: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Home-Service Source File Handling Is Not Available"),
  })
  .strict();
export type HomeRequestInput = z.input<typeof homeRequestSchema>;
export type HomeRequestActivityInput = z.input<
  typeof homeRequestActivitySchema
>;
export type HomeRequestActivity = z.output<typeof homeRequestActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type HomeRequestView = z.output<typeof homeRequestSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName?: string;
    events: HomeRequestActivity[];
  };
export function homeRequestLatestDecision(row: HomeRequestView) {
  return [...row.events]
    .reverse()
    .find((event) =>
      ["acceptance_account", "decline_account", "withdrawal"].includes(
        event.kind,
      ),
    );
}
