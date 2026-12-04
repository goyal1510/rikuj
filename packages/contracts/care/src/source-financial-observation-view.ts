import { z } from "zod";
import {
  sourceEvidenceSchema,
  sourceEvidenceFieldDefinitions,
} from "./source-evidence-view";
import { isCivilDate } from "@rikuj/values/civil-date";
import {
  sourceMoneyShape,
  validateSourceMoney,
  sourceMoneyFieldDefinitions,
} from "./source-money-view";
const text = (message: string) => z.string().trim().min(1, message).max(5000);
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const date = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
);
/** Shared source value group, not a payment transaction or universal workflow record. */
export const sourceFinancialObservationSchema = sourceEvidenceSchema
  .extend({
    scopeText: text(
      "Record The Exact Scope, Source Outcome And What Remains Open",
    ),
    sourceFrom: date,
    sourceThrough: date,
    periodContext: text("Record The Source Period Or Its Uncertainty"),
    sourceReference: optional,
    referenceIssuer: optional,
    ...sourceMoneyShape,
    documentIds: z.array(z.string().min(1)).max(50),
  })
  .superRefine((value, ctx) => {
    if (
      value.sourceFrom &&
      value.sourceThrough &&
      value.sourceThrough < value.sourceFrom
    )
      ctx.addIssue({
        code: "custom",
        path: ["sourceThrough"],
        message: "Source End Cannot Precede Its Start",
      });
    if (!!value.sourceReference !== !!value.referenceIssuer)
      ctx.addIssue({
        code: "custom",
        path: ["referenceIssuer"],
        message: "Record Both Source Reference And Issuer, Or Neither",
      });
    validateSourceMoney(value, ctx);
  });
export const sourceFinancialObservationFields = [
  {
    key: "scopeText",
    label: "Source Outcome Scope And Open Work",
    mode: "area",
  },
  { key: "sourceFrom", label: "Source Period From", mode: "date" },
  { key: "sourceThrough", label: "Source Period Through", mode: "date" },
  { key: "periodContext", label: "Source Period Or Uncertainty", mode: "area" },
  { key: "sourceReference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  ...sourceMoneyFieldDefinitions,
  ...sourceEvidenceFieldDefinitions,
] as const;

export type SourceFinancialObservation = z.infer<
  typeof sourceFinancialObservationSchema
>;
export function blankSourceFinancialObservation(): SourceFinancialObservation {
  return {
    scopeText: "",
    sourceFrom: "",
    sourceThrough: "",
    periodContext: "",
    sourceReference: "",
    referenceIssuer: "",
    amount: "",
    currency: "",
    amountContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
}
