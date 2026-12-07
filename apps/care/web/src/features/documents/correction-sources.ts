"use client";
import {
  type CorrectionSnapshot,
  type CorrectionSource,
  correctionSourceKey,
} from "@rikuj/care-contracts/correction-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { patientRepository } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { documentStore, getLocalDocument } from "./local-repository";
import { profiles, facilities } from "../../config/workspace";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";

/** Preserve exact source values while identifying whose record is being selected. */
export function correctionSourceChoiceLabel(source: CorrectionSnapshot) {
  return source.source.kind === "patient"
    ? source.label
    : `${source.patientName} · ${source.label}`;
}
export function correctionSources(
  context: LocalActionContext,
  patientId?: string,
): CorrectionSnapshot[] {
  const profile = assertLocalContext(context),
    result: CorrectionSnapshot[] = [],
    zone = facilities.find((site) => site.id === context.facilityId)!.timezone;
  for (const patient of patientRepository
    .list(context)
    .filter((row) => !patientId || row.publicId === patientId)) {
    result.push({
      source: {
        kind: "patient",
        id: patient.publicId,
        version: patient.revision,
      },
      patientId: patient.publicId,
      patientName: patientDisplayName(patient),
      label: `${patientDisplayName(patient)} · Patient Particulars Revision ${patient.revision}`,
      stamp: String(patient.revision),
    });
    for (const doc of documentStore
      .read()
      .documents.filter(
        (doc) =>
          doc.patientId === patient.publicId && inLocalScope(doc, context),
      )) {
      getLocalDocument(doc.publicId, context);
      result.push({
        source: { kind: "document", id: doc.publicId },
        patientId: patient.publicId,
        patientName: patientDisplayName(patient),
        label: formatRecordedLabel(doc.name, doc.at, zone),
        stamp: JSON.stringify([doc.hash, doc.name, doc.purpose]),
        authorId: doc.actorId,
      });
    }
    for (const consultation of clinicalStore
      .read()
      .consultations.filter(
        (row) =>
          row.patientId === patient.publicId &&
          inLocalScope(row, context) &&
          ((profile.capabilities as readonly string[]).includes("operations") ||
            row.clinicianId === context.actorId),
      ))
      for (const note of consultation.notes.filter((note) =>
        Boolean(note.attestation),
      )) {
        result.push({
          source: {
            kind: "clinical_note",
            id: consultation.publicId,
            version: note.version,
          },
          patientId: patient.publicId,
          patientName: patientDisplayName(patient),
          label: formatRecordedLabel(
            `Signed Clinical Note · Version ${note.version}`,
            note.authoredAt,
            zone,
          ),
          stamp: JSON.stringify([note.publicId, note.attestation]),
          authorId: note.authorId,
        });
      }
  }
  return result;
}
export function findCorrectionSource(
  source: CorrectionSource,
  context: LocalActionContext,
) {
  return correctionSources(context).find(
    (row) => correctionSourceKey(row.source) === correctionSourceKey(source),
  );
}
export function correctionOwners(
  source: CorrectionSnapshot,
  context: LocalActionContext,
) {
  return profiles.filter(
    (profile) =>
      (profile.facilities as readonly string[]).includes(context.facilityId) &&
      (source.source.kind === "clinical_note"
        ? profile.id === source.authorId
        : (profile.capabilities as readonly string[]).includes(
            source.source.kind === "document" ? "operations" : "registration",
          )),
  );
}
export function compatibleCorrectionResult(
  original: CorrectionSnapshot,
  result: CorrectionSnapshot,
) {
  if (
    original.patientId !== result.patientId ||
    original.source.kind !== result.source.kind
  )
    return false;
  if (original.source.kind === "document")
    return result.source.id !== original.source.id;
  return (
    result.source.kind !== "document" &&
    original.source.id === result.source.id &&
    result.source.version > original.source.version
  );
}
