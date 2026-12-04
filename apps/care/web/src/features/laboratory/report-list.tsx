"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { patientStore } from "../patients/local-repository";
import { StatusBadge } from "@rikuj/ui/chips";
import type { LabReportView } from "@rikuj/care-contracts/laboratory-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
import { labReportStore } from "./report-repository";
const helper = createColumnHelper<DataTableFeatures, LabReportView>();
export function LabReportList() {
  const context = useLocalActionContext();
  patientStore.useValue();
  const state = laboratoryStore.useValue();
  const reports = labReportStore.useValue();
  const rows = reports.reports.filter(
    (row) =>
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId &&
      state.requests.some(
        (request) =>
          request.publicId === row.requestId &&
          labRequestInScope(request, context),
      ),
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        labSubjectLabel(
          state.requests.find(
            (request) =>
              request.publicId === row.requestId &&
              labRequestInScope(request, context),
          )!,
          context,
        ),
      { id: "patient", header: "Patient" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.title, {
      id: "title",
      header: "Report",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("lab.report", {
            report: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.versions.length, {
      id: "version",
      header: "Latest Version",
    }),
    helper.accessor(
      (row) =>
        row.versions.at(-1)!.issue
          ? "Issue Recorded"
          : row.versions.at(-1)!.verification
            ? "Verification Recorded"
            : "Draft",
      {
        id: "state",
        header: "Latest State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge
            tone={getValue() === "Issue Recorded" ? "success" : "neutral"}
          >
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
    helper.accessor(
      (row) => row.versions.filter((version) => version.issue).at(-1)?.version,
      {
        id: "issued",
        header: "Last Issued Version",
        cell: ({ getValue }) => getValue() ?? "None Recorded",
      },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "lab.releasework",
    ["patient", "title", "version", "state", "issued"],
    ["state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("lab.releasework").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Draft"
          labelRows={2}
          value={
            rows.filter(
              (r) =>
                !r.versions.at(-1)!.verification && !r.versions.at(-1)!.issue,
            ).length
          }
        />
        <MetricCard
          label="Verification Recorded"
          labelRows={2}
          value={
            rows.filter(
              (r) =>
                r.versions.at(-1)!.verification && !r.versions.at(-1)!.issue,
            ).length
          }
        />
        <MetricCard
          label="Issue Recorded"
          labelRows={2}
          value={rows.filter((r) => r.versions.at(-1)!.issue).length}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)?.title ?? "Report"}
        labels={{
          patient: "Patient",
          title: "Report",
          version: "Latest Version",
          state: "Latest State",
          issued: "Last Issued Version",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
