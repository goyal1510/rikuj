"use client";
import { clinicalCaptureHref } from "./capture-context";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  workCompletionLabels,
  type PerformedWorkView,
} from "@rikuj/care-contracts/performed-work-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { performedWorkStore } from "./performed-work-repository";
const helper = createColumnHelper<DataTableFeatures, PerformedWorkView>();
export function PerformedWorkList({
  patientId,
  embedded = false,
}: {
  patientId?: string;
  embedded?: boolean;
}) {
  const w = useWorkspace();
  const state = performedWorkStore.useValue();
  const patients = patientStore.useValue();
  const rows = state.records.filter(
    (row) =>
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id &&
      (!patientId || row.patientId === patientId) &&
      patients.patients.some(
        (patient) =>
          patient.publicId === row.patientId &&
          patient.organizationId === row.organizationId &&
          patient.facilityIds.includes(w.facility.id),
      ),
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId,
          ) ?? {},
        ),
      { id: "patient", header: "Patient" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.name, {
      id: "name",
      header: "Recorded Work",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.workrecord", {
            work: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.versions.at(-1)!.data.completion, {
      id: "completion",
      header: "Completion",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "complete"
              ? "success"
              : getValue() === "partial"
                ? "warning"
                : "neutral"
          }
        >
          {workCompletionLabels[getValue()]}
        </StatusBadge>
      ),
    }),
    helper.accessor((row) => row.versions.at(-1)!.recordedAt, {
      id: "at",
      header: "Recorded At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    patientId ? "patient.care.work" : "clinical.performedWork",
    ["patient", "name", "completion", "at"],
    ["completion"],
  );
  const action =
    w.profile.id === "doctor" ? (
      <Button asChild>
        <WorkspaceLink
          href={clinicalCaptureHref(
            "clinical.workNew",
            patientId ? { patientId } : undefined,
          )}
        >
          Record Work
        </WorkspaceLink>
      </Button>
    ) : undefined;
  const table = (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.publicId}
      rowLabel={(row) => row.versions.at(-1)!.data.name}
      labels={{
        patient: "Patient",
        name: "Recorded Work",
        completion: "Completion",
        at: "Recorded At",
      }}
      view={view}
      onViewChange={onViewChange}
    />
  );
  return embedded ? (
    <>
      {action && <div className="flex justify-end">{action}</div>}
      {table}
    </>
  ) : (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("clinical.performedWork").title}
        actions={action}
      />
      {table}
    </PageLayout>
  );
}
