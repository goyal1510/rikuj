import { z } from "zod";
/** Supplied work-account outcome only, independent of workflow status or verified clinical completion. No default is inferred. */
export const sourceWorkOutcomeSchema = z.enum(
  ["completed", "partial", "not_performed"],
  { error: "Select The Source Work Outcome" },
);

const sourceWorkOutcomeLabels = {
  completed: "Completed",
  partial: "Partly Completed",
  not_performed: "Not Performed",
} as const satisfies Readonly<
  Record<z.infer<typeof sourceWorkOutcomeSchema>, string>
>;
/** Missing/unknown source data is not silently displayed as completed or not performed. */
export function sourceWorkOutcomeLabel(value: unknown): string {
  return typeof value === "string" &&
    Object.hasOwn(sourceWorkOutcomeLabels, value)
    ? sourceWorkOutcomeLabels[value as keyof typeof sourceWorkOutcomeLabels]
    : "Outcome Not Recorded";
}
