import { z } from "zod";
import { isCivilDate } from "@rikuj/values/civil-date";

/** UI projection keys, reusable labels and input validation; not a new wire API or SQL schema. */
export const personFields = {
  name: {
    recorded: { key: "recordedName", label: "Full Name" },
    given: { key: "givenName", label: "Given Name" },
    family: { key: "familyName", label: "Family Name" },
  },
  birth: {
    date: { key: "dateOfBirth", label: "Date Of Birth" },
    age: { key: "reportedAge", label: "Reported Age" },
  },
  contact: {
    phone: { key: "contactPhone", label: "Phone Number" },
    email: { key: "email", label: "Email" },
  },
} as const;
export const patientFields = {
  ...personFields,
  publicId: { key: "publicId", label: "Patient ID" },
  gender: { key: "sourceGenderText", label: "Gender" },
  status: { key: "registrationStatus", label: "Status" },
} as const;
const optionalText = z.preprocess(
  (value) => (typeof value === "string" && !value.trim() ? undefined : value),
  z.string().trim().max(2000).optional(),
);
const civilDate = z.preprocess(
  (value) => (value === "" ? undefined : value),
  z.string().refine(isCivilDate, "Enter A Valid Date").optional(),
);
export const relatedPersonSchema = z.object({
  recordedName: z.string().trim().min(1, "Enter A Name").max(200),
  relationshipText: optionalText,
  purpose: z.string().trim().min(1, "Select A Purpose"),
  contactPhone: optionalText,
});

export const patientRegistrationSchema = z
  .object({
    recordedName: optionalText,
    givenName: optionalText,
    familyName: optionalText,
    identityDescription: optionalText,
    dateOfBirth: civilDate,
    reportedAge: z.number().finite().nonnegative().optional(),
    reportedAgeUnit: z.enum(["years", "months", "days"]).optional(),
    ageAsOfDate: civilDate,
    ageSourceText: optionalText,
    sourceSexText: optionalText,
    sourceGenderText: optionalText,
    preferredLanguageText: optionalText,
    contactPhone: optionalText,
    contactPurpose: optionalText,
    email: z.preprocess(
      (value) => (value === "" ? undefined : value),
      z.email("Enter A Valid Email").optional(),
    ),
    addressText: optionalText,
    relatedPeople: z.array(relatedPersonSchema).default([]),
  })
  .strict()
  .superRefine((value, context) => {
    if (!value.recordedName && !value.identityDescription)
      context.addIssue({
        code: "custom",
        path: ["recordedName"],
        message: "Enter A Name Or An Identity Description",
      });
    if (
      value.reportedAge !== undefined &&
      (!value.reportedAgeUnit || (!value.ageAsOfDate && !value.ageSourceText))
    )
      context.addIssue({
        code: "custom",
        path: ["reportedAge"],
        message: "Add The Age Unit And Reference Date Or Source",
      });
    if (value.contactPhone && !value.contactPurpose)
      context.addIssue({
        code: "custom",
        path: ["contactPurpose"],
        message: "Select The Contact Purpose",
      });
  });
export type PatientRegistration = z.infer<typeof patientRegistrationSchema>;
export const patientViewSchema = patientRegistrationSchema.safeExtend({
  publicId: z.string().min(1),
  organizationId: z.string().min(1),
  facilityIds: z.array(z.string().min(1)).min(1),
  registrationStatus: z.string().min(1),
  revision: z.number().int().positive(),
  createdAt: z.iso.datetime(),
  updatedAt: z.iso.datetime(),
});
export type PatientView = z.infer<typeof patientViewSchema>;
export function registrationFromPatient(
  patient: PatientView,
): PatientRegistration {
  return patientRegistrationSchema.parse(
    Object.fromEntries(
      Object.keys(patientRegistrationSchema.shape).map((key) => [
        key,
        patient[key as keyof PatientView],
      ]),
    ),
  );
}
export type PatientScope = { organizationId: string; facilityId: string };
export function patientDisplayName(
  patient: Pick<PatientView, "recordedName" | "identityDescription">,
) {
  return (
    patient.recordedName ?? patient.identityDescription ?? "Name Not Recorded"
  );
}

/** Operating-scope lookup only; this does not grant record/field access or replace real authorisation. */
export function patientInScope(
  patients: readonly PatientView[],
  patientId: string | undefined,
  scope: PatientScope,
) {
  return patientId
    ? patients.find(
        (patient) =>
          patient.publicId === patientId &&
          patient.organizationId === scope.organizationId &&
          patient.facilityIds.includes(scope.facilityId),
      )
    : undefined;
}
/** Linked records need a matching local patient. Source-only records are included only when explicitly supported by their owner. */
export function patientRecordsInScope<
  T extends PatientScope & { patientId?: string },
>(
  records: readonly T[],
  patients: readonly PatientView[],
  scope: PatientScope,
  allowUnmatched = false,
): T[] {
  return records.filter(
    (record) =>
      record.organizationId === scope.organizationId &&
      record.facilityId === scope.facilityId &&
      (record.patientId
        ? Boolean(patientInScope(patients, record.patientId, scope))
        : allowUnmatched),
  );
}
