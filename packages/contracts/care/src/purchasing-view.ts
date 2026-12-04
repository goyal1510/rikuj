import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { isDecimalAmount, compareDecimalAmounts } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const quantity = z
  .string()
  .refine(
    (value) => isDecimalAmount(value) && compareDecimalAmounts(value, "0") > 0,
    "Enter A Positive Exact Quantity",
  );
export const purchaseRequestItemSchema = z
  .object({
    productId: optional,
    description: z.string().trim().min(1, "Record The Requested Item").max(300),
    quantity,
    unitText: z.string().trim().min(1, "Record The Requested Unit").max(100),
    specification: optional,
  })
  .strict();
export const purchaseRequestSchema = z
  .object({
    requestingFunction: z
      .string()
      .trim()
      .min(1, "Record The Requesting Function")
      .max(300),
    destinationText: z
      .string()
      .trim()
      .min(1, "Record Where The Items Are Needed")
      .max(300),
    reason: z
      .string()
      .trim()
      .min(1, "Record Why The Items Are Needed")
      .max(5000),
    neededOn: z.preprocess(
      (v) => (v === "" ? undefined : v),
      z.string().refine(isCivilDate, "Enter A Valid Needed Date").optional(),
    ),
    referenceText: optional,
    items: z
      .array(purchaseRequestItemSchema)
      .min(1, "Add At Least One Requested Item"),
  })
  .strict();
export type PurchaseRequestInput = z.infer<typeof purchaseRequestSchema>;
export type PurchaseRequestView = Omit<PurchaseRequestInput, "items"> & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  items: (PurchaseRequestInput["items"][number] & { publicId: string })[];
};
export const purchaseRequestFields = [
  { key: "requestingFunction", label: "Requesting Function", mode: "text" },
  { key: "destinationText", label: "Required Location", mode: "text" },
  { key: "reason", label: "Reason For Request", mode: "area" },
  { key: "neededOn", label: "Needed On If Stated", mode: "date" },
  { key: "referenceText", label: "Request Reference", mode: "text" },
] as const;
export const purchaseRequestItemFields = [
  { key: "description", label: "Requested Item", mode: "text" },
  { key: "quantity", label: "Requested Quantity", mode: "text" },
  { key: "unitText", label: "Requested Unit", mode: "text" },
  { key: "specification", label: "Specification As Stated", mode: "area" },
] as const;

export const purchaseOrderItemSchema = purchaseRequestItemSchema
  .extend({
    lineId: optional,
    requestLinks: z
      .array(
        z
          .object({ requestId: z.string().min(1), itemId: z.string().min(1) })
          .strict(),
      )
      .default([]),
    associationBasis: optional,
    unitPrice: z.preprocess(
      (v) => (v === "" ? undefined : v),
      z
        .string()
        .refine(
          (value) =>
            isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
          "Enter An Exact Nonnegative Price",
        )
        .optional(),
    ),
    unitPriceCurrency: optional,
    unitPriceBasis: optional,
  })
  .superRefine((item, ctx) => {
    if (item.requestLinks.length && !item.associationBasis)
      ctx.addIssue({
        code: "custom",
        path: ["associationBasis"],
        message: "Record How This Line Relates To The Requested Items",
      });
    if (
      item.unitPrice !== undefined &&
      (!item.unitPriceCurrency || !item.unitPriceBasis)
    )
      ctx.addIssue({
        code: "custom",
        path: ["unitPriceCurrency"],
        message: "Record The Price Currency And Actual Price Basis",
      });
    if (
      item.unitPrice === undefined &&
      (item.unitPriceCurrency || item.unitPriceBasis)
    )
      ctx.addIssue({
        code: "custom",
        path: ["unitPrice"],
        message: "Record The Price Or Leave Its Currency And Basis Empty",
      });
  });
export const purchaseOrderSchema = z
  .object({
    supplierName: z.string().trim().min(1, "Record The Supplier").max(300),
    deliveryLocation: z
      .string()
      .trim()
      .min(1, "Record The Delivery Location")
      .max(500),
    referenceText: optional,
    termsText: optional,
    changeReason: optional,
    items: z
      .array(purchaseOrderItemSchema)
      .min(1, "Add At Least One Order Line"),
  })
  .strict();
export type PurchaseOrderInput = z.infer<typeof purchaseOrderSchema>;
export type PurchaseOrderVersion = Omit<PurchaseOrderInput, "items"> & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  items: (PurchaseOrderInput["items"][number] & { lineId: string })[];
  sourceIssue?: import("./source-evidence-view").RecordedSourceEvidence;
};
export type PurchaseOrderView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: PurchaseOrderVersion[];
};
export const purchaseOrderFields = [
  { key: "supplierName", label: "Supplier", mode: "text" },
  { key: "deliveryLocation", label: "Delivery Location", mode: "text" },
  { key: "referenceText", label: "Order Reference", mode: "text" },
  { key: "termsText", label: "Terms As Stated", mode: "area" },
] as const;
export const purchaseOrderItemFields = [
  { key: "description", label: "Ordered Item", mode: "text" },
  { key: "quantity", label: "Ordered Quantity", mode: "text" },
  { key: "unitText", label: "Ordered Unit", mode: "text" },
  { key: "specification", label: "Specification As Stated", mode: "area" },
  { key: "unitPrice", label: "Unit Price If Stated", mode: "text" },
  { key: "unitPriceCurrency", label: "Price Currency", mode: "text" },
  { key: "unitPriceBasis", label: "Actual Price Basis", mode: "text" },
  { key: "associationBasis", label: "Request Association Basis", mode: "area" },
] as const;

