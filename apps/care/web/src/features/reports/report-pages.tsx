"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { readReportChoice } from "@rikuj/care-contracts/saved-report-view";
import { SaveReportViewButton } from "./saved-view-form";
import {
  flowMetricDefinitions,
  flowCohortOptions,
  type FlowCohort,
  type FlowReport,
  type FlowReportRow,
} from "@rikuj/care-contracts/reporting-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Card, CardHeader, CardContent } from "@rikuj/ui/card";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import { ReportRangeForm } from "./report-range-form";
import { readReportRangeQuery } from "./report-range-query";
import { MetricDefinition } from "./metric-definition";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { operatingDate } from "../patients/local-repository";
import { useFlowReportSources } from "./report-sources";
import {
  buildFlowReport,
  flowCohortRows,
  flowSourceFingerprint,
} from "./flow-projection";
export function ReportsHome() {
  const w = useWorkspace();
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("reports.overview").title} />
      <div className="grid gap-4 sm:grid-cols-2">
        {(
          [
            "management.overview",
            "management.flow",
            "management.finance",
            "management.resources",
            "management.work",
            "management.saved",
          ] as const
        )
          .filter((key) => pageRegistry.isVisible(key, w.displayContext))
          .map((key) => (
            <Card key={key} className="gap-4">
              <CardHeader>
                <h2 className="font-semibold">{pageRegistry.get(key).title}</h2>
              </CardHeader>
              <CardContent>
                <Button asChild>
                  <WorkspaceLink href={pageRegistry.build(key)}>
                    Open Report
                  </WorkspaceLink>
                </Button>
              </CardContent>
            </Card>
          ))}
      </div>
    </PageLayout>
  );
}
function recordHref(row: FlowReportRow) {
  return row.kind === "appointment"
    ? pageRegistry.build("schedule.detail", { appointment: row.sourceId })
    : row.kind === "consultation"
      ? pageRegistry.build("clinical.detail", { consultation: row.sourceId })
      : pageRegistry.build("patient.appointments", { patient: row.patientId });
}
const helper = createColumnHelper<DataTableFeatures, FlowReportRow>();
export function PatientFlowReport() {
  const query = useSearchParams();
  const { context, w, sources } = useFlowReportSources();
  const initialRange = readReportRangeQuery(
    {
      from:
        query.getAll("from").length > 1
          ? query.getAll("from")
          : (query.get("from") ?? undefined),
      through:
        query.getAll("through").length > 1
          ? query.getAll("through")
          : (query.get("through") ?? undefined),
    },
    operatingDate,
  );
  const [range, setRange] = useState(initialRange.draft),
    [report, setReport] = useState<FlowReport>(),
    [cohort, setCohort] = useState<FlowCohort>(() =>
      readReportChoice<FlowCohort>(
        query,
        "cohort",
        flowCohortOptions.map((option) => option.value),
        "all",
      ),
    ),
    [error, setError] = useState(initialRange.error);
  const rows = report ? flowCohortRows(report, cohort) : [];
  const columns = helper.columns([
    helper.accessor("patientName", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={recordHref(row.original)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("kind", {
      header: "Record Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        ({
          appointment: "Appointment",
          attendance: "Attendance",
          consultation: "Consultation",
        })[getValue()],
    }),
    helper.accessor("timingText", {
      header: "Metric Date Basis",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("stateText", {
      header: "Source Context",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "management.flow",
    ["patientName", "kind", "timingText", "stateText"],
    ["kind", "stateText"],
  );
  const changed =
    report &&
    report.sourceFingerprint !== flowSourceFingerprint(context, sources);
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("management.flow").title}
        breadcrumbs={<PageBreadcrumbs pageKey="management.flow" />}
        actions={
          <SaveReportViewButton selection={{ kind: "flow", range, cohort }} />
        }
      />
      <ReportRangeForm
        range={range}
        onChange={setRange}
        onSubmit={(submittedRange) => {
          setRange(submittedRange);
          try {
            setReport(
              buildFlowReport(
                context,
                submittedRange,
                w.facility.timezone,
                sources,
                new Date().toISOString(),
              ),
            );
            setError("");
          } catch (e) {
            setError(validationMessage(e, "Unable To Run Report"));
          }
        }}
      />
      {error && <ErrorState title={error} />}
      {report && (
        <>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
            <span>
              {formatCivilDate(report.range.from)} –{" "}
              {formatCivilDate(report.range.through)}
            </span>
            <span>{report.timezone}</span>
            <span>
              Snapshot {formatInstant(report.generatedAt, report.timezone)}
            </span>
          </div>
          {(range.from !== report.range.from ||
            range.through !== report.range.through) && (
            <p role="status" className="text-sm text-muted-foreground">
              Date Selection Changed; Run Report To Apply
            </p>
          )}
          {changed && (
            <p role="status" className="text-sm text-muted-foreground">
              Source Records Changed; Run Report To Refresh
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {flowMetricDefinitions.map((metric) => (
              <MetricCard
                labelRows={2}
                key={metric.key}
                label={metric.label}
                value={flowCohortRows(report, metric.key).length}
                detail={
                  <div className="flex flex-wrap gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setCohort(metric.key)}
                    >
                      View Records
                    </Button>
                    <MetricDefinition
                      label={metric.label}
                      basis={metric.basis}
                      context="All Included Rows Must Link To A Patient In This Clinic. Each Card Uses Its Own Record Cohort, Not A Conversion Funnel."
                    />
                  </div>
                }
              />
            ))}
          </div>
          {(report.excludedLinks > 0 || report.invalidDates > 0) && (
            <p className="text-sm text-muted-foreground">
              Excluded Patient Links: {report.excludedLinks} · Unusable Metric
              Dates: {report.invalidDates}
            </p>
          )}
          <DataTable
            onResetFilters={() => setCohort("all")}
            activeFilterCount={Number(cohort !== "all")}
            filters={
              <div className="w-full sm:w-72">
                <SelectionChip
                  label="Included Records"
                  value={cohort}
                  options={flowCohortOptions}
                  onValueChange={(value) => setCohort(value as FlowCohort)}
                />
              </div>
            }
            columns={columns}
            data={rows}
            getRowId={(row) => row.id}
            rowLabel={(row) =>
              `${row.patientName} · ${row.kind === "appointment" ? "Appointment" : row.kind === "attendance" ? "Attendance" : "Consultation"} · ${row.timingText}`
            }
            view={view}
            onViewChange={onViewChange}
            labels={{
              patientName: "Patient",
              kind: "Record Type",
              timingText: "Metric Date Basis",
              stateText: "Source Context",
            }}
          />
        </>
      )}
    </PageLayout>
  );
}
