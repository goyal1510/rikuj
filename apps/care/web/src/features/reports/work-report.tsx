"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { readReportChoice } from "@rikuj/care-contracts/saved-report-view";
import { SaveReportViewButton } from "./saved-view-form";
import {
  workReportMetricDefinitions,
  type WorkReportCohort,
} from "@rikuj/care-contracts/reporting-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import {
  buildWorkReportRows,
  workReportFingerprint,
  workReportCohortRows,
  type WorkReportRow,
} from "./work-projection";
import { MetricDefinition } from "./metric-definition";
import { useWorkReportSources } from "./report-sources";
const helper = createColumnHelper<DataTableFeatures, WorkReportRow>();
type Snapshot = {
  rows: WorkReportRow[];
  excludedLinks: number;
  generatedAt: string;
  fingerprint: string;
  timezone: string;
};
export function WorkReport() {
  const query = useSearchParams();
  const { context, w, sources } = useWorkReportSources();
  const [report, setReport] = useState<Snapshot>(),
    [cohort, setCohort] = useState<WorkReportCohort>(() =>
      readReportChoice<WorkReportCohort>(
        query,
        "cohort",
        ["all", ...workReportMetricDefinitions.map((option) => option.key)],
        "all",
      ),
    );
  const columns = helper.columns([
    helper.accessor("kind", {
      header: "Record Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        getValue() === "followup" ? "Follow-Up" : "Request Conversation",
    }),
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor("title", {
      header: "Recorded Work",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={
            row.original.kind === "followup"
              ? pageRegistry.build("clinical.followUpDetail", {
                  followup: row.original.sourceId,
                })
              : pageRegistry.build("records.request", {
                  request: row.original.sourceId,
                })
          }
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) =>
        profiles.find((profile) => profile.id === row.ownerId)?.name ??
        "Recorded Owner Unavailable",
      { id: "owner", header: "Recorded Owner", enableGrouping: true },
    ),
    helper.accessor("stateLabel", {
      header: "Recorded State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor("intendedOn", {
      header: "Stated Intended Date",
      cell: ({ getValue }) =>
        getValue() ? formatCivilDate(getValue()!) : "Not Stated",
    }),
    helper.accessor("revision", { header: "Captured Revision" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "management.work",
    [
      "kind",
      "patientName",
      "title",
      "owner",
      "stateLabel",
      "intendedOn",
      "revision",
    ],
    ["kind", "owner", "stateLabel"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("management.work").title}
        breadcrumbs={<PageBreadcrumbs pageKey="management.work" />}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() =>
                setReport({
                  ...buildWorkReportRows(context, sources),
                  fingerprint: workReportFingerprint(context, sources),
                  generatedAt: new Date().toISOString(),
                  timezone: w.facility.timezone,
                })
              }
            >
              Run Report
            </Button>
            <SaveReportViewButton selection={{ kind: "work", cohort }} />
          </div>
        }
      />
      {report && (
        <>
          <p className="text-sm text-muted-foreground">
            Snapshot {formatInstant(report.generatedAt, report.timezone)} ·{" "}
            {report.timezone}
          </p>
          {report.fingerprint !== workReportFingerprint(context, sources) && (
            <p role="status" className="text-sm text-muted-foreground">
              Work Sources Changed; Run Report To Refresh
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {workReportMetricDefinitions.map((metric) => (
              <MetricCard
                labelRows={2}
                key={metric.key}
                label={metric.label}
                value={workReportCohortRows(report.rows, metric.key).length}
                detail={
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setCohort(metric.key)}
                    >
                      View Records
                    </Button>
                    <MetricDefinition
                      label={metric.label}
                      basis={metric.basis}
                    />
                  </div>
                }
              />
            ))}
          </div>
          {report.excludedLinks > 0 && (
            <p className="text-sm text-muted-foreground">
              Unavailable Patient Links: {report.excludedLinks}
            </p>
          )}
          <DataTable
            filters={
              <div className="w-full sm:w-72">
                <SelectionChip
                  label="Included Work"
                  value={cohort}
                  options={[
                    { value: "all", label: "All Accessible Recorded Work" },
                    ...workReportMetricDefinitions.map((metric) => ({
                      value: metric.key,
                      label: metric.label,
                    })),
                  ]}
                  onValueChange={(value) =>
                    setCohort(value as WorkReportCohort)
                  }
                />
              </div>
            }
            columns={columns}
            data={workReportCohortRows(report.rows, cohort)}
            getRowId={(row) => row.id}
            rowLabel={(row) => `${row.patientName} · ${row.title}`}
            view={view}
            onViewChange={onViewChange}
            labels={{
              kind: "Record Type",
              patientName: "Patient",
              title: "Recorded Work",
              owner: "Recorded Owner",
              stateLabel: "Recorded State",
              intendedOn: "Stated Intended Date",
              revision: "Captured Revision",
            }}
          />
        </>
      )}
    </PageLayout>
  );
}
