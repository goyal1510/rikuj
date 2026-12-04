"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { StatusBadge } from "@rikuj/ui/chips";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
import {
  imagingReportingRows,
  type ImagingReportingRow,
} from "./reporting-projection";
const helper = createColumnHelper<DataTableFeatures, ImagingReportingRow>();
export function ImagingReportList() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = imagingStore.useValue();
  patientStore.useValue();
  const rows = imagingReportingRows(
    state.requests.filter((r) => imagingInScope(r, context)),
    state.studies,
    state.reports,
    context,
    (r) => imagingSubjectLabel(r, context),
  );
  const canRecord = pageRegistry.isVisible(
    "imaging.reportNew",
    w.displayContext,
  );
  const columns = helper.columns([
    helper.accessor("patient", { header: "Patient" }),
    helper.accessor("examination", {
      header: "Source Examination",
      enableHiding: false,
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("imaging.study", { study: row.original.id })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("outcome", {
      header: "Source Outcome",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "Completed" ? "success" : "neutral"}>
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor("basis", { header: "Source Record", enableGrouping: true }),
    helper.accessor(
      (r) => r.reports.map((p) => `${p.title} ${p.version}`).join(" "),
      {
        id: "reports",
        header: "Supplied Reports",
        cell: ({ row }) =>
          row.original.reports.length ? (
            <div className="grid gap-2">
              {row.original.reports.map((r) => (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  key={r.id}
                  href={pageRegistry.build("imaging.report", { report: r.id })}
                >
                  {r.title} · {r.version}
                </WorkspaceLink>
              ))}
            </div>
          ) : (
            <span className="text-muted-foreground">Not Recorded</span>
          ),
      },
    ),
    ...(canRecord
      ? [
          helper.display({
            id: "action",
            header: "Action",
            cell: ({ row }) => (
              <WorkspaceLink
                className="font-medium text-primary hover:underline"
                href={pageRegistry.build("imaging.reportNew", {
                  study: row.original.id,
                })}
              >
                Record Supplied Report
              </WorkspaceLink>
            ),
          }),
        ]
      : []),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "imaging.reports",
    [
      "patient",
      "examination",
      "outcome",
      "basis",
      "reports",
      ...(canRecord ? ["action"] : []),
    ],
    ["examination", "outcome", "basis"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("imaging.reports").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Source Study Accounts"
          labelRows={2}
          value={rows.length}
        />
        <MetricCard
          label="With Report Artifact"
          labelRows={2}
          value={rows.filter((r) => r.reports.length).length}
        />
        <MetricCard
          label="Without Report Artifact"
          labelRows={2}
          value={rows.filter((r) => !r.reports.length).length}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(r) => r.id}
        rowLabel={(r) => `${r.patient} · ${r.examination} · ${r.basis}`}
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          examination: "Source Examination",
          outcome: "Source Outcome",
          basis: "Source Record",
          reports: "Supplied Reports",
          action: "Action",
        }}
      />
    </PageLayout>
  );
}
