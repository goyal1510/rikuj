import { z } from "zod";
const optional = z.preprocess(
  (v) => (typeof v === "string" && !v.trim() ? undefined : v),
  z.string().trim().max(5000).optional(),
);
export const diagnosticSubjectSchema = z.discriminatedUnion("basis", [
  z
    .object({
      basis: z.literal("local_patient"),
      patientId: z.string().min(1, "Select A Patient"),
    })
    .strict(),
  z
    .object({
      basis: z.literal("source_only"),
      sourceName: z
        .string()
        .trim()
        .min(1, "Record The Source-Described Person")
        .max(300),
      sourceIssuer: z
        .string()
        .trim()
        .min(1, "Record The Source Issuer")
        .max(300),
      sourcePatientReference: optional,
    })
    .strict(),
]);
export type DiagnosticSubject = z.infer<typeof diagnosticSubjectSchema>;
export function diagnosticSubjectLabel(
  subject: DiagnosticSubject,
  localName?: string,
) {
  return subject.basis === "source_only"
    ? subject.sourceName
    : (localName ?? subject.patientId);
}
