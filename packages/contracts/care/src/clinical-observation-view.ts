import { z } from "zod";
import { isDecimalAmount } from "@rikuj/values/decimal";
import { sourceEvidenceSchema } from "./source-evidence-view";
const text = z
  .string()
  .trim()
  .min(1, "Record The Observation Detail")
  .max(5000);
const common = sourceEvidenceSchema.extend({
  label: text.max(300),
  methodText: z.string().trim().max(5000).optional(),
});
export const observationValueKinds = [
  { value: "quantity", label: "Quantity" },
  { value: "text", label: "Source Text" },
  { value: "boolean", label: "Yes Or No" },
  { value: "coded", label: "Source Code" },
  { value: "missing", label: "Not Available" },
] as const;
export const observationSchema = z
  .discriminatedUnion("valueKind", [
    common
      .extend({
        valueKind: z.literal("quantity"),
        valueDecimal: text.refine(
          isDecimalAmount,
          "Enter A Decimal Without Rounding Or Conversion",
        ),
        unitText: z.string().trim().max(300),
        dimensionlessBasis: z.string().trim().max(5000),
      })
      .strict(),
    common.extend({ valueKind: z.literal("text"), valueText: text }).strict(),
    common
      .extend({ valueKind: z.literal("boolean"), valueBoolean: z.boolean() })
      .strict(),
    common
      .extend({
        valueKind: z.literal("coded"),
        valueCode: text,
        codeSystem: text,
      })
      .strict(),
    common
      .extend({ valueKind: z.literal("missing"), missingReason: text })
      .strict(),
  ])
  .superRefine((value, ctx) => {
    if (
      value.valueKind === "quantity" &&
      Boolean(value.unitText) === Boolean(value.dimensionlessBasis)
    )
      ctx.addIssue({
        code: "custom",
        path: ["unitText"],
        message: "Record The Source Unit Or An Explicit Dimensionless Basis",
      });
  });
export type ObservationInput = z.infer<typeof observationSchema>;
export type ObservationVersion = ObservationInput & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  correctionReason?: string;
};
export type ClinicalObservation = {
  publicId: string;
  versions: ObservationVersion[];
};
export const observationFields = [
  { key: "label", label: "Observation", mode: "text" },
  { key: "methodText", label: "Method Or Conditions", mode: "text" },
] as const;
export const observationValueFields = {
  quantity: [
    { key: "valueDecimal", label: "Source Decimal", mode: "text" },
    { key: "unitText", label: "Source Unit", mode: "text" },
    { key: "dimensionlessBasis", label: "Dimensionless Basis", mode: "text" },
  ],
  text: [{ key: "valueText", label: "Source Value", mode: "area" }],
  boolean: [],
  coded: [
    { key: "valueCode", label: "Source Code", mode: "text" },
    { key: "codeSystem", label: "Source Code System", mode: "text" },
  ],
  missing: [{ key: "missingReason", label: "Why Not Available", mode: "area" }],
} as const;
export function observationValueLabel(value: ObservationInput) {
  switch (value.valueKind) {
    case "quantity":
      return value.unitText
        ? `${value.valueDecimal} ${value.unitText}`
        : `${value.valueDecimal} · Dimensionless: ${value.dimensionlessBasis}`;
    case "text":
      return value.valueText;
    case "boolean":
      return value.valueBoolean ? "Yes" : "No";
    case "coded":
      return `${value.valueCode} · ${value.codeSystem}`;
    case "missing":
      return `Not Available · ${value.missingReason}`;
  }
}
