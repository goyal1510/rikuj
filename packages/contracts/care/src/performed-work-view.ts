import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
import { isDecimalAmount } from "@rikuj/values/decimal";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(5000).optional(),
);
const date = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
);
export const workPlanLinkSchema = z
  .object({
    planId: z.string().min(1, "Select A Plan"),
    planVersion: z.number().int().positive(),
    itemVersionId: z.string().min(1, "Select The Exact Planned Item"),
    purpose: z.enum(["instruction_used", "retrospective_reference"]),
    fulfilledScopeText: z
      .string()
      .trim()
      .min(1, "Describe The Associated Work Scope")
      .max(5000),
    associationBasis: z
      .string()
      .trim()
      .min(1, "Record The Basis For This Association")
      .max(5000),
  })
  .strict();
export const performedWorkInputSchema = z
  .object({
    patientId: z.string().min(1, "Select A Patient"),
    consultationId: optional,
    name: z.string().trim().min(1, "Enter The Work Description").max(300),
    completion: z.enum([
      "complete",
      "partial",
      "not_performed",
      "reported_unknown",
    ]),
    performerBasis: z.enum([
      "known_person",
      "source_label",
      "unknown",
      "not_recorded",
    ]),
    actualScopeText: z
      .string()
      .trim()
      .min(1, "Describe What Was Actually Done Or Not Done")
      .max(10000),
    performerId: optional,
    performerLabel: optional,
    performerUnknownReason: optional,
    occurredFrom: date,
    occurredThrough: date,
    timingSourceText: optional,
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
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record The Source Of This Work Account")
      .max(5000),
    documentIds: z.array(z.string()).default([]),
    planLinks: z.array(workPlanLinkSchema).default([]),
    correctionReason: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (
      !value.occurredFrom &&
      !value.occurredThrough &&
      !value.timingSourceText
    )
      context.addIssue({
        code: "custom",
        path: ["timingSourceText"],
        message: "Record A Known Source Date Or Explain The Source Timing",
      });
    if (
      value.occurredFrom &&
      value.occurredThrough &&
      value.occurredThrough < value.occurredFrom
    )
      context.addIssue({
        code: "custom",
        path: ["occurredThrough"],
        message: "Source End Date Cannot Precede Its Start Date",
      });
    if (value.performerBasis === "known_person" && !value.performerId)
      context.addIssue({
        code: "custom",
        path: ["performerId"],
        message: "Select The Actual Performer",
      });
    if (value.performerBasis === "source_label" && !value.performerLabel)
      context.addIssue({
        code: "custom",
        path: ["performerLabel"],
        message: "Enter The Source-Described Performer",
      });
    if (value.performerBasis === "unknown" && !value.performerUnknownReason)
      context.addIssue({
        code: "custom",
        path: ["performerUnknownReason"],
        message: "Explain What Is Unknown About The Performer",
      });
    if (
      (value.performerId && value.performerBasis !== "known_person") ||
      (value.performerLabel && value.performerBasis !== "source_label") ||
      (value.performerUnknownReason && value.performerBasis !== "unknown")
    )
      context.addIssue({
        code: "custom",
        path: ["performerLabel"],
        message: "Performer Details Must Match Their Selected Source Basis",
      });
    const performers = [
      value.performerId,
      value.performerLabel,
      value.performerUnknownReason,
    ].filter(Boolean);
    if (performers.length > 1)
      context.addIssue({
        code: "custom",
        path: ["performerLabel"],
        message: "Use One Performer Identification Or Unknown Explanation",
      });
    if (
      (value.completion === "complete" || value.completion === "partial") &&
      !performers.length
    )
      context.addIssue({
        code: "custom",
        path: ["performerLabel"],
        message: "Identify The Actual Performer Or Explain What Is Unknown",
      });
    if (value.quantity !== undefined && !value.quantityUnit)
      context.addIssue({
        code: "custom",
        path: ["quantityUnit"],
        message: "Record The Supplied Quantity Unit",
      });
    if (value.quantity === undefined && value.quantityUnit)
      context.addIssue({
        code: "custom",
        path: ["quantity"],
        message: "Record A Quantity Or Clear Its Unit",
      });
  });
export type PerformedWorkInput = z.infer<typeof performedWorkInputSchema>;
export type WorkPlanLink = z.infer<typeof workPlanLinkSchema>;
export type PerformedWorkVersion = {
  version: number;
  data: PerformedWorkInput;
  recordedAt: string;
  recordedBy: string;
};
/** Versioned local source account, separate from proposed work and financial postings. */
export type PerformedWorkView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  authorId: string;
  versions: PerformedWorkVersion[];
};
export const workCompletionLabels = {
  complete: "Complete",
  partial: "Partial",
  not_performed: "Not Performed",
  reported_unknown: "Reported / Unknown",
} as const;
