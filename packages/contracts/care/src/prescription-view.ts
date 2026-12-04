import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { isDecimalAmount } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
export const prescriptionLineSchema = z
  .object({
    lineId: z.string().optional(),
    medicationText: z
      .string()
      .trim()
      .min(1, "Enter The Prescribed Medicine Or Product")
      .max(300),
    productId: optional,
    strengthText: optional,
    formText: optional,
    doseText: optional,
    routeText: optional,
    frequencyText: optional,
    durationText: optional,
    quantity: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z
        .string()
        .refine(
          (value) => isDecimalAmount(value) && !value.startsWith("-"),
          "Enter A Nonnegative Decimal Quantity",
        )
        .optional(),
    ),
    quantityUnit: optional,
    directionsText: z
      .string()
      .trim()
      .min(1, "Record The Prescriber's Directions")
      .max(10000),
  })
  .strict()
  .superRefine((value, context) => {
    if (value.quantity !== undefined && !value.quantityUnit)
      context.addIssue({
        code: "custom",
        path: ["quantityUnit"],
        message: "Record The Prescribed Quantity Unit",
      });
    if (value.quantity === undefined && value.quantityUnit)
      context.addIssue({
        code: "custom",
        path: ["quantity"],
        message: "Record A Quantity Or Clear Its Unit",
      });
  });
export const prescriptionInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    consultationId: optional,
    authoredOn: z.string().refine(isCivilDate, "Enter A Valid Authoring Date"),
    revisionReason: optional,
    items: z
      .array(prescriptionLineSchema)
      .min(1, "Add At Least One Prescription Item"),
  })
  .strict();
export type PrescriptionInput = z.infer<typeof prescriptionInputSchema>;
export type PrescriptionLineView = Omit<
  z.infer<typeof prescriptionLineSchema>,
  "lineId"
> & { lineId: string };
export type PrescriptionVersionView = {
  version: number;
  data: Omit<PrescriptionInput, "patientId" | "items"> & {
    items: PrescriptionLineView[];
  };
  recordedAt: string;
  recordedBy: string;
  issued?: { at: string; actorId: string };
};
/** Fictional manual instruction lifecycle only. No prescribing advice, dispensing, administration or billing is generated. */
export type PrescriptionView = {
  publicId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  authorId: string;
  versions: PrescriptionVersionView[];
};
export const prescriptionLineFields = [
  { key: "medicationText", label: "Medicine Or Product" },
  { key: "strengthText", label: "Strength As Written" },
  { key: "formText", label: "Form As Written" },
  { key: "doseText", label: "Dose As Written" },
  { key: "routeText", label: "Route As Written" },
  { key: "frequencyText", label: "Frequency As Written" },
  { key: "durationText", label: "Duration As Written" },
  { key: "quantity", label: "Prescribed Quantity" },
  { key: "quantityUnit", label: "Quantity Unit" },
  { key: "directionsText", label: "Prescriber's Directions" },
] as const;
