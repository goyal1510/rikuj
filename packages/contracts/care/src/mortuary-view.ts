import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
const text = z.string().trim().min(1, "Record The Supplied Context").max(5000);
export const mortuaryFields = [
  { key: "title", label: "Record Title", mode: "text" },
  {
    key: "declarationContext",
    label: "Death Declaration Record Reference",
    mode: "area",
  },
  {
    key: "caseContext",
    label: "Hospital And External Case References",
    mode: "area",
  },
  {
    key: "requestContext",
    label: "Requester And Requested Arrangements",
    mode: "area",
  },
  { key: "remainingWork", label: "Pending Work", mode: "area" },
] as const;
export const mortuarySchema = sourceEvidenceSchema
  .extend({
    patientId: text,
    title: text,
    declarationContext: text,
    caseContext: text,
    requestContext: text,
    remainingWork: text,
  })
  .strict();
export const mortuaryActivityOptions = [
  { value: "clarification", label: "Reference Clarification" },
  { value: "preservation_request", label: "Preservation Request" },
  { value: "forwarding", label: "Request Forwarding" },
  { value: "decision", label: "Preservation Decision Reference" },
  { value: "custody_receipt", label: "Mortuary Custody Receipt" },
  { value: "hold", label: "Hold Direction Reference" },
  { value: "hold_resolution", label: "Hold Direction Update" },
  { value: "release_direction", label: "Release Direction Reference" },
  { value: "handover", label: "Physical Handover Account" },
  { value: "civil_report", label: "Civil Report Reference" },
  { value: "civil_acceptance", label: "Civil Registration Acceptance" },
  { value: "certificate", label: "Civil Certificate Issue Reference" },
] as const;
export const mortuaryActivityFields = [
  { key: "scopeText", label: "Action And Exact Scope", mode: "area" },
  {
    key: "responsibleContext",
    label: "Responsible Person Or Authority",
    mode: "area",
  },
  { key: "remainingWork", label: "Pending Work", mode: "area" },
] as const;
export const mortuaryCustodyFields = [
  {
    key: "custodyContext",
    label: "Body Reference, Location And Custody",
    mode: "area",
  },
  {
    key: "recipientContext",
    label: "Sender, Recipient And Acknowledgement",
    mode: "area",
  },
] as const;
export const mortuaryDirectionFields = [
  {
    key: "directionContext",
    label: "Direction Reference And Limits",
    mode: "area",
  },
] as const;
export const mortuaryActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum(mortuaryActivityOptions.map((o) => o.value)),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    relatedActivityId: z.string().trim().max(5000).optional(),
    custodyContext: z.string().trim().max(5000).optional(),
    recipientContext: z.string().trim().max(5000).optional(),
    directionContext: z.string().trim().max(5000).optional(),
    documentIds: z.array(z.string()).max(0, "Use Patient Documents For Files"),
  })
  .strict()
  .superRefine((v, c) => {
    const custody = ["custody_receipt", "handover"].includes(v.kind),
      direction = [
        "decision",
        "hold",
        "hold_resolution",
        "release_direction",
      ].includes(v.kind);
    for (const key of ["custodyContext", "recipientContext"] as const) {
      if (custody && !v[key])
        c.addIssue({
          code: "custom",
          path: [key],
          message: "Record Actual Custody And Recipient Context",
        });
      if (!custody && v[key])
        c.addIssue({
          code: "custom",
          path: [key],
          message: "Keep Custody Details With Their Actual Receipt Or Handover",
        });
    }
    if (direction && !v.directionContext)
      c.addIssue({
        code: "custom",
        path: ["directionContext"],
        message: "Retain The Source Direction And Its Limits",
      });
    if (!direction && v.directionContext)
      c.addIssue({
        code: "custom",
        path: ["directionContext"],
        message: "Keep Direction Details With Their Own Account",
      });
    if (
      [
        "forwarding",
        "decision",
        "hold_resolution",
        "handover",
        "civil_acceptance",
        "certificate",
      ].includes(v.kind) &&
      !v.relatedActivityId
    )
      c.addIssue({
        code: "custom",
        path: ["relatedActivityId"],
        message: "Select The Exact Earlier Account",
      });
  });
export type MortuaryInput = z.input<typeof mortuarySchema>;
export type MortuaryActivityInput = z.input<typeof mortuaryActivitySchema>;
export type MortuaryView = z.output<typeof mortuarySchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName: string;
    events: (z.output<typeof mortuaryActivitySchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export const mortuaryRelatedKinds: Readonly<
  Partial<
    Record<
      MortuaryActivityInput["kind"],
      readonly MortuaryActivityInput["kind"][]
    >
  >
> = {
  forwarding: ["preservation_request"],
  decision: ["preservation_request", "forwarding"],
  hold_resolution: ["hold"],
  handover: ["release_direction"],
  civil_acceptance: ["civil_report"],
  certificate: ["civil_acceptance"],
};
export function mortuaryFollowUp(row: MortuaryView) {
  const flags: string[] = [];
  const pending = (kind: string, next: readonly string[]) =>
    row.events.some(
      (e) =>
        e.kind === kind &&
        !row.events.some(
          (n) => next.includes(n.kind) && n.relatedActivityId === e.publicId,
        ),
    );
  if (
    row.events.some(
      (request) =>
        request.kind === "preservation_request" &&
        !row.events.some(
          (decision) =>
            decision.kind === "decision" &&
            (decision.relatedActivityId === request.publicId ||
              row.events.some(
                (forward) =>
                  forward.kind === "forwarding" &&
                  forward.relatedActivityId === request.publicId &&
                  decision.relatedActivityId === forward.publicId,
              )),
        ),
    )
  )
    flags.push("Preservation Decision Not Linked");
  if (pending("hold", ["hold_resolution"]))
    flags.push("Hold Update Not Linked");
  if (pending("release_direction", ["handover"]))
    flags.push("Physical Handover Not Linked");
  if (pending("civil_report", ["civil_acceptance"]))
    flags.push("Civil Acceptance Not Linked");
  return flags;
}
