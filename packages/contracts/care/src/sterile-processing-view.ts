import { z } from "zod";
import {
  sourceEvidenceSchema,
  type RecordedSourceEvidence,
} from "./source-evidence-view";
import { optionalSourceText } from "./source-quantity-view";
import type { SterilePackView } from "./sterile-supply-view";
const text = z
  .string()
  .trim()
  .min(1, "Describe The Processing Or Disposition Context")
  .max(5000);
export const sterileCycleFields = [
  {
    key: "processingOrganisation",
    label: "Processing Organisation",
    mode: "text",
  },
  {
    key: "sourceCycleReference",
    label: "Source Cycle Reference",
    mode: "text",
  },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  {
    key: "machineContext",
    label: "Reported Machine Or Processing Location",
    mode: "text",
  },
  {
    key: "processingContext",
    label: "Processing Scope And Uncertainty",
    mode: "area",
  },
] as const;
export const sterileCycleResultOptions = [
  { value: "unknown", label: "Result Not Established" },
  { value: "reported_completed", label: "Source Reports Completed" },
  { value: "reported_failed", label: "Source Reports Failed" },
  { value: "reported_interrupted", label: "Source Reports Interrupted" },
] as const;
export const sterileCycleSchema = sourceEvidenceSchema
  .extend({
    packIds: z
      .array(text)
      .min(1, "Select At Least One Physical Pack")
      .refine(
        (ids) => new Set(ids).size === ids.length,
        "Do Not Repeat Pack References",
      ),
    processingOrganisation: text,
    sourceCycleReference: optionalSourceText,
    referenceIssuer: optionalSourceText,
    machineContext: optionalSourceText,
    processingContext: text,
    sourceResult: z.enum([
      "unknown",
      "reported_completed",
      "reported_failed",
      "reported_interrupted",
    ]),
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.sourceCycleReference) !== Boolean(value.referenceIssuer))
      context.addIssue({
        code: "custom",
        path: ["sourceCycleReference"],
        message: "Keep The Cycle Reference And Issuer Together",
      });
  });
export type SterileCycleInput = z.input<typeof sterileCycleSchema>;
export type SterileCyclePackSnapshot = Pick<
  SterilePackView,
  | "publicId"
  | "setId"
  | "setVersion"
  | "setName"
  | "sourcePackReference"
  | "contentsSnapshot"
>;
export type SterileCycleVersion = z.output<typeof sterileCycleSchema> & {
  version: number;
  packSnapshots: SterileCyclePackSnapshot[];
  recordedAt: string;
  recordedBy: string;
  changeReason?: string;
};
export type SterileCycleView = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  versions: SterileCycleVersion[];
};
export const packDispositionFields = [
  {
    key: "sourceCycleContext",
    label: "Source Cycle Or Unlinked Processing Context",
    mode: "area",
  },
  {
    key: "decisionContext",
    label: "Reported Decision Maker And Basis",
    mode: "area",
  },
] as const;
export const packDispositionOptions = [
  { value: "unknown", label: "Disposition Not Established" },
  { value: "released", label: "Source Reports Released" },
  { value: "held", label: "Source Reports Held" },
  { value: "recalled", label: "Source Reports Recalled" },
] as const;
export const packDispositionSchema = sourceEvidenceSchema
  .extend({
    packId: text,
    cycleId: optionalSourceText,
    cycleVersion: z.number().int().positive().optional(),
    sourceCycleContext: text,
    decisionContext: text,
    disposition: z.enum(["unknown", "released", "held", "recalled"]),
  })
  .strict()
  .superRefine((value, context) => {
    if (Boolean(value.cycleId) !== Boolean(value.cycleVersion))
      context.addIssue({
        code: "custom",
        path: ["cycleId"],
        message: "Keep The Cycle Reference And Version Together",
      });
  });
export type PackDispositionInput = z.input<typeof packDispositionSchema>;
export type CycleEvidenceReference = { cycleId: string; version: number };
export type PackDispositionView = z.output<typeof packDispositionSchema> &
  RecordedSourceEvidence & {
    publicId: string;
    organizationId: string;
    facilityId: string;
    packReference?: string;
    knownCycleEvidence: CycleEvidenceReference[];
    cycleResultAtCapture?: SterileCycleVersion["sourceResult"];
  };
export function packCycleEvidence(packId: string, cycles: SterileCycleView[]) {
  return cycles.flatMap((cycle) =>
    cycle.versions
      .filter((version) => version.packIds.includes(packId))
      .map((version) => ({
        cycleId: cycle.publicId,
        version: version.version,
      })),
  );
}
export function packDispositionReview(
  row: PackDispositionView,
  cycles: SterileCycleView[],
) {
  const flags: string[] = [];
  const cycle = row.cycleId
      ? cycles.find((cycle) => cycle.publicId === row.cycleId)
      : undefined,
    version = cycle?.versions.find(
      (version) => version.version === row.cycleVersion,
    );
  if (!row.cycleId) flags.push("Processing Evidence Not Linked");
  else if (!version || !version.packIds.includes(row.packId))
    flags.push("Linked Pack Processing Evidence Unavailable");
  if (
    row.disposition === "released" &&
    version &&
    version.sourceResult !== "reported_completed"
  )
    flags.push("Release And Cycle Statements Need Review");
  if (cycle && cycle.versions.at(-1)?.version !== row.cycleVersion)
    flags.push("Newer Cycle Version Available");
  const known = new Set(
    row.knownCycleEvidence.map((ref) => ref.cycleId + "@" + ref.version),
  );
  if (
    packCycleEvidence(row.packId, cycles).some(
      (ref) => !known.has(ref.cycleId + "@" + ref.version),
    )
  )
    flags.push("Newer Recorded Processing Evidence");
  return flags;
}
