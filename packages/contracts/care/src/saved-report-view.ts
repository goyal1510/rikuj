import { z } from "zod";
import { reportRangeSchema } from "./reporting-view";
export const reportSelectionSchema = z.discriminatedUnion("kind", [
  z
    .object({
      kind: z.literal("flow"),
      range: reportRangeSchema,
      cohort: z.enum([
        "all",
        "appointments",
        "cancelled",
        "arrivals",
        "consultations",
        "unsigned",
      ]),
    })
    .strict(),
  z
    .object({
      kind: z.literal("resource"),
      cohort: z.enum(["all", "held", "negative", "calculation"]),
    })
    .strict(),
  z
    .object({
      kind: z.literal("work"),
      cohort: z.enum([
        "all",
        "open_followup",
        "proposed",
        "deferred",
        "open_conversation",
      ]),
    })
    .strict(),
  z
    .object({
      kind: z.literal("finance"),
      sourceKind: z.enum([
        "all",
        "reports",
        "balance",
        "collection",
        "claim",
        "obligation",
        "refund",
        "settlement",
      ]),
    })
    .strict(),
]);
export type ReportSelection = z.infer<typeof reportSelectionSchema>;
export const savedReportNameSchema = z
  .string()
  .trim()
  .min(1, "Enter A View Name")
  .max(150, "Keep The View Name Within 150 Characters");
export type SavedReportVersion = {
  version: number;
  name: string;
  selection: ReportSelection;
  archived: boolean;
  recordedAt: string;
  recordedBy: string;
};
export type SavedReportView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  actorId: string;
  versions: SavedReportVersion[];
};
export const savedReportKindLabels = {
  flow: "Patient Flow",
  resource: "Resources",
  work: "Work And Exceptions",
  finance: "Financial Sources",
} as const;
export type QueryReader = { get(name: string): string | null };
export function readReportChoice<Value extends string>(
  query: QueryReader,
  name: string,
  values: readonly Value[],
  fallback: Value,
): Value {
  const value = query.get(name);
  return value && values.includes(value as Value) ? (value as Value) : fallback;
}
