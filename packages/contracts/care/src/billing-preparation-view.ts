import { z } from "zod";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
import { isCivilDate } from "@rikuj/values/civil-date";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const amount = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z
    .string()
    .refine(
      (value) =>
        isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
      "Enter An Exact Nonnegative Amount",
    )
    .optional(),
);
const priceFields = {
  description: z.string().trim().min(1, "Record The Item Description").max(500),
  quantity: amount,
  quantityUnit: optional,
  unitPrice: amount,
  priceBasis: optional,
  lineAmount: amount,
  amountBasis: optional,
};
function validatePrice(
  value: {
    quantity?: string;
    quantityUnit?: string;
    unitPrice?: string;
    priceBasis?: string;
    lineAmount?: string;
    amountBasis?: string;
  },
  ctx: z.RefinementCtx,
) {
  if ((value.quantity !== undefined) !== !!value.quantityUnit)
    ctx.addIssue({
      code: "custom",
      path: ["quantityUnit"],
      message: "Record Both Quantity And Its Unit, Or Leave Both Empty",
    });
  if ((value.unitPrice !== undefined) !== !!value.priceBasis)
    ctx.addIssue({
      code: "custom",
      path: ["priceBasis"],
      message:
        "Record Both Unit Price And Its Actual Price Basis, Or Leave Both Empty",
    });
  if (value.lineAmount !== undefined && !value.amountBasis)
    ctx.addIssue({
      code: "custom",
      path: ["amountBasis"],
      message: "Record The Basis For The Stated Line Amount",
    });
}
export const estimatePlanLinkSchema = z
  .object({
    planId: z.string().min(1),
    planVersion: z.number().int().positive(),
    itemVersionId: z.string().min(1),
    associationBasis: z
      .string()
      .trim()
      .min(1, "Record The Planned Item Association Basis")
      .max(5000),
  })
  .strict();
export const estimateLineSchema = z
  .object({
    ...priceFields,
    lineId: optional,
    planLinks: z.array(estimatePlanLinkSchema).default([]),
  })
  .strict()
  .superRefine(validatePrice);
export const estimateInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    title: z.string().trim().min(1, "Record An Estimate Title").max(300),
    currency: z.string().trim().min(1, "Record The Currency").max(20),
    validThrough: z.preprocess(
      (v) => (v === "" ? undefined : v),
      z.string().refine(isCivilDate, "Enter A Valid Estimate Date").optional(),
    ),
    pricingContext: z
      .string()
      .trim()
      .min(1, "Record The Estimate Scope And Pricing Assumptions")
      .max(10000),
    statedTotal: amount,
    totalBasis: optional,
    changeReason: optional,
    items: z.array(estimateLineSchema).min(1, "Add At Least One Estimate Item"),
  })
  .strict()
  .superRefine((value, ctx) => {
    if (value.statedTotal !== undefined && !value.totalBasis)
      ctx.addIssue({
        code: "custom",
        path: ["totalBasis"],
        message: "Record The Basis For The Stated Estimate Total",
      });
  });
export type EstimateInput = z.infer<typeof estimateInputSchema>;
export type EstimateVersion = {
  version: number;
  data: Omit<EstimateInput, "items"> & {
    items: (EstimateInput["items"][number] & { lineId: string })[];
  };
  recordedAt: string;
  recordedBy: string;
};
export type EstimateView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  versions: EstimateVersion[];
};
export const chargeInputSchema = z
  .object({
    ...priceFields,
    patientId: z.string().min(1, "Select A Patient"),
    workId: z.string().min(1, "Select The Recorded Work"),
    workVersion: z.number().int().positive(),
    currency: z.string().trim().min(1, "Record The Currency").max(20),
    workAssociationBasis: z
      .string()
      .trim()
      .min(1, "Record The Work And Charge Association Basis")
      .max(5000),
    pricingContext: z
      .string()
      .trim()
      .min(1, "Record The Charge Pricing Basis Or Open Pricing Question")
      .max(10000),
    changeReason: optional,
  })
  .strict()
  .superRefine(validatePrice);
export type ChargeInput = z.infer<typeof chargeInputSchema>;
export type ChargeVersion = {
  version: number;
  data: ChargeInput;
  recordedAt: string;
  recordedBy: string;
};
export type ChargeView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  versions: ChargeVersion[];
};
export const billingPriceFields = [
  { key: "description", label: "Description", mode: "text" },
  { key: "quantity", label: "Quantity If Established", mode: "text" },
  { key: "quantityUnit", label: "Quantity Unit", mode: "text" },
  { key: "unitPrice", label: "Unit Price If Established", mode: "text" },
  { key: "priceBasis", label: "Actual Price Basis", mode: "text" },
  { key: "lineAmount", label: "Stated Line Amount", mode: "text" },
  { key: "amountBasis", label: "Line Amount Basis", mode: "area" },
] as const;
export const estimateFields = [
  { key: "title", label: "Estimate Title", mode: "text" },
  { key: "currency", label: "Currency", mode: "text" },
  { key: "validThrough", label: "Valid Through If Stated", mode: "date" },
  {
    key: "pricingContext",
    label: "Scope And Pricing Assumptions",
    mode: "area",
  },
  { key: "statedTotal", label: "Stated Estimate Total", mode: "text" },
  { key: "totalBasis", label: "Estimate Total Basis", mode: "area" },
] as const;
export const chargeFields = [
  ...billingPriceFields,
  { key: "currency", label: "Currency", mode: "text" },
  {
    key: "workAssociationBasis",
    label: "Work And Charge Association Basis",
    mode: "area",
  },
  {
    key: "pricingContext",
    label: "Pricing Basis Or Open Question",
    mode: "area",
  },
] as const;

export const billDraftSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    title: z.string().trim().min(1, "Record A Bill Draft Title").max(300),
    currency: z.string().trim().min(1, "Record The Draft Currency").max(20),
    scopeContext: z
      .string()
      .trim()
      .min(1, "Record The Scope Of This Bill Draft")
      .max(10000),
    chargeLinks: z
      .array(
        z
          .object({
            chargeId: z.string().min(1),
            chargeVersion: z.number().int().positive(),
          })
          .strict(),
      )
      .min(1, "Select At Least One Charge Version"),
    changeReason: optional,
  })
  .strict();
export type BillDraftInput = z.infer<typeof billDraftSchema>;
export type BillDraftLine = {
  chargeId: string;
  chargeVersion: number;
  description: string;
  lineAmount?: string;
  currency: string;
  workId: string;
  workVersion: number;
  amountBasis?: string;
  workAssociationBasis: string;
};
export type BillDraftVersion = {
  version: number;
  data: BillDraftInput;
  lines: BillDraftLine[];
  recordedAt: string;
  recordedBy: string;
  frozen?: { recordedAt: string; recordedBy: string };
};
export type BillDraftView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  versions: BillDraftVersion[];
};
export const billDraftFields = [
  { key: "title", label: "Bill Draft Title", mode: "text" },
  { key: "currency", label: "Draft Currency", mode: "text" },
  { key: "scopeContext", label: "Bill Scope And Basis", mode: "area" },
] as const;
