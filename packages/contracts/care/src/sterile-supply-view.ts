import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import {
  sourceQuantitySchema,
  optionalSourceText,
} from "./source-quantity-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Set Or Pack Context")
  .max(5000);
export const sterileSetFields = [
  { key: "name", label: "Set Name", mode: "text" },
  { key: "sourceSetReference", label: "Source Set Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  {
    key: "contentsContext",
    label: "Contents Scope And Version Context",
    mode: "area",
  },
] as const;
export const sterileContentFields = [
  { key: "itemDescription", label: "Item Description", mode: "text" },
  { key: "quantity", label: "Source Quantity", mode: "text" },
  { key: "unitText", label: "Source Quantity Unit", mode: "text" },
  {
    key: "quantityContext",
    label: "Quantity Basis And Uncertainty",
    mode: "area",
  },
] as const;
export const sterileContentSchema = sourceQuantitySchema
  .extend({ itemDescription: text })
  .strict();
export const sterileSetSchema = sourceEvidenceSchema
  .extend({
    name: text,
    sourceSetReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    contentsContext: text,
    contents: z
      .array(sterileContentSchema)
      .min(1, "Record At Least One Described Content Item"),
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.sourceSetReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourceSetReference"],
        message: "Keep The Source Set Reference And Issuer Together",
      });
  });
export type SterileSetInput = z.input<typeof sterileSetSchema>;
export type SterileSetVersion = z.output<typeof sterileSetSchema> & {
  version: number;
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
};
export type SterileSetView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: SterileSetVersion[];
};
export const sterilePackFields = [
  { key: "sourcePackReference", label: "Source Pack Reference", mode: "text" },
  { key: "referenceIssuer", label: "Pack Reference Issuer", mode: "text" },
  {
    key: "packIdentityContext",
    label: "Physical Pack Identity And Uncertainty",
    mode: "area",
  },
  {
    key: "contentsVerificationContext",
    label: "Reported Contents Check Or Uncertainty",
    mode: "area",
  },
  {
    key: "custodyContext",
    label: "Reported Pack Location And Custodian",
    mode: "text",
  },
] as const;
export const sterilePackSchema = sourceEvidenceSchema
  .extend({
    setId: text,
    setVersion: z.number().int().positive(),
    sourcePackReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    packIdentityContext: text,
    contentsVerificationContext: text,
    custodyContext: text,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.sourcePackReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourcePackReference"],
        message: "Keep The Source Pack Reference And Issuer Together",
      });
  });
export type SterilePackInput = z.input<typeof sterilePackSchema>;
export type SterilePackView = z.output<typeof sterilePackSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    setName: string;
    contentsSnapshot: z.output<typeof sterileContentSchema>[];
  };
