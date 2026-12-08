"use client";
import {
  observationSchema,
  type ObservationInput,
  type ObservationVersion,
} from "@rikuj/care-contracts/clinical-observation-view";
import { z } from "zod";
import { appendVersion } from "@rikuj/values/version-history";
import {
  assessmentSchema,
  snapshotAssessmentObservations,
  type AssessmentInput,
  type AssessmentVersion,
} from "@rikuj/care-contracts/clinical-assessment-view";
import type {
  ConsultationView,
  NoteVersionView,
} from "@rikuj/care-contracts/clinical-view";
import { createBrowserStore } from "../local/browser-store";
import { schedulingStore } from "../scheduling/local-repository";
import {
  patientRepository,
  type PatientActionContext,
} from "../patients/local-repository";
import { profiles } from "../../config/workspace";
type State = {
  version: 1;
  consultations: ConsultationView[];
  next: number;
  receipts: Record<
    string,
    { signature: string; recordId: string; versionId?: string }
  >;
};
const initial: State = { version: 1, consultations: [], next: 1, receipts: {} };
export const clinicalStore = createBrowserStore<State>(
  "rikuj.local.clinical.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.consultations) &&
      state.receipts
      ? state
      : initial;
  },
);
function assertClinician(context: PatientActionContext, patientId: string) {
  const doctor = profiles.find((profile) => profile.id === context.actorId);
  if (
    doctor?.id !== "doctor" ||
    !(doctor.facilities as readonly string[]).includes(context.facilityId)
  )
    throw new Error("Clinical Action Requires The Assigned Doctor");
  if (!patientRepository.get(context, patientId))
    throw new Error("Patient Not Found In This Workspace");
}
const scoped = (row: ConsultationView, context: PatientActionContext) =>
  row.organizationId === context.organizationId &&
  row.facilityId === context.facilityId;
export function getAssignedLocalClinicalContact(
  state: State,
  publicId: string,
  context: PatientActionContext,
) {
  const contact = state.consultations.find(
    (row) => row.publicId === publicId && scoped(row, context),
  );
  if (!contact) throw new Error("Consultation Not Found In This Workspace");
  assertClinician(context, contact.patientId);
  if (contact.clinicianId !== context.actorId)
    throw new Error("Consultation Belongs To Another Doctor");
  return contact;
}
function replay(state: State, key: string, signature: string) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = state.receipts[key];
  if (receipt && receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Changes");
  return receipt;
}
const reference = (kind: string, state: State, context: PatientActionContext) =>
  `${context.organizationId === "savera" ? "SVR" : "RVB"}-${kind}-${String(state.next).padStart(8, "0")}`;
