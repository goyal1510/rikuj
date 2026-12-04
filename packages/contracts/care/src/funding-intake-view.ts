import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";
const optional = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(2000).optional(),
);
const date = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().refine(isCivilDate, "Enter A Valid Source Date").optional(),
);
/** Supplied funding-intake facts, not entitlement, verification, approval or responsibility decisions. */
export const fundingIntakeSchema = z
  .object({
    name: z.string().trim().min(1, "Enter An Arrangement Name").max(300),
    arrangementTypeText: z
      .string()
      .trim()
      .min(1, "Enter The Arrangement Type As Supplied")
      .max(300),
    fundingPartyId: optional,
    policyReference: optional,
    memberReference: optional,
    employeeReference: optional,
    holderName: optional,
    memberRelationshipText: optional,
    sourceFrom: date,
    sourceThrough: date,
    sourceContext: z
      .string()
      .trim()
      .min(1, "Record Where These Details Came From")
      .max(5000),
    documentId: optional,
  })
  .strict()
  .superRefine((value, context) => {
    if (
      value.sourceFrom &&
      value.sourceThrough &&
      value.sourceThrough < value.sourceFrom
    )
      context.addIssue({
        code: "custom",
        path: ["sourceThrough"],
        message: "Source End Date Cannot Precede Its Start Date",
      });
  });
export type FundingIntakeInput = z.infer<typeof fundingIntakeSchema>;
export type FundingIntakeVersion = {
  version: number;
  data: FundingIntakeInput;
  recordedAt: string;
  recordedBy: string;
};
export type FundingIntakeView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  versions: FundingIntakeVersion[];
};
