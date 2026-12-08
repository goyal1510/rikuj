import { z } from "zod";
import { sourceEvidenceSchema } from "./source-evidence-view";
const text = z.string().trim().min(1, "Record The History Context").max(10000);
const optionalText = z.string().trim().max(5000);
export const historyKnowledgeOptions = [
  { value: "reported", label: "Details Reported" },
  { value: "none_reported", label: "None Reported By This Source" },
  { value: "uncertain", label: "Not Known" },
  { value: "not_asked", label: "Not Asked" },
] as const;
const common = sourceEvidenceSchema.extend({
  knowledgeState: z.enum(
    ["reported", "none_reported", "uncertain", "not_asked"],
    { error: "Select The Source Knowledge State" },
  ),
  statementText: text,
});
export const clinicalHistorySchema = z
  .discriminatedUnion("category", [
    common
      .extend({
        category: z.literal("allergy"),
        substanceText: optionalText,
        reactionText: optionalText,
      })
      .strict(),
    common
      .extend({
        category: z.literal("medicine"),
        medicineText: optionalText,
        useContext: optionalText,
      })
      .strict(),
  ])
  .superRefine((value, ctx) => {
    if (
      value.knowledgeState === "none_reported" &&
      (value.category === "allergy"
        ? value.substanceText || value.reactionText
        : value.medicineText || value.useContext)
    )
      ctx.addIssue({
        code: "custom",
        path: ["knowledgeState"],
        message: "Keep A None-Reported Statement Separate From Named Details",
      });
  });
export type ClinicalHistoryInput = z.infer<typeof clinicalHistorySchema>;
export type ClinicalHistoryVersion = ClinicalHistoryInput & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  correctionReason?: string;
};
export type ClinicalHistoryStatement = {
  publicId: string;
  category: ClinicalHistoryInput["category"];
  versions: ClinicalHistoryVersion[];
};
export const clinicalHistoryLabels = {
  allergy: "Allergy Statements",
  medicine: "Medicine Use Statements",
} as const;
export const clinicalHistoryActions = {
  allergy: "Record Allergy Statement",
  medicine: "Record Medicine Use",
} as const;
export const clinicalHistoryFields = {
  allergy: [
    { key: "substanceText", label: "Reported Substance", mode: "text" },
    { key: "reactionText", label: "Reported Reaction", mode: "area" },
  ],
  medicine: [
    { key: "medicineText", label: "Reported Medicine", mode: "text" },
    { key: "useContext", label: "Reported Use And Schedule", mode: "area" },
  ],
} as const;
export const clinicalHistoryCommonFields = [
  { key: "statementText", label: "Statement And Uncertainty", mode: "area" },
] as const;
export function historyStatementLabel(value: ClinicalHistoryInput) {
  return (
    (value.category === "allergy" ? value.substanceText : value.medicineText) ||
    historyKnowledgeOptions.find(
      (option) => option.value === value.knowledgeState,
    )!.label
  );
}
export const medicineReviewFields = [
  { key: "scopeText", label: "Review Scope", mode: "area" },
  { key: "resultText", label: "Review Findings", mode: "area" },
  {
    key: "remainingWork",
    label: "Remaining Work Or Uncertainty",
    mode: "area",
  },
] as const;
export const medicineReviewSchema = z
  .object({
    statements: z
      .array(
        z
          .object({
            statementId: z.string().min(1),
            version: z.number().int().positive(),
          })
          .strict(),
      )
      .min(1, "Select At Least One Medicine Statement"),
    scopeText: text,
    resultText: text,
    remainingWork: text,
  })
  .strict()
  .superRefine((value, ctx) => {
    if (
      new Set(value.statements.map((row) => row.statementId)).size !==
      value.statements.length
    )
      ctx.addIssue({
        code: "custom",
        path: ["statements"],
        message: "Select Each Medicine Statement Once",
      });
  });
export type MedicineReviewInput = z.infer<typeof medicineReviewSchema>;
export type MedicineReviewView = Omit<MedicineReviewInput, "statements"> & {
  publicId: string;
  recordedAt: string;
  recordedBy: string;
  statements: {
    statementId: string;
    sourceConsultationId?: string;
    version: ClinicalHistoryVersion;
  }[];
};

/** Snapshot freshness only; not clinical completeness or an instruction to change treatment. */
export function medicineReviewVersionsChanged(
  review: MedicineReviewView,
  statements: readonly ClinicalHistoryStatement[],
) {
  return review.statements.some(
    (selected) =>
      statements
        .find(
          (row) =>
            row.publicId === selected.statementId &&
            row.category === "medicine",
        )
        ?.versions.at(-1)?.version !== selected.version.version,
  );
}
