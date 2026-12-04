import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import {
  isDecimalAmount,
  addDecimalAmounts,
  subtractDecimalAmounts,
} from "@rikuj/values/decimal";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
import type { SettlementView } from "./settlement-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Period Review Basis")
  .max(5000);
const amount = optionalSourceText.refine(
  (v) => v === undefined || isDecimalAmount(v),
  "Enter An Exact Signed Position Or Leave It Unknown",
);
const date = z.preprocess(
  (v) => (v === "" ? undefined : v),
  z.string().refine(isCivilDate, "Enter A Valid Civil Date").optional(),
);
export const periodReviewFields = [
  { key: "title", label: "Period Review", mode: "text" },
  {
    key: "entityAccountContext",
    label: "Entity And Account Scope",
    mode: "area",
  },
  {
    key: "periodContext",
    label: "Source Period And Cutoff Basis",
    mode: "area",
  },
  { key: "fromDate", label: "Period From If Known", mode: "date" },
  { key: "throughDate", label: "Period Through If Known", mode: "date" },
  { key: "currency", label: "Source Currency", mode: "text" },
  { key: "openingPosition", label: "Reported Opening Position", mode: "text" },
  { key: "netMovement", label: "Reported Net Movement", mode: "text" },
  { key: "closingPosition", label: "Reported Closing Position", mode: "text" },
  {
    key: "positionBasis",
    label: "Position Meaning, Signs And Included Sources",
    mode: "area",
  },
  {
    key: "unresolvedContext",
    label: "Unresolved Items, Remaining Owner And Exclusions",
    mode: "area",
  },
  { key: "changeReason", label: "Snapshot Change Reason", mode: "area" },
] as const;
export const periodReviewSchema = sourceEvidenceSchema
  .extend({
    title: text,
    entityAccountContext: text,
    periodContext: text,
    fromDate: date,
    throughDate: date,
    currency: z.string().trim().min(1).max(12),
    openingPosition: amount,
    netMovement: amount,
    closingPosition: amount,
    positionBasis: text,
    unresolvedContext: text,
    changeReason: optionalSourceText,
    settlementIds: z.array(z.string().min(1)).max(100),
    expectedSourceStamp: z.string().min(1),
  })
  .strict()
  .superRefine((v, c) => {
    if (v.fromDate && v.throughDate && v.throughDate < v.fromDate)
      c.addIssue({
        code: "custom",
        path: ["throughDate"],
        message: "Period End Cannot Precede Its Start",
      });
    if (new Set(v.settlementIds).size !== v.settlementIds.length)
      c.addIssue({
        code: "custom",
        path: ["settlementIds"],
        message: "Select Each Source Settlement Once",
      });
  });
export const periodAccountOptions = [
  { value: "preparation", label: "Source Preparation Account" },
  { value: "review", label: "Source Review Account" },
  { value: "difference", label: "Difference Or Residual Follow-Up" },
  { value: "source_close", label: "Source Close Account" },
  { value: "source_reopen", label: "Source Reopen Account" },
  { value: "clarification", label: "Source Clarification" },
] as const;
export const periodAccountFields = [
  { key: "scopeText", label: "Reviewed Scope And Conclusion", mode: "area" },
  {
    key: "responsibleContext",
    label: "Source Reviewer Or Responsible Function",
    mode: "text",
  },
  {
    key: "remainingWork",
    label: "Remaining Items And Next Responsible Function",
    mode: "area",
  },
  {
    key: "authorityContext",
    label: "Source Decision Or Authority Basis And Limits",
    mode: "area",
  },
] as const;
export const periodAccountSchema = sourceEvidenceSchema
  .extend({
    kind: z.enum([
      "preparation",
      "review",
      "difference",
      "source_close",
      "source_reopen",
      "clarification",
    ]),
    scopeText: text,
    responsibleContext: text,
    remainingWork: text,
    authorityContext: text,
    documentIds: z
      .array(z.string())
      .max(0, "General Period Evidence File Storage Is Not Available"),
  })
  .strict();
export type PeriodReviewInput = z.input<typeof periodReviewSchema>;
export type PeriodAccountInput = z.input<typeof periodAccountSchema>;
export type PeriodReviewVersion = z.output<typeof periodReviewSchema> &
  RecordedSourceEvidence & {
    version: number;
    settlementSnapshots: SettlementView[];
  };
export type PeriodReviewView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: PeriodReviewVersion[];
  events: (z.output<typeof periodAccountSchema> &
    RecordedSourceEvidence & { publicId: string; snapshotVersion: number })[];
};
export function periodPositionComparison(
  value: Pick<
    PeriodReviewVersion,
    "openingPosition" | "netMovement" | "closingPosition"
  >,
) {
  if (
    value.openingPosition === undefined ||
    value.netMovement === undefined ||
    value.closingPosition === undefined
  )
    return { kind: "unknown" as const };
  try {
    const expected = addDecimalAmounts(
      value.openingPosition,
      value.netMovement,
    );
    return {
      kind: "comparable" as const,
      expectedClosing: expected,
      difference: subtractDecimalAmounts(value.closingPosition, expected),
    };
  } catch {
    return { kind: "precision" as const };
  }
}
