import { z } from "zod";
import {
  isDecimalAmount,
  compareDecimalAmounts,
  addDecimalAmounts,
  subtractDecimalAmounts,
} from "@rikuj/values/decimal";
export const optionalSourceText = z
  .string()
  .trim()
  .max(5000)
  .transform((value) => value || undefined)
  .optional();
/** A supplied number may have no supplied unit. Preserve it, but do not compare unlike or unlabelled units. */
export const sourceQuantitySchema = z
  .object({
    quantity: optionalSourceText.refine(
      (value) =>
        !value ||
        (isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0),
      "Enter A Nonnegative Exact Quantity",
    ),
    unitText: optionalSourceText,
    quantityContext: z
      .string()
      .trim()
      .min(1, "Describe The Quantity Basis And Uncertainty")
      .max(5000),
  })
  .strict();
export type SourceQuantity = Pick<
  z.output<typeof sourceQuantitySchema>,
  "quantity" | "unitText"
>;
export type QuantityComparisonReason =
  | "basis_quantity_missing"
  | "basis_unit_missing"
  | "no_observations"
  | "quantity_missing"
  | "unit_missing"
  | "unit_mismatch"
  | "precision";
/** Owners choose the corresponding source scope and current observations. This never converts units or certifies custody/quality. */
export function compareQuantitySources(
  basis: SourceQuantity,
  observations: SourceQuantity[],
) {
  const unknown = {
    basisQuantity: basis.quantity,
    unit: basis.unitText,
    total: undefined as string | undefined,
    difference: undefined as string | undefined,
    direction: undefined as -1 | 0 | 1 | undefined,
    reason: undefined as QuantityComparisonReason | undefined,
  };
  if (basis.quantity === undefined)
    return { ...unknown, reason: "basis_quantity_missing" as const };
  if (!basis.unitText)
    return { ...unknown, reason: "basis_unit_missing" as const };
  if (!observations.length)
    return { ...unknown, reason: "no_observations" as const };
  if (observations.some((item) => item.quantity === undefined))
    return { ...unknown, reason: "quantity_missing" as const };
  if (observations.some((item) => !item.unitText))
    return { ...unknown, reason: "unit_missing" as const };
  if (observations.some((item) => item.unitText !== basis.unitText))
    return { ...unknown, reason: "unit_mismatch" as const };
  try {
    const total = observations.reduce(
        (sum, item) => addDecimalAmounts(sum, item.quantity!),
        "0",
      ),
      difference = subtractDecimalAmounts(basis.quantity, total);
    return {
      ...unknown,
      total,
      difference,
      direction: compareDecimalAmounts(difference, "0"),
    };
  } catch {
    return { ...unknown, reason: "precision" as const };
  }
}
