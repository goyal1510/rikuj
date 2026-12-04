"use client";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { facilities } from "../../config/workspace";
import type { FollowUpSource } from "@rikuj/care-contracts/follow-up-view";
import type { LocalActionContext } from "../local/action-context";
import { inLocalScope } from "../local/action-context";
import { patientRepository, patientStore } from "../patients/local-repository";
import { clinicalStore } from "./local-repository";
import { diagnosticsStore } from "../diagnostics/local-repository";
import { performedWorkStore } from "./performed-work-repository";
import { prescriptionStore } from "./prescription-repository";
export const followUpSourceKey = (source: FollowUpSource) =>
  JSON.stringify([source.kind, source.id, source.version, source.itemId]);
export function followUpSources(
  patientId: string,
  context: LocalActionContext,
) {
  const patient = patientRepository.get(context, patientId);
  const timezone = facilities.find(
    (row) =>
      row.id === context.facilityId &&
      row.organization === context.organizationId,
  )?.timezone;
  if (!patient || !timezone) return [];
  const sources: { source: FollowUpSource; label: string }[] = [
    {
      source: { kind: "patient", id: patientId },
      label: `Patient · ${patientDisplayName(patient)}`,
    },
  ];
  for (const row of clinicalStore
    .read()
    .consultations.filter(
      (row) =>
        row.patientId === patientId &&
        row.clinicianId === context.actorId &&
        inLocalScope(row, context),
    ))
    sources.push({
      source: { kind: "consultation", id: row.publicId },
      label: `Consultation · Started ${formatInstant(row.startedAt, timezone)}`,
    });
  for (const row of diagnosticsStore
    .read()
    .requests.filter(
      (row) =>
        row.patientId === patientId &&
        row.requestedBy === context.actorId &&
        inLocalScope(row, context),
    ))
    for (const item of row.items)
      for (const report of item.reports)
        sources.push({
          source: {
            kind: "report",
            id: row.publicId,
            itemId: item.id,
            version: report.version,
          },
          label: `${item.label} · Report Version ${report.version} · Received ${formatInstant(report.receivedAt, timezone)}`,
        });
  for (const row of performedWorkStore
    .read()
    .records.filter(
      (row) =>
        row.patientId === patientId &&
        row.authorId === context.actorId &&
        inLocalScope(row, context),
    ))
    for (const version of row.versions)
      sources.push({
        source: { kind: "work", id: row.publicId, version: version.version },
        label: formatRecordedLabel(
          `${version.data.name} · Work Version ${version.version}`,
          version.recordedAt,
          timezone,
        ),
      });
  for (const row of prescriptionStore
    .read()
    .prescriptions.filter(
      (row) =>
        row.patientId === patientId &&
        row.authorId === context.actorId &&
        inLocalScope(row, context),
    ))
    for (const version of row.versions)
      sources.push({
        source: {
          kind: "prescription",
          id: row.publicId,
          version: version.version,
        },
        label: formatRecordedLabel(
          `Prescription · Version ${version.version} · ${version.issued ? "Issued" : "Draft"}`,
          version.recordedAt,
          timezone,
        ),
      });
  return sources.map((row) => ({
    ...row,
    value: followUpSourceKey(row.source),
  }));
}
export function useFollowUpSources(
  patientId: string,
  context: LocalActionContext,
) {
  patientStore.useValue();
  clinicalStore.useValue();
  diagnosticsStore.useValue();
  performedWorkStore.useValue();
  prescriptionStore.useValue();
  return followUpSources(patientId, context);
}
