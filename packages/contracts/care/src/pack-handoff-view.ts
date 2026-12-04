import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
import type { CycleEvidenceReference } from "./sterile-processing-view";
import type { PerformedWorkInput } from "./performed-work-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Source Handoff Context")
  .max(5000);
export const packHandoffOptions = [
  { value: "dispatch", label: "Dispatch Report" },
  { value: "receipt", label: "Receipt Report" },
  { value: "use", label: "Use Report" },
  { value: "return", label: "Return Report" },
  { value: "discrepancy", label: "Discrepancy Report" },
  { value: "clarification", label: "Clarification Of Earlier Account" },
] as const;
export const packHandoffFields = [
  {
    key: "routeContext",
    label: "Sending And Receiving Responsibility",
    mode: "area",
  },
  {
    key: "conditionContext",
    label: "Reported Pack Condition Or Uncertainty",
    mode: "area",
  },
  {
    key: "activityContext",
    label: "Reported Action And Association Basis",
    mode: "area",
  },
] as const;
export const packHandoffSchema = sourceEvidenceSchema
  .extend({
    packId: text,
    kind: z.enum([
      "dispatch",
      "receipt",
      "use",
      "return",
      "discrepancy",
      "clarification",
    ]),
    relatedHandoffId: optionalSourceText,
    dispositionId: optionalSourceText,
    workId: optionalSourceText,
    workVersion: z.number().int().positive().optional(),
    routeContext: text,
    conditionContext: text,
    activityContext: text,
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.workId) !== Boolean(value.workVersion))
      context.addIssue({
        code: "custom",
        path: ["workId"],
        message: "Keep The Work Reference And Version Together",
      });
    if (value.workId && value.kind !== "use")
      context.addIssue({
        code: "custom",
        path: ["workId"],
        message: "Only A Use Report Can Reference Actual Clinical Work",
      });
    if (value.kind === "clarification" && !value.relatedHandoffId)
      context.addIssue({
        code: "custom",
        path: ["relatedHandoffId"],
        message: "Select The Earlier Account Being Clarified",
      });
  });
export type PackHandoffInput = z.input<typeof packHandoffSchema>;
export type PackHandoffView = z.output<typeof packHandoffSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    packReference?: string;
    knownCycleEvidence: CycleEvidenceReference[];
    knownDispositionIds: string[];
    workSnapshot?: {
      patientId: string;
      patientName?: string;
      name: string;
      completion: PerformedWorkInput["completion"];
      actualScopeText: string;
    };
  };
/** Source gaps only. Dispatch is not receipt; matching counts or source release are not permission or proof of use. */
export function packHandoffReview(
  row: PackHandoffView,
  current: {
    cycleEvidence: CycleEvidenceReference[];
    dispositionIds: string[];
  },
) {
  const flags: string[] = [];
  if (row.kind === "receipt" && !row.relatedHandoffId)
    flags.push("Earlier Handoff Not Linked");
  if (row.kind === "use" && !row.workId) flags.push("Clinical Work Not Linked");
  if (row.kind === "use" && row.workSnapshot?.completion === "not_performed")
    flags.push("Use And Clinical Work Accounts Need Review");
  if (row.kind === "use" && !row.dispositionId)
    flags.push("Disposition Basis Not Linked");
  const known = new Set(
    row.knownCycleEvidence.map((ref) => ref.cycleId + "@" + ref.version),
  );
  if (
    current.cycleEvidence.some(
      (ref) => !known.has(ref.cycleId + "@" + ref.version),
    )
  )
    flags.push("Later Processing Evidence Recorded");
  if (
    current.dispositionIds.some((id) => !row.knownDispositionIds.includes(id))
  )
    flags.push("Later Disposition Statement Recorded");
  return flags;
}
