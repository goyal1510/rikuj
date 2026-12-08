import type {
  PatientScope,
  PatientView,
} from "@rikuj/care-contracts/patient-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { ConversationView } from "@rikuj/care-contracts/conversation-view";
import {
  followUpStateLabels,
  pendingFollowUpHandover,
  type FollowUpView,
} from "@rikuj/care-contracts/follow-up-view";
import type { WorkReportCohort } from "@rikuj/care-contracts/reporting-view";
import { inLocalScope } from "../local/action-context";
export type WorkReportRow = {
  id: string;
  sourceId: string;
  kind: "followup" | "conversation";
  patientId: string;
  patientName: string;
  title: string;
  ownerId: string;
  state: string;
  stateLabel: string;
  intendedOn?: string;
  revision: number;
  handover?: { receiverId: string; unchanged: boolean };
};
export type WorkReportSources = {
  patients: PatientView[];
  followups: FollowUpView[];
  conversations: ConversationView[];
};
/** Inputs must already be filtered through each owner's read rules; scope and patient links are additionally bounded here. */
function scoped(scope: PatientScope, sources: WorkReportSources) {
  return {
    patients: sources.patients.filter(
      (row) =>
        row.organizationId === scope.organizationId &&
        row.facilityIds.includes(scope.facilityId),
    ),
    followups: sources.followups.filter((row) => inLocalScope(row, scope)),
    conversations: sources.conversations.filter((row) =>
      inLocalScope(row, scope),
    ),
  };
}
export function workReportFingerprint(
  scope: PatientScope,
  sources: WorkReportSources,
) {
  return JSON.stringify(scoped(scope, sources));
}
export function buildWorkReportRows(
  scope: PatientScope,
  sources: WorkReportSources,
) {
  const data = scoped(scope, sources),
    rows: WorkReportRow[] = [];
  let excludedLinks = 0;
  for (const item of data.followups) {
    const patient = data.patients.find(
      (row) => row.publicId === item.patientId,
    );
    if (!patient) {
      excludedLinks++;
      continue;
    }
    rows.push({
      id: "followup/" + item.publicId,
      sourceId: item.publicId,
      kind: "followup",
      patientId: patient.publicId,
      patientName: patientDisplayName(patient),
      title: item.actionText,
      ownerId: item.ownerId,
      state: item.state,
      stateLabel: followUpStateLabels[item.state],
      intendedOn: item.intendedOn,
      revision: item.revision,
      ...(pendingFollowUpHandover(item)
        ? {
            handover: {
              receiverId: pendingFollowUpHandover(item)!.receiverId,
              unchanged:
                item.revision ===
                pendingFollowUpHandover(item)!.proposedRevision,
            },
          }
        : {}),
    });
  }
  for (const item of data.conversations) {
    const patient = data.patients.find(
      (row) => row.publicId === item.patientId,
    );
    if (!patient) {
      excludedLinks++;
      continue;
    }
    rows.push({
      id: "conversation/" + item.publicId,
      sourceId: item.publicId,
      kind: "conversation",
      patientId: patient.publicId,
      patientName: patientDisplayName(patient),
      title: item.subject,
      ownerId: item.ownerId,
      state: item.state,
      stateLabel: item.state === "open" ? "Open" : "Closed",
      revision: item.revision,
    });
  }
  return { rows, excludedLinks };
}
export function workReportCohortRows(
  rows: WorkReportRow[],
  cohort: WorkReportCohort,
) {
  return rows.filter(
    (row) =>
      cohort === "all" ||
      (cohort === "open_followup" &&
        row.kind === "followup" &&
        row.state !== "resolved" &&
        row.state !== "cancelled") ||
      (cohort === "proposed" &&
        row.kind === "followup" &&
        row.state === "proposed") ||
      (cohort === "deferred" &&
        row.kind === "followup" &&
        row.state === "deferred") ||
      (cohort === "open_conversation" &&
        row.kind === "conversation" &&
        row.state === "open"),
  );
}