const nonnegativeQuantity = z
  .string()
  .refine(
    (value) => isDecimalAmount(value) && compareDecimalAmounts(value, "0") >= 0,
    "Enter An Exact Nonnegative Quantity",
  );
export const goodsReceiptSchema = z
  .object({
    orderId: z.string().min(1),
    orderVersion: z.number().int().positive(),
    lineId: z.string().min(1),
    deliveredDescription: z
      .string()
      .trim()
      .min(1, "Record The Delivered Item")
      .max(500),
    deliveredQuantity: quantity,
    deliveredUnit: z
      .string()
      .trim()
      .min(1, "Record The Delivered Unit")
      .max(100),
    associationBasis: z
      .string()
      .trim()
      .min(1, "Record How This Delivery Relates To The Order Line")
      .max(5000),
    deliveryReference: optional,
    batchContext: optional,
    custodyContext: z
      .string()
      .trim()
      .min(1, "Record The Receiving Location And Custody Context")
      .max(5000),
    sourceName: z
      .string()
      .trim()
      .min(1, "Record The Receiving Source")
      .max(300),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Delivery Timing")
      .max(5000),
    evidence: z
      .string()
      .trim()
      .min(1, "Record The Delivery Evidence")
      .max(10000),
  })
  .strict();
export const goodsAcceptanceSchema = z
  .object({
    acceptedQuantity: z.preprocess(
      (v) => (v === "" ? undefined : v),
      nonnegativeQuantity.optional(),
    ),
    rejectedQuantity: z.preprocess(
      (v) => (v === "" ? undefined : v),
      nonnegativeQuantity.optional(),
    ),
    heldQuantity: z.preprocess(
      (v) => (v === "" ? undefined : v),
      nonnegativeQuantity.optional(),
    ),
    unitText: z
      .string()
      .trim()
      .min(1, "Record The Decision Quantity Unit")
      .max(100),
    sourceName: z.string().trim().min(1, "Record The Decision Source").max(300),
    sourceTimingText: z
      .string()
      .trim()
      .min(1, "Record The Source Decision Timing")
      .max(5000),
    evidence: z
      .string()
      .trim()
      .min(1, "Record The Source Acceptance Or Condition Evidence")
      .max(10000),
  })
  .strict()
  .refine(
    (value) =>
      value.acceptedQuantity !== undefined ||
      value.rejectedQuantity !== undefined ||
      value.heldQuantity !== undefined,
    {
      path: ["acceptedQuantity"],
      message: "Record At Least One Source Decision Quantity",
    },
  );
export type GoodsReceiptInput = z.infer<typeof goodsReceiptSchema>;
export type GoodsAcceptanceInput = z.infer<typeof goodsAcceptanceSchema>;
export type GoodsReceiptView = GoodsReceiptInput & {
  publicId: string;
  organizationId: string;
  facilityId: string;
  recordedAt: string;
  recordedBy: string;
  acceptance?: GoodsAcceptanceInput & {
    recordedAt: string;
    recordedBy: string;
  };
};
export const goodsReceiptFields = [
  {
    key: "deliveredDescription",
    label: "Delivered Item As Described",
    mode: "text",
  },
  { key: "deliveredQuantity", label: "Delivered Quantity", mode: "text" },
  { key: "deliveredUnit", label: "Delivered Unit", mode: "text" },
  { key: "associationBasis", label: "Order Association Basis", mode: "area" },
  { key: "deliveryReference", label: "Delivery Reference", mode: "text" },
  {
    key: "batchContext",
    label: "Batch Or Lot Context If Supplied",
    mode: "text",
  },
  {
    key: "custodyContext",
    label: "Receiving Location And Custody",
    mode: "area",
  },
  { key: "sourceName", label: "Receiving Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Delivery Timing", mode: "text" },
  { key: "evidence", label: "Delivery Evidence", mode: "area" },
] as const;
export const goodsAcceptanceFields = [
  {
    key: "acceptedQuantity",
    label: "Source Accepted Quantity If Known",
    mode: "text",
  },
  {
    key: "rejectedQuantity",
    label: "Source Rejected Quantity If Known",
    mode: "text",
  },
  { key: "heldQuantity", label: "Source Held Quantity If Known", mode: "text" },
  { key: "unitText", label: "Decision Quantity Unit", mode: "text" },
  { key: "sourceName", label: "Decision Source", mode: "text" },
  { key: "sourceTimingText", label: "Source Decision Timing", mode: "text" },
  {
    key: "evidence",
    label: "Source Acceptance Or Condition Evidence",
    mode: "area",
  },
] as const;
