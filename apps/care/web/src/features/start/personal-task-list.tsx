"use client";
import { investigationReportRows } from "../diagnostics/report-projection";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { clinicalQueueRows } from "../clinical/clinical-queue-projection";
import { WorkItemCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { EmptyState } from "@rikuj/ui/page-state";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import {
  conversationStore,
  canReadConversation,
} from "../coordination/local-repository";
import { diagnosticsStore } from "../diagnostics/local-repository";
import { pendingFollowUpHandover } from "@rikuj/care-contracts/follow-up-view";
import {
  followUpStore,
  canReadFollowUp,
} from "../clinical/follow-up-repository";
import {
  homeWorkRows,
  personalHomeWork,
} from "../home-services/work-projection";
import { homeArrangementStore } from "../home-services/arrangement-repository";
import { homeRequestStore } from "../home-services/request-repository";
import { homeServiceStore } from "../home-services/service-repository";
import { homeHandoverStore } from "../home-services/handover-repository";
import { pageRegistry } from "../../config/navigation";
export function usePersonalTasks({
  includeRequests = true,
}: { includeRequests?: boolean } = {}) {
  const w = useWorkspace();
  const patients = patientStore.useValue();
  const scheduling = schedulingStore.useValue();
  const clinical = clinicalStore.useValue();
  const diagnostics = diagnosticsStore.useValue();
  const followUp = followUpStore.useValue();
  const homeServices = homeServiceStore.useValue();
  const homeHandovers = homeHandoverStore.useValue();
  homeArrangementStore.useValue();
  homeRequestStore.useValue();
  const conversations = conversationStore.useValue();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const scope = (row: {
    organizationId: string;
    facilityId: string;
    patientId: string;
  }) =>
    row.organizationId === context.organizationId &&
    row.facilityId === context.facilityId &&
    Boolean(patientInScope(patients.patients, row.patientId, context));
  const name = (id: string) =>
    patientDisplayName(patientInScope(patients.patients, id, context) ?? {});
  const rows: {
    id: string;
    patientName: string;
    workLabel: string;
    href: string;
    action: string;
    area: string;
  }[] = [];
  if (w.displayContext.capabilities.has("care.registration.create"))
    for (const row of scheduling.attendances.filter(
      (row) => scope(row) && !row.routedAt && !row.departedAt,
    ))
      rows.push({
        id: row.publicId,
        patientName: name(row.patientId),
        workLabel: "Route The Recorded Attendance",
        href: pageRegistry.build("schedule.arrivalDetail", {
          attendance: row.publicId,
        }),
        action: "Open Arrival",
        area: "Arrivals",
      });
  if (w.displayContext.capabilities.has("care.note.draft"))
    for (const row of clinical.consultations.filter(
      (row) =>
        scope(row) &&
        row.clinicianId === context.actorId &&
        !row.notes.at(-1)?.attestation,
    ))
      rows.push({
        id: row.publicId,
        patientName: name(row.patientId),
        workLabel: row.notes.length
          ? "Review The Saved Note"
          : "Write The Consultation Note",
        href: pageRegistry.build("clinical.edit", {
          consultation: row.publicId,
        }),
        action: "Open Note",
        area: "Consultation Notes",
      });
  if (w.displayContext.capabilities.has("care.clinical.consultations.search")) {
    const waiting = clinicalQueueRows(
      {
        attendances: scheduling.attendances,
        patients: patients.patients,
        consultations: clinical.consultations,
      },
      context,
    ).filter((row) => !row.contact && !row.departedAt);
    for (const attendance of waiting)
      rows.push({
        id: attendance.publicId,
        patientName: name(attendance.patientId),
        workLabel: "Waiting To Start Consultation",
        href: pageRegistry.build("clinical.work"),
        action: "Open Consultations",
        area: "Consultations",
      });
  }
  if (w.profile.id === "doctor")
    for (const report of investigationReportRows(
      diagnostics.requests,
      patients.patients,
      context,
    ).filter((row) => !row.review && row.requestedBy === context.actorId))
      rows.push({
        id: report.id,
        patientName: report.patient,
        workLabel: `${report.item} · ${investigationReceiptLabels.version} ${report.version}`,
        href: pageRegistry.build("clinical.reportReview", {
          request: report.requestId,
          item: report.itemId,
          version: String(report.version),
        }),
        action: "Review Result",
        area: "Result Review",
      });
  for (const row of followUp.items.filter(
    (row) =>
      canReadFollowUp(row, context) &&
      row.ownerId === context.actorId &&
      row.state !== "resolved" &&
      row.state !== "cancelled",
  ))
    rows.push({
      id: row.publicId,
      patientName: name(row.patientId),
      workLabel: row.actionText,
      href: pageRegistry.build("clinical.followUpDetail", {
        followup: row.publicId,
      }),
      action:
        row.state === "proposed" ? "Accept Follow-Up Work" : "Open Follow-Up",
      area: "Follow-Up",
    });
  for (const row of followUp.items.filter((row) =>
    canReadFollowUp(row, context),
  )) {
    const proposal = pendingFollowUpHandover(row);
    if (proposal?.receiverId === context.actorId)
      rows.push({
        id: `${row.publicId}/handover/${proposal.number}`,
        patientName: name(row.patientId),
        workLabel: row.actionText,
        href: pageRegistry.build("clinical.followUpHandover", {
          followup: row.publicId,
        }),
        action: "Review Handover",
        area: "Handovers",
      });
  }
  for (const row of pageRegistry.isVisible("home.pending", w.displayContext)
    ? personalHomeWork(
        homeWorkRows(context, homeServices, homeHandovers),
        context.actorId,
      )
    : [])
    rows.push({
      id: row.id,
      patientName: row.patientName,
      workLabel: row.workLabel,
      href: row.href,
      action: row.action,
      area: row.kind === "service" ? "Home Services" : "Home-Service Handovers",
    });
  if (includeRequests)
    for (const row of conversations.conversations.filter(
      (row) =>
        canReadConversation(row, context) &&
        row.ownerId === context.actorId &&
        row.state === "open",
    ))
      rows.push({
        id: row.publicId,
        patientName: name(row.patientId),
        workLabel: row.subject,
        href: pageRegistry.build("records.request", { request: row.publicId }),
        action: "Open Request",
        area: "Requests",
      });
  return rows;
}
export function PersonalTaskList({
  includeRequests = true,
  showEmpty = true,
}: {
  includeRequests?: boolean;
  showEmpty?: boolean;
}) {
  const rows = usePersonalTasks({ includeRequests });
  return <PersonalTaskCards rows={rows} showEmpty={showEmpty} />;
}
export function PersonalTaskCards({
  rows,
  showEmpty = true,
}: {
  rows: ReturnType<typeof usePersonalTasks>;
  showEmpty?: boolean;
}) {
  return rows.length ? (
    <div className="grid gap-3">
      {rows.map((row) => (
        <WorkItemCard
          key={row.id}
          title={row.patientName}
          meta={row.workLabel}
          actions={
            <Button asChild variant="outline" size="sm">
              <WorkspaceLink href={row.href}>{row.action}</WorkspaceLink>
            </Button>
          }
        />
      ))}
    </div>
  ) : showEmpty ? (
    <EmptyState title="No Pending Tasks" />
  ) : null;
}
