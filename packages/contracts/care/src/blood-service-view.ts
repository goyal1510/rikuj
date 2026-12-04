import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
const text = z.string().trim().min(1, "Record The Supplied Context").max(5000);
const optional = z.string().trim().max(5000).optional();
export const bloodRequestFields = [
  { key: "title", label: "Request Title", mode: "text" },
  {
    key: "componentContext",
    label: "Requested Component And Quantity",
    mode: "area",
  },
  {
    key: "sampleContext",
    label: "Sample And Request References",
    mode: "area",
  },
  {
    key: "requesterContext",
    label: "Requesting Doctor And Ward",
    mode: "area",
  },
  { key: "remainingWork", label: "Pending Work", mode: "area" },
] as const;
export const bloodRequestSchema = sourceEvidenceSchema
  .extend({
    patientId: text,
    title: text,
    componentContext: text,
    sampleContext: text,
    requesterContext: text,
    remainingWork: text,
  })
  .strict();
export const bloodActivityOptions = [
  { value: "clarification", label: "Request Clarification" },
  { value: "unit_reference", label: "Component Unit Reference" },
  { value: "reservation", label: "Reservation Account" },
  { value: "issue", label: "Issue Account" },
  { value: "ward_receipt", label: "Ward Receipt" },
  { value: "administration", label: "Administration Record Reference" },
  { value: "return_request", label: "Unused Return Request" },
  { value: "return_receipt", label: "Return Receipt" },
  { value: "disposition", label: "Disposition Decision Reference" },
  { value: "reaction_notice", label: "Reaction Notification" },
  { value: "reaction_ack", label: "Notification Receipt" },
] as const;
export const bloodActivityFields = [
  { key: "scopeText", label: "Action And Exact Scope", mode: "area" },
  {
    key: "responsibleContext",
    label: "Responsible Person Or Team",
    mode: "area",
  },
  { key: "remainingWork", label: "Pending Work", mode: "area" },
] as const;
export const bloodUnitFields = [
  { key: "supplierName", label: "Supplying Centre", mode: "text" },
  { key: "unitReference", label: "Supplier Unit Reference", mode: "text" },
  { key: "componentLabel", label: "Component Label", mode: "text" },
  {
    key: "labelContext",
    label: "Group, Issue And Expiry As Supplied",
    mode: "area",
  },
] as const;
const unitKinds = [
  "reservation",
  "issue",
  "ward_receipt",
  "administration",
  "return_request",
  "return_receipt",
  "disposition",
  "reaction_notice",
];
export const bloodActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum(bloodActivityOptions.map((o) => o.value)),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    supplierName: optional,
    unitReference: optional,
    componentLabel: optional,
    labelContext: optional,
    relatedActivityId: optional,
    documentIds: z.array(z.string()).max(0, "Use Patient Documents For Files"),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.kind === "unit_reference")
      for (const key of [
        "supplierName",
        "unitReference",
        "componentLabel",
        "labelContext",
      ] as const)
        if (!v[key])
          c.addIssue({
            code: "custom",
            path: [key],
            message: "Record The Supplier And Exact Component Label",
          });
    if (
      v.kind !== "unit_reference" &&
      [v.supplierName, v.unitReference, v.componentLabel, v.labelContext].some(
        Boolean,
      )
    )
      c.addIssue({
        code: "custom",
        path: ["unitReference"],
        message: "Keep Label Details With The Component Unit Reference",
      });
    if (
      (unitKinds.includes(v.kind) || v.kind === "reaction_ack") &&
      !v.relatedActivityId
    )
      c.addIssue({
        code: "custom",
        path: ["relatedActivityId"],
        message: "Select The Exact Earlier Account",
      });
  });
export type BloodRequestInput = z.input<typeof bloodRequestSchema>;
export type BloodActivityInput = z.input<typeof bloodActivitySchema>;
export type BloodRequestView = z.output<typeof bloodRequestSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName: string;
    events: (z.output<typeof bloodActivitySchema> &
      RecordedSourceEvidence & { publicId: string })[];
  };
export const bloodRelatedKinds: Readonly<
  Partial<
    Record<BloodActivityInput["kind"], readonly BloodActivityInput["kind"][]>
  >
> = {
  reservation: ["unit_reference"],
  issue: ["unit_reference"],
  ward_receipt: ["issue"],
  administration: ["ward_receipt"],
  return_request: ["unit_reference", "issue", "ward_receipt"],
  return_receipt: ["return_request"],
  disposition: ["return_receipt"],
  reaction_notice: ["unit_reference", "administration"],
  reaction_ack: ["reaction_notice"],
};
export function bloodFollowUp(row: BloodRequestView) {
  const items: string[] = [];
  for (const [kind, next, label] of [
    ["issue", "ward_receipt", "Ward Receipt Not Linked"],
    ["return_request", "return_receipt", "Return Receipt Not Linked"],
    ["reaction_notice", "reaction_ack", "Notification Receipt Not Linked"],
  ] as const)
    if (
      row.events.some(
        (e) =>
          e.kind === kind &&
          !row.events.some(
            (n) => n.kind === next && n.relatedActivityId === e.publicId,
          ),
      )
    )
      items.push(label);
  return items;
}
