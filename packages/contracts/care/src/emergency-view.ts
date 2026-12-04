import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Supplied Emergency Context")
  .max(5000);
/** Documentary coordination only: no clinical triage category, treatment or admission decision. */
export const emergencyFields = [
  { key: "title", label: "Work Context", mode: "text" },
  {
    key: "subjectDescription",
    label: "Source Identity And Uncertainty",
    mode: "area",
  },
  {
    key: "arrivalContext",
    label: "Source Arrival, Mode And Entrance Receipt",
    mode: "area",
  },
  {
    key: "responsibilityContext",
    label: "Source Clinical Team And Responsibility Context",
    mode: "area",
  },
  {
    key: "packetContext",
    label: "Source Papers, Versions And Missing Information",
    mode: "area",
  },
  {
    key: "pendingContext",
    label: "Pending Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const emergencySchema = sourceEvidenceSchema
  .extend({
    patientId: optionalSourceText,
    title: text,
    subjectDescription: text,
    arrivalContext: text,
    responsibilityContext: text,
    packetContext: text,
    pendingContext: text,
  })
  .strict();
export const emergencyAccountOptions = [
  { value: "arrival", label: "Source Entrance Receipt" },
  {
    value: "team_acceptance",
    label: "Source Clinical Responsibility Acceptance",
  },
  { value: "assessment", label: "Source Assessment Documentation" },
  { value: "packet_sent", label: "Source Packet Handoff" },
  { value: "packet_receipt", label: "Source Packet Receipt" },
  { value: "handoff", label: "Source Pending Work Handoff" },
  { value: "handoff_receipt", label: "Source Pending Work Acceptance" },
  { value: "disposition", label: "Source Disposition Decision" },
  { value: "departure", label: "Source Physical Departure" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const emergencyAccountFields = [
  {
    key: "scopeText",
    label: "Exact Source Event And Known Limits",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Source Sender, Receiver And Responsible Team",
    mode: "area",
  },
  {
    key: "remainingWork",
    label: "Unfinished Work And Next Responsible Function",
    mode: "area",
  },
] as const;
export const emergencyAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "arrival",
      "team_acceptance",
      "assessment",
      "packet_sent",
      "packet_receipt",
      "handoff",
      "handoff_receipt",
      "disposition",
      "departure",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    relatedActivityId: optionalSourceText,
    documentIds: z
      .array(z.string())
      .max(0, "Use The Patient Documents Workflow For Files"),
  })
  .strict();
export type EmergencyInput = z.input<typeof emergencySchema>;
export type EmergencyAccountInput = z.input<typeof emergencyAccountSchema>;
export type EmergencyView = z.output<typeof emergencySchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName?: string;
    events: (z.output<typeof emergencyAccountSchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export function emergencyReview(row: EmergencyView) {
  const flags: string[] = [];
  if (!row.patientId) flags.push("Local Patient Association Not Established");
  if (
    row.events.some((e) => e.kind === "arrival") &&
    !row.events.some((e) => e.kind === "team_acceptance")
  )
    flags.push("Entrance Receipt Does Not Establish Clinical Responsibility");
  for (const [kind, receipt, message] of [
    ["packet_sent", "packet_receipt", "Packet Receipt Not Linked"],
    ["handoff", "handoff_receipt", "Pending Work Acceptance Not Linked"],
  ] as const) {
    if (
      row.events.some(
        (e) =>
          e.kind === kind &&
          !row.events.some(
            (r) => r.kind === receipt && r.relatedActivityId === e.publicId,
          ),
      )
    )
      flags.push(message);
  }
  if (
    row.events.some((e) => e.kind === "disposition") &&
    !row.events.some((e) => e.kind === "departure")
  )
    flags.push("Physical Departure Not Recorded");
  return flags;
}