export const clinicalRepository = {
  start(attendanceId: string, context: PatientActionContext) {
    const attendance = schedulingStore
      .read()
      .attendances.find(
        (row) =>
          row.publicId === attendanceId &&
          row.organizationId === context.organizationId &&
          row.facilityId === context.facilityId,
      );
    if (!attendance) throw new Error("Attendance Not Found");
    assertClinician(context, attendance.patientId);
    if (!attendance.routedAt) throw new Error("Attendance Still Needs Routing");
    if (attendance.clinicianId !== context.actorId)
      throw new Error("Attendance Is Assigned To Another Doctor");
    if (attendance.departedAt) throw new Error("Patient Has Already Departed");
    const state = clinicalStore.read();
    const existing = state.consultations.find(
      (row) =>
        row.attendanceId === attendanceId &&
        row.clinicianId === context.actorId &&
        scoped(row, context),
    );
    if (existing) return existing;
    const record: ConsultationView = {
      publicId: reference("CON", state, context),
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      patientId: attendance.patientId,
      attendanceId,
      clinicianId: context.actorId,
      startedAt: new Date().toISOString(),
      notes: [],
    };
    clinicalStore.write({
      ...state,
      next: state.next + 1,
      consultations: [...state.consultations, record],
    });
    return record;
  },
  save(
    publicId: string,
    input: {
      bodyText: string;
      kind: "consultation" | "addendum";
      reason?: string;
    },
    expectedVersion: number,
    context: PatientActionContext,
    key: string,
  ) {
    const state = clinicalStore.read();
    const contact = getAssignedLocalClinicalContact(state, publicId, context);
    const signature = JSON.stringify({
      op: "save",
      publicId,
      input,
      expectedVersion,
      context,
    });
    const receipt = replay(state, key, signature);
    if (receipt)
      return contact.notes.find((note) => note.publicId === receipt.versionId)!;
    if (!input.bodyText.trim()) throw new Error("Enter A Note Before Saving");
    if (input.bodyText.length > 100000)
      throw new Error("Note Exceeds The Local Size Limit");
    const latest = contact.notes.at(-1);
    if ((latest?.version ?? 0) !== expectedVersion)
      throw new Error("Note Changed. Reload Before Saving.");
    const hasSigned = contact.notes.some((note) => note.attestation);
    if (hasSigned && input.kind !== "addendum")
      throw new Error("Signed Notes Can Only Be Corrected Through An Addendum");
    if (input.kind === "addendum" && (!hasSigned || !input.reason?.trim()))
      throw new Error("An Addendum Needs A Signed Note And A Reason");
    const recordedAt = new Date().toISOString();
    const note: NoteVersionView = {
      publicId: reference("NTE", state, context),
      version: expectedVersion + 1,
      bodyText: input.bodyText,
      kind: input.kind,
      reason: input.reason?.trim() || undefined,
      previousVersionId: latest?.publicId,
      authorId: context.actorId,
      authoredAt: recordedAt,
      recordedAt,
      recordedBy: context.actorId,
    };
    clinicalStore.write({
      ...state,
      next: state.next + 1,
      consultations: state.consultations.map((row) =>
        row.publicId === publicId
          ? { ...row, notes: [...row.notes, note] }
          : row,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, recordId: publicId, versionId: note.publicId },
      },
    });
    return note;
  },
  recordObservation(
    publicId: string,
    input: ObservationInput,
    expectedVersion: number,
    context: PatientActionContext,
    key: string,
    correction?: { observationId: string; reason: string },
  ) {
    const data = observationSchema.parse(input);
    z.number().int().nonnegative().parse(expectedVersion);
    if (correction)
      z.object({
        observationId: z.string().min(1),
        reason: z
          .string()
          .trim()
          .min(1, "Record A Correction Reason")
          .max(5000),
      })
        .strict()
        .parse(correction);
    const state = clinicalStore.read();
    const contact = getAssignedLocalClinicalContact(state, publicId, context);
    const signature = JSON.stringify({
      op: "observation",
      publicId,
      data,
      expectedVersion,
      context,
      correction,
    });
    const receipt = replay(state, key, signature);
    if (receipt) {
      const saved = contact.observations?.find(
        (row) => row.publicId === receipt.versionId,
      );
      if (!saved) throw new Error("Observation Is Unavailable");
      return saved;
    }
    const original = correction
      ? contact.observations?.find(
          (row) => row.publicId === correction.observationId,
        )
      : undefined;
    if (correction && !original)
      throw new Error("Original Observation Is Unavailable");
    if ((original?.versions.at(-1)?.version ?? 0) !== expectedVersion)
      throw new Error("Observation Changed; Reopen The Current Version");
    const observationId =
      original?.publicId ?? reference("OBS", state, context);
    const version: ObservationVersion = {
      ...data,
      version: expectedVersion + 1,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      ...(correction ? { correctionReason: correction.reason.trim() } : {}),
    };
    const saved = {
      publicId: observationId,
      versions: appendVersion<ObservationVersion>(
        original?.versions ?? [],
        expectedVersion,
        version,
      ),
    };
    clinicalStore.write({
      ...state,
      next: original ? state.next : state.next + 1,
      consultations: state.consultations.map((row) =>
        row.publicId === publicId
          ? {
              ...row,
              observations: original
                ? (row.observations ?? []).map((item) =>
                    item.publicId === observationId ? saved : item,
                  )
                : [...(row.observations ?? []), saved],
            }
          : row,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, recordId: publicId, versionId: observationId },
      },
    });
    return saved;
  },
  recordAssessment(
    publicId: string,
    input: AssessmentInput,
    expectedVersion: number,
    context: PatientActionContext,
    key: string,
    correction?: { assessmentId: string; reason: string },
  ) {
    const data = assessmentSchema.parse(input);
    z.number()
      .int()
      .nonnegative()
      .max(Number.MAX_SAFE_INTEGER)
      .parse(expectedVersion);
    if (correction)
      z.object({
        assessmentId: z.string().min(1),
        reason: z
          .string()
          .trim()
          .min(1, "Record A Correction Reason")
          .max(5000),
      })
        .strict()
        .parse(correction);
    const state = clinicalStore.read();
    const contact = getAssignedLocalClinicalContact(state, publicId, context);
    const signature = JSON.stringify({
      op: "assessment",
      publicId,
      data,
      expectedVersion,
      context,
      correction,
    });
    const receipt = replay(state, key, signature);
    if (receipt) {
      const saved = contact.assessments?.find(
        (row) => row.publicId === receipt.versionId,
      );
      if (!saved) throw new Error("Assessment Is Unavailable");
      return saved;
    }
    const original = correction
      ? contact.assessments?.find(
          (row) => row.publicId === correction.assessmentId,
        )
      : undefined;
    if (correction && !original)
      throw new Error("Original Assessment Is Unavailable");
    if ((original?.versions.at(-1)?.version ?? 0) !== expectedVersion)
      throw new Error("Assessment Changed; Reopen The Current Version");
    const { observationRefs, ...fields } = data;
    const observations = snapshotAssessmentObservations(
      contact.observations ?? [],
      observationRefs,
    );
    const assessmentId = original?.publicId ?? reference("ASM", state, context);
    const next: Omit<AssessmentVersion, "version"> = {
      ...fields,
      observations,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      ...(correction ? { correctionReason: correction.reason.trim() } : {}),
    };
    const saved = {
      publicId: assessmentId,
      versions: appendVersion<AssessmentVersion>(
        original?.versions ?? [],
        expectedVersion,
        next,
      ),
    };
    clinicalStore.write({
      ...state,
      next: original ? state.next : state.next + 1,
      consultations: state.consultations.map((row) =>
        row.publicId === publicId
          ? {
              ...row,
              assessments: original
                ? (row.assessments ?? []).map((item) =>
                    item.publicId === assessmentId ? saved : item,
                  )
                : [...(row.assessments ?? []), saved],
            }
          : row,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, recordId: publicId, versionId: assessmentId },
      },
    });
    return saved;
  },
  sign(
    publicId: string,
    versionId: string,
    context: PatientActionContext,
    key: string,
  ) {
    const state = clinicalStore.read();
    const contact = getAssignedLocalClinicalContact(state, publicId, context);
    const signature = JSON.stringify({
      op: "sign",
      publicId,
      versionId,
      context,
    });
    const receipt = replay(state, key, signature);
    if (receipt)
      return contact.notes.find((note) => note.publicId === versionId)!;
    const note = contact.notes.find((note) => note.publicId === versionId);
    if (!note) throw new Error("Saved Note Version Not Found");
    if (contact.notes.at(-1)?.publicId !== versionId)
      throw new Error("A Newer Draft Exists. Review It Before Signing.");
    if (note.attestation) return note;
    const recordedAt = new Date().toISOString();
    const signed = {
      ...note,
      attestation: {
        actorId: context.actorId,
        at: recordedAt,
        recordedAt,
        recordedBy: context.actorId,
      },
    };
    clinicalStore.write({
      ...state,
      consultations: state.consultations.map((row) =>
        row.publicId === publicId
          ? {
              ...row,
              notes: row.notes.map((item) =>
                item.publicId === versionId ? signed : item,
              ),
            }
          : row,
      ),
      receipts: {
        ...state.receipts,
        [key]: { signature, recordId: publicId, versionId },
      },
    });
    return signed;
  },
};
