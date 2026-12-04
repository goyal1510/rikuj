import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
const text = z.string().trim().min(1, "Record The Equipment Context").max(5000);
const optional = z
  .string()
  .trim()
  .max(5000)
  .transform((value) => value || undefined)
  .optional();
export const equipmentFields = [
  { key: "name", label: "Equipment Name", mode: "text" },
  { key: "assetReference", label: "Source Asset Reference", mode: "text" },
  { key: "assetIssuer", label: "Asset Reference Issuer", mode: "text" },
  { key: "manufacturerModel", label: "Manufacturer And Model", mode: "text" },
  { key: "serialNumber", label: "Manufacturer Serial Number", mode: "text" },
  {
    key: "identityContext",
    label: "Unit Identity And Uncertainty",
    mode: "area",
  },
  { key: "locationContext", label: "Recorded Location", mode: "text" },
  {
    key: "custodianContext",
    label: "Custodian And Ownership Context",
    mode: "area",
  },
  {
    key: "coverContext",
    label: "Warranty Or Service Cover Context",
    mode: "area",
  },
] as const;
export const equipmentSchema = sourceEvidenceSchema
  .extend({
    name: text,
    assetReference: optional,
    assetIssuer: optional,
    manufacturerModel: optional,
    serialNumber: optional,
    identityContext: text,
    locationContext: text,
    custodianContext: text,
    coverContext: optional,
    productId: optional,
    productRevision: z.number().int().positive().optional(),
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.assetReference) !== Boolean(value.assetIssuer))
      context.addIssue({
        code: "custom",
        path: ["assetReference"],
        message: "Keep The Asset Reference And Issuer Together",
      });
    if (Boolean(value.productId) !== Boolean(value.productRevision))
      context.addIssue({
        code: "custom",
        path: ["productId"],
        message: "Keep The Product Reference And Revision Together",
      });
  });
export type EquipmentInput = z.input<typeof equipmentSchema>;
export const equipmentActivityOptions = [
  { value: "fault_report", label: "Fault Reported" },
  { value: "work_report", label: "Service Work Reported" },
  { value: "verification_report", label: "Verification Evidence Reported" },
  { value: "availability_statement", label: "Availability Statement Reported" },
  { value: "custody_report", label: "Custody Change Reported" },
  { value: "standby_report", label: "Standby Equipment Reported" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const equipmentActivityFields = [
  { key: "scopeText", label: "Work, Check Or Movement Details", mode: "area" },
  {
    key: "authorityContext",
    label: "Reported Decision Or Responsibility Basis",
    mode: "area",
  },
] as const;
export const equipmentAvailabilityOptions = [
  { value: "", label: "No Availability Statement" },
  { value: "unknown", label: "Source Says Unknown" },
  { value: "available", label: "Source Reports Available" },
  { value: "unavailable", label: "Source Reports Unavailable" },
  { value: "restricted", label: "Source Reports Restricted" },
] as const;
export const equipmentActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "fault_report",
      "work_report",
      "verification_report",
      "availability_statement",
      "custody_report",
      "standby_report",
      "clarification",
    ]),
    scopeText: text,
    authorityContext: optional,
    sourceAvailability: z
      .enum(["", "unknown", "available", "unavailable", "restricted"])
      .transform((value) => value || undefined)
      .optional(),
    documentIds: z
      .array(z.string())
      .max(0, "General Equipment File Storage Is Not Available"),
  })
  .strict()
  .superRefine((value, context) => {
    if (
      value.kind === "availability_statement" &&
      (!value.sourceAvailability || !value.authorityContext)
    )
      context.addIssue({
        code: "custom",
        path: ["sourceAvailability"],
        message: "Record The Source Availability And Decision Basis",
      });
    if (value.kind !== "availability_statement" && value.sourceAvailability)
      context.addIssue({
        code: "custom",
        path: ["sourceAvailability"],
        message:
          "Keep Availability Statements Separate From Other Work Evidence",
      });
  });
export type EquipmentActivityInput = z.input<typeof equipmentActivitySchema>;
export type EquipmentActivity = z.output<typeof equipmentActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
};
export type EquipmentView = z.output<typeof equipmentSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    productName?: string;
    events: EquipmentActivity[];
  };
export function equipmentAvailability(row: EquipmentView) {
  const position = row.events
    .map((event) => event.kind)
    .lastIndexOf("availability_statement");
  const later = row.events.length > position + 1;
  if (position < 0) return "Availability Not Established";
  if (later) return "Later Activity Needs Review";
  return (
    equipmentAvailabilityOptions.find(
      (option) => option.value === row.events[position]!.sourceAvailability,
    )?.label ?? "Availability Not Established"
  );
}
