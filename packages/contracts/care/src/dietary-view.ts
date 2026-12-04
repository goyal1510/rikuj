import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceQuantitySchema,
  optionalSourceText,
} from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Meal Service Context")
  .max(5000);
export const dietaryFields = [
  { key: "title", label: "Meal Service Request", mode: "text" },
  {
    key: "beneficiaryContext",
    label: "Intended Recipient Or Group",
    mode: "area",
  },
  {
    key: "instructionContext",
    label: "Supplied Diet Instruction And Source Reference",
    mode: "area",
  },
  { key: "mealContext", label: "Meal Occasion And Coverage", mode: "text" },
  {
    key: "destinationContext",
    label: "Requested Ward Or Receiving Place",
    mode: "text",
  },
  {
    key: "requestedTeam",
    label: "Requested Dietary Team Or Organisation",
    mode: "text",
  },
  { key: "quantity", label: "Requested Quantity", mode: "text" },
  { key: "unitText", label: "Source Quantity Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Requested Quantity Basis And Uncertainty",
    mode: "area",
  },
] as const;
export const dietarySchema = sourceEvidenceSchema
  .extend({
    title: text,
    beneficiaryContext: text,
    instructionContext: text,
    mealContext: text,
    destinationContext: text,
    requestedTeam: text,
    patientId: optionalSourceText,
    stayId: optionalSourceText,
    ...sourceQuantitySchema.shape,
  })
  .strict()
  .superRefine((value, context) => {
    if (value.stayId && !value.patientId)
      context.addIssue({
        code: "custom",
        path: ["patientId"],
        message: "Keep A Stay Linked To Its Actual Patient",
      });
  });
export const dietaryActivityOptions = [
  { value: "instruction_change", label: "Source Instruction Change" },
  { value: "change_acknowledgement", label: "Kitchen Change Acknowledgement" },
  { value: "dispatch", label: "Kitchen Dispatch Report" },
  { value: "ward_receipt", label: "Ward Receipt Report" },
  { value: "intake", label: "Patient Intake Report" },
  { value: "nonreceipt", label: "Nonreceipt Or Nonservice Report" },
  { value: "return", label: "Meal Return Report" },
  { value: "cancellation", label: "Cancellation Communicated" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const dietaryActivityFields = [
  {
    key: "scopeText",
    label: "Reported Action Or Changed Instruction",
    mode: "area",
  },
  {
    key: "responsibleContext",
    label: "Sending Or Receiving Person And Team",
    mode: "text",
  },
  { key: "quantity", label: "Reported Quantity", mode: "text" },
  { key: "unitText", label: "Reported Quantity Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Reported Quantity Basis And Uncertainty",
    mode: "area",
  },
] as const;
export const dietaryActivitySchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "instruction_change",
      "change_acknowledgement",
      "dispatch",
      "ward_receipt",
      "intake",
      "nonreceipt",
      "return",
      "cancellation",
      "clarification",
    ]),
    instructionBasis: text,
    relatedActivityId: optionalSourceText,
    scopeText: text,
    responsibleContext: text,
    ...sourceQuantitySchema.shape,
    documentIds: z
      .array(z.string())
      .max(0, "General Dietary File Storage Is Not Available"),
  })
  .strict();
export type DietaryInput = z.input<typeof dietarySchema>;
export type DietaryActivityInput = z.input<typeof dietaryActivitySchema>;
export type DietaryActivity = z.output<typeof dietaryActivitySchema> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
  knownInstructionIds: string[];
};
export type DietaryView = z.output<typeof dietarySchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    patientName?: string;
    events: DietaryActivity[];
  };
export function dietaryInstructionSources(row: DietaryView) {
  return [
    row.publicId,
    ...row.events
      .filter((event) => event.kind === "instruction_change")
      .map((event) => event.publicId),
  ];
}
/** Current recorded evidence, not a prescribed current diet or clinical state. */
export function dietaryActivityReview(
  row: DietaryView,
  event: DietaryActivity,
) {
  const flags: string[] = [];
  if (
    dietaryInstructionSources(row).some(
      (id) => !event.knownInstructionIds.includes(id) && id !== event.publicId,
    )
  )
    flags.push("Later Instruction Account Recorded");
  if (event.kind === "ward_receipt" && !event.relatedActivityId)
    flags.push("Dispatch Account Not Linked");
  const related = row.events.find(
    (item) => item.publicId === event.relatedActivityId,
  );
  if (
    event.kind === "ward_receipt" &&
    related &&
    related.instructionBasis !== event.instructionBasis
  )
    flags.push("Receipt And Dispatch Instruction Bases Need Review");
  if (event.kind === "intake" && !row.patientId)
    flags.push("Individual Patient Not Linked");
  return flags;
}

export function dietaryAcknowledgements(
  row: DietaryView,
  instructionId: string,
) {
  return row.events.filter(
    (event) =>
      event.kind === "change_acknowledgement" &&
      event.relatedActivityId === instructionId,
  );
}
