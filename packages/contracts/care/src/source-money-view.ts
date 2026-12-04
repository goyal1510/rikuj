import { z } from "zod";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const sourceMoneyShape = {
  amount: z.preprocess(
    (value) => (value === "" ? undefined : value),
    z
      .string()
      .refine(
        (value) =>
          isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
        "Enter An Exact Nonnegative Source Amount",
      )
      .optional(),
  ),
  currency: optional,
  amountContext: optional,
};
/** A sourced monetary value is not a posting. Currency can be known while its amount remains unknown. */
export function validateSourceMoney(
  value: { amount?: string; currency?: string; amountContext?: string },
  ctx: z.RefinementCtx,
) {
  if (value.amount !== undefined && (!value.currency || !value.amountContext))
    ctx.addIssue({
      code: "custom",
      path: ["amountContext"],
      message:
        "A Source Amount Needs Its Currency And Meaning; Unknown Is Not Zero",
    });
  else if (value.currency && !value.amountContext)
    ctx.addIssue({
      code: "custom",
      path: ["amountContext"],
      message:
        "Record The Supplied Currency Meaning And Why Its Amount Is Unknown",
    });
}
export const sourceMoneyFieldDefinitions = [
  { key: "amount", label: "Source Amount If Supplied", mode: "text" },
  { key: "currency", label: "Source Currency", mode: "text" },
  {
    key: "amountContext",
    label: "Source Amount Meaning And Limits",
    mode: "area",
  },
] as const;

/** Preserve known currency when the source amount is unknown; zero is an actual supplied amount. */
export function sourceMoneyText(value: { amount?: string; currency?: string }) {
  return value.amount === undefined
    ? value.currency
      ? `Amount Not Supplied · ${value.currency}`
      : "Not Supplied"
    : `${value.amount} ${value.currency ?? "Currency Not Supplied"}`;
}
