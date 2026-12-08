import type { DirectoryEntry } from "@rikuj/care-contracts/directory-view";
import type { TariffView } from "@rikuj/care-contracts/tariff-view";
import type {
  AppointmentView,
  ServiceSessionView,
} from "@rikuj/care-contracts/scheduling-view";
import {
  patientDisplayName,
  patientInScope,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import { pageRegistry } from "../../config/navigation";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import type { LocalServiceOffer } from "./local-repository";
import {
  sessionPresentation,
  sessionChangeLabel,
} from "./session-presentation";
import { clinicalRecordedChanges } from "./clinical-change-rows";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { compareInstants } from "@rikuj/values/instant";
import type { ChangeRow } from "./recorded-change-types";
export type { ChangeRow } from "./recorded-change-types";
/** Recorded local changes only: not access events, a complete platform audit or historical record-name snapshots. */
export function recordedChanges(
  input: {
    directory: readonly DirectoryEntry[];
    tariffs: readonly TariffView[];
    sessions: readonly ServiceSessionView[];
    offers: readonly LocalServiceOffer[];
    appointments: readonly AppointmentView[];
    patients: readonly PatientView[];
    consultations?: readonly ConsultationView[];
  },
  context: LocalActionContext,
): ChangeRow[] {
  return [
    ...clinicalRecordedChanges(
      input.consultations ?? [],
      input.patients,
      context,
    ),
    ...input.directory
      .filter(
        (entry) =>
          entry.organizationId === context.organizationId &&
          entry.facilityIds.includes(context.facilityId),
      )
      .flatMap((entry) => [
        ...(entry.createdAt && entry.createdBy
          ? [
              {
                id: `${entry.publicId}/created`,
                at: entry.createdAt,
                actorId: entry.createdBy,
                recordName: entry.name,
                action: "Entry Created",
                area: "Directories",
                href: pageRegistry.build("directory.detail", {
                  kind: entry.kind,
                  entry: entry.publicId,
                }),
              },
            ]
          : []),
        ...entry.history.map((change) => ({
          id: `${entry.publicId}/${change.revision}`,
          at: change.at,
          actorId: change.actorId,
          recordName: entry.name,
          action: `Entry Revised · Version ${change.revision + 1}`,
          area: "Directories",
          href: pageRegistry.build("directory.detail", {
            kind: entry.kind,
            entry: entry.publicId,
          }),
        })),
      ]),
    ...input.tariffs
      .filter((row) => inLocalScope(row, context))
      .flatMap((tariff) =>
        tariff.versions.map((version) => ({
          id: version.publicId,
          at: version.recordedAt,
          actorId: version.recordedBy,
          recordName: version.name,
          action:
            version.state === "supplied"
              ? "Supplied Version Recorded"
              : `Draft Version ${version.version} Saved`,
          area: "Rates",
          href: pageRegistry.build("admin.rateVersion", {
            tariff: tariff.publicId,
            version: String(version.version),
          }),
        })),
      ),
    ...input.sessions
      .filter((row) => inLocalScope(row, context))
      .flatMap((session) => {
        const recordName = sessionPresentation(
          session,
          context,
          input.offers,
          input.directory,
        ).name;
        const href = pageRegistry.build("admin.sessionDetail", {
          session: session.publicId,
        });
        return [
          {
            id: `${session.publicId}/created`,
            at: session.recordedAt,
            actorId: session.recordedBy,
            recordName,
            action: "Session Recorded",
            area: "Scheduling",
            href,
          },
          ...session.history.map((change, index) => ({
            id: `${session.publicId}/${index}`,
            at: change.at,
            actorId: change.actorId,
            recordName,
            action: sessionChangeLabel(change),
            area: "Scheduling",
            href,
          })),
        ];
      }),
    ...input.appointments
      .filter((row) => inLocalScope(row, context))
      .flatMap((appointment) => {
        const patient = patientInScope(
          input.patients,
          appointment.patientId,
          context,
        );
        if (!patient) return [];
        return appointment.changes.map((change, index) => ({
          id: `${appointment.publicId}/${index}`,
          at: change.at,
          actorId: change.actorId,
          recordName: `${patientDisplayName(patient)} · ${appointment.service}`,
          action: {
            confirmed: "Appointment Confirmed",
            rescheduled: "Appointment Rescheduled",
            cancelled: "Appointment Cancelled",
          }[change.kind],
          area: "Appointments",
          href: pageRegistry.build("schedule.detail", {
            appointment: appointment.publicId,
          }),
        }));
      }),
  ].sort((a, b) => {
    try {
      return compareInstants(b.at, a.at) || a.id.localeCompare(b.id);
    } catch {
      return b.at.localeCompare(a.at) || a.id.localeCompare(b.id);
    }
  });
}
