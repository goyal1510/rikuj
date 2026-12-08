"use client";
import { z } from "zod";
import { appendVersion } from "@rikuj/values/version-history";
import {
  observationSchema,
  type ObservationInput,
  type ObservationVersion,
} from "@rikuj/care-contracts/clinical-observation-view";
import {
  assessmentSchema,
  snapshotAssessmentObservations,
  type AssessmentInput,
  type AssessmentVersion,
} from "@rikuj/care-contracts/clinical-assessment-view";
import type {
  HospitalCaseView,
  StayClinicalSourceVersion,
} from "@rikuj/care-contracts/hospital-view";
import type { LocalActionContext } from "../local/action-context";
import {
  assertLocalHospitalDuty,
  hasLocalHospitalDuty,
} from "./hospital-context";
import { getLocalHospitalCase, hospitalStore } from "./local-repository";
export { canRecordStayCareNote as canRecordStayClinicalSource } from "./care-note-repository";
type SourceRecord<V> = { publicId: string; versions: V[] };
type Change = { recordId: string; reason: string };
/** Capture of attributed source facts only; never a clinical sign-off, assignment or medicine event. */
function recordSource<V extends StayClinicalSourceVersion>(
  stayId: string,
  input: unknown,
  expected: number,
  context: LocalActionContext,
  key: string,
  change: Change | undefined,
  options: {
    kind: "observation" | "assessment";
    rows: (record: HospitalCaseView) => SourceRecord<V>[];
    replace: (
      record: HospitalCaseView,
      rows: SourceRecord<V>[],
    ) => HospitalCaseView;
    value: (
      record: HospitalCaseView,
    ) => Omit<V, "version" | "recordedAt" | "recordedBy" | "correctionReason">;
  },
) {
  assertLocalHospitalDuty(
    context,
    hasLocalHospitalDuty(context, "hospital_nursing")
      ? "hospital_nursing"
      : "hospital_clinical",
  );
  z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).parse(expected);
  if (!key) throw new Error("A Save Reference Is Required");
  if (change)
    z.object({
      recordId: z.string().min(1),
      reason: z.string().trim().min(1, "Record A Change Reason").max(5000),
    })
      .strict()
      .parse(change);
  const { state, record } = getLocalHospitalCase(stayId, context);
  if (!record.admission) throw new Error("Admission Has Not Been Recorded");
  const signature = JSON.stringify({
    op: options.kind,
    stayId,
    input,
    expected,
    context,
    change,
  });
  const receipt = record.clinicalReceipts?.[key];
  if (receipt) {
    if (receipt.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const matches = options
      .rows(record)
      .filter((row) => row.publicId === receipt.recordId);
    const saved = matches.length === 1 ? matches[0] : undefined;
    if (!saved) throw new Error("Recorded Source Is Unavailable");
    return saved;
  }
  const rows = options.rows(record),
    matches = change
      ? rows.filter((row) => row.publicId === change.recordId)
      : [],
    original = matches.length === 1 ? matches[0] : undefined;
  if (change && !original)
    throw new Error("Original Source Is Not In This Stay");
  if (original && original.versions[0]?.recordedBy !== context.actorId)
    throw new Error("Only Your Own Recorded Source Can Be Updated Here");
  if ((original?.versions.at(-1)?.version ?? 0) !== expected)
    throw new Error("Source Changed; Reopen The Current Version");
  // Fictional local references only; production identifier allocation remains the existing DB/API contract.
  const prefix = options.kind === "observation" ? "HOBS" : "HASM";
  const next = original
    ? 0
    : state.cases
        .filter((row) => row.organizationId === context.organizationId)
        .flatMap(options.rows)
        .reduce((max, row) => {
          const suffix = Number(row.publicId.split("-").at(-1));
          return Number.isSafeInteger(suffix) ? Math.max(max, suffix) : max;
        }, 0) + 1;
  if (!Number.isSafeInteger(next))
    throw new Error("Local Source Reference Range Exceeded");
  const publicId =
    original?.publicId ??
    `${context.organizationId === "savera" ? "SVR" : "RVB"}-${prefix}-${String(next).padStart(8, "0")}`;
  const value = {
    ...options.value(record),
    recordedAt: new Date().toISOString(),
    recordedBy: context.actorId,
    ...(change ? { correctionReason: change.reason.trim() } : {}),
  } as Omit<V, "version">;
  const saved = {
    publicId,
    versions: appendVersion<V>(original?.versions ?? [], expected, value),
  };
  const updated = options.replace(
    record,
    original
      ? rows.map((row) => (row.publicId === publicId ? saved : row))
      : [...rows, saved],
  );
  hospitalStore.write({
    ...state,
    cases: state.cases.map((row) =>
      row === record
        ? {
            ...updated,
            clinicalReceipts: {
              ...record.clinicalReceipts,
              [key]: { signature, recordId: publicId },
            },
          }
        : row,
    ),
  });
  return saved;
}
export const stayClinicalRepository = {
  observation(
    stayId: string,
    input: ObservationInput,
    expected: number,
    context: LocalActionContext,
    key: string,
    correction?: { observationId: string; reason: string },
  ) {
    const data = observationSchema.parse(input);
    return recordSource<ObservationVersion>(
      stayId,
      data,
      expected,
      context,
      key,
      correction
        ? { recordId: correction.observationId, reason: correction.reason }
        : undefined,
      {
        kind: "observation",
        rows: (record) => record.observations ?? [],
        replace: (record, observations) => ({ ...record, observations }),
        value: () => data,
      },
    );
  },
  assessment(
    stayId: string,
    input: AssessmentInput,
    expected: number,
    context: LocalActionContext,
    key: string,
    correction?: { assessmentId: string; reason: string },
  ) {
    const data = assessmentSchema.parse(input);
    const { observationRefs, ...fields } = data;
    return recordSource<AssessmentVersion>(
      stayId,
      data,
      expected,
      context,
      key,
      correction
        ? { recordId: correction.assessmentId, reason: correction.reason }
        : undefined,
      {
        kind: "assessment",
        rows: (record) => record.assessments ?? [],
        replace: (record, assessments) => ({ ...record, assessments }),
        value: (record) => ({
          ...fields,
          observations: snapshotAssessmentObservations(
            record.observations ?? [],
            observationRefs,
          ),
        }),
      },
    );
  },
};
