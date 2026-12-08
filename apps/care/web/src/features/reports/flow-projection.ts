import {
  reportRangeSchema,
  type ReportRange,
  type FlowReport,
  type FlowReportRow,
  type FlowCohort,
} from "@rikuj/care-contracts/reporting-view";
import type {
  PatientScope,
  PatientView,
} from "@rikuj/care-contracts/patient-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type {
  AppointmentView,
  AttendanceView,
} from "@rikuj/care-contracts/scheduling-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { civilDateAtInstant, formatInstant } from "@rikuj/values/instant";
import { isCivilDate } from "@rikuj/values/civil-date";
import { inLocalScope } from "../local/action-context";
export type FlowSources = {
  patients: PatientView[];
  appointments: AppointmentView[];
  attendances: AttendanceView[];
  consultations: ConsultationView[];
};
export function scopeFlowSources(
  scope: PatientScope,
  sources: FlowSources,
): FlowSources {
  return {
    patients: sources.patients.filter(
      (row) =>
        row.organizationId === scope.organizationId &&
        row.facilityIds.includes(scope.facilityId),
    ),
    appointments: sources.appointments.filter((row) =>
      inLocalScope(row, scope),
    ),
    attendances: sources.attendances.filter((row) => inLocalScope(row, scope)),
    consultations: sources.consultations.filter((row) =>
      inLocalScope(row, scope),
    ),
  };
}
export function flowSourceFingerprint(
  scope: PatientScope,
  sources: FlowSources,
) {
  const selected = scopeFlowSources(scope, sources);
  return JSON.stringify({
    ...selected,
    // Patient-flow rows use contact identity/date and the latest note's presence/signature,
    // not clinical content or independently recorded observations.
    consultations: selected.consultations.map((row) => ({
      publicId: row.publicId,
      patientId: row.patientId,
      startedAt: row.startedAt,
      noteState: !row.notes.length
        ? "not_recorded"
        : row.notes.at(-1)?.attestation
          ? "signed"
          : "unsigned",
    })),
  });
}
export function buildFlowReport(
  scope: PatientScope,
  rangeInput: ReportRange,
  timezone: string,
  sources: FlowSources,
  generatedAt: string,
): FlowReport {
  const range = reportRangeSchema.parse(rangeInput),
    selected = scopeFlowSources(scope, sources),
    rows: FlowReportRow[] = [];
  let excludedLinks = 0,
    invalidDates = 0;
  // Validate timezone even when no records exist; never use the operator's timezone implicitly.
  civilDateAtInstant(generatedAt, timezone);
  const patient = (id: string) =>
    selected.patients.find((row) => row.publicId === id);
  const include = (date: string) => date >= range.from && date <= range.through;
  for (const item of selected.appointments) {
    if (!isCivilDate(item.localDate)) {
      invalidDates++;
      continue;
    }
    if (!include(item.localDate)) continue;
    const person = patient(item.patientId);
    if (!person) {
      excludedLinks++;
      continue;
    }
    rows.push({
      id: "appointment/" + item.publicId,
      sourceId: item.publicId,
      patientId: person.publicId,
      patientName: patientDisplayName(person),
      kind: "appointment",
      date: item.localDate,
      timingText: item.localDate + " " + item.localTime + " · " + item.timezone,
      stateText: item.state === "cancelled" ? "Cancelled" : "Confirmed",
      unsignedLatest: false,
      noteNotRecorded: false,
    });
  }
  for (const item of selected.attendances) {
    let date: string;
    try {
      date = civilDateAtInstant(item.recordedAt, timezone);
    } catch {
      invalidDates++;
      continue;
    }
    if (!include(date)) continue;
    const person = patient(item.patientId);
    if (!person) {
      excludedLinks++;
      continue;
    }
    rows.push({
      id: "attendance/" + item.publicId,
      sourceId: item.publicId,
      patientId: person.publicId,
      patientName: patientDisplayName(person),
      kind: "attendance",
      date,
      timingText: formatInstant(item.recordedAt, timezone),
      stateText: item.entryRoute === "walk_in" ? "Walk-In" : "Booked Arrival",
      unsignedLatest: false,
      noteNotRecorded: false,
    });
  }
  for (const item of selected.consultations) {
    let date: string;
    try {
      date = civilDateAtInstant(item.startedAt, timezone);
    } catch {
      invalidDates++;
      continue;
    }
    if (!include(date)) continue;
    const person = patient(item.patientId);
    if (!person) {
      excludedLinks++;
      continue;
    }
    const latest = item.notes.at(-1);
    rows.push({
      id: "consultation/" + item.publicId,
      sourceId: item.publicId,
      patientId: person.publicId,
      patientName: patientDisplayName(person),
      kind: "consultation",
      date,
      timingText: formatInstant(item.startedAt, timezone),
      stateText: !latest
        ? "No Note Recorded"
        : latest.attestation
          ? "Latest Note Signed"
          : "Latest Note Unsigned",
      unsignedLatest: !!latest && !latest.attestation,
      noteNotRecorded: !latest,
    });
  }
  return {
    range,
    timezone,
    generatedAt,
    rows,
    sourceFingerprint: flowSourceFingerprint(scope, sources),
    excludedLinks,
    invalidDates,
  };
}
export function flowCohortRows(report: FlowReport, cohort: FlowCohort) {
  return report.rows.filter(
    (row) =>
      cohort === "all" ||
      (cohort === "appointments" &&
        row.kind === "appointment" &&
        row.stateText === "Confirmed") ||
      (cohort === "cancelled" &&
        row.kind === "appointment" &&
        row.stateText === "Cancelled") ||
      (cohort === "arrivals" && row.kind === "attendance") ||
      (cohort === "consultations" && row.kind === "consultation") ||
      (cohort === "unsigned" &&
        row.kind === "consultation" &&
        row.unsignedLatest),
  );
}
