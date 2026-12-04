"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  flowMetricDefinitions,
  reportRangeSchema,
  stockReportMetricDefinitions,
  workReportMetricDefinitions,
  financialReportMetricDefinitions,
} from "@rikuj/care-contracts/reporting-view";
import type { ReportSelection } from "@rikuj/care-contracts/saved-report-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { formatINRAmount } from "@rikuj/values/decimal";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { operatingDate } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  useFlowReportSources,
  useFinancialReportSources,
  useResourceReportSources,
  useWorkReportSources,
} from "./report-sources";
import { buildFlowReport, flowCohortRows } from "./flow-projection";
import {
  buildFinancialReport,
  financialMetricValue,
} from "./financial-projection";
import {
  buildStockReportRows,
  stockReportCohortRows,
} from "./resource-projection";
import { buildWorkReportRows, workReportCohortRows } from "./work-projection";
import { savedReportHref } from "./saved-view-link";
import { MetricDefinition } from "./metric-definition";
import { ReportRangeForm } from "./report-range-form";
import {
  readReportRangeQuery,
  overviewRangeHref,
  type ReportRangeQuery,
} from "./report-range-query";
import { ErrorState } from "@rikuj/ui/page-state";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
function OverviewMetrics({
  rows,
}: {
  rows: readonly {
    key: string;
    label: string;
    basis: string;
    value: ReactNode;
    selection?: ReportSelection;
  }[];
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {rows.map((metric) => (
        <MetricCard
          key={metric.key}
          label={metric.label}
          labelRows={2}
          value={
            metric.selection ? (
              <WorkspaceLink
                className="rounded-sm hover:underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-ring"
                href={savedReportHref(metric.selection)}
              >
                {metric.value}
                <span className="sr-only"> {metric.label} — Open Report</span>
              </WorkspaceLink>
            ) : (
              metric.value
            )
          }
          detail={
            <MetricDefinition label={metric.label} basis={metric.basis} />
          }
        />
      ))}
    </div>
  );
}
function OverviewGroup({
  title,
  selection,
  children,
}: {
  title: string;
  selection?: ReportSelection;
  children: ReactNode;
}) {
  return (
    <FormSection title={title}>
      {children}
      {selection && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={savedReportHref(selection)}>
              Open Report
            </WorkspaceLink>
          </Button>
        </div>
      )}
    </FormSection>
  );
}
function FlowOverview({ initialRange }: { initialRange: ReportRangeQuery }) {
  const { context, w, sources } = useFlowReportSources();
  const router = useRouter();
  const initial = readReportRangeQuery(initialRange, operatingDate);
  const [draft, setDraft] = useState(initial.draft);
  const [range, setRange] = useState(initial.range);
  const [error, setError] = useState(initial.error);
  const report = range
    ? buildFlowReport(
        context,
        range,
        w.facility.timezone,
        sources,
        new Date().toISOString(),
      )
    : undefined;
  return (
    <OverviewGroup
      title="Patient Flow"
      selection={range ? { kind: "flow", range, cohort: "all" } : undefined}
    >
      <ReportRangeForm
        range={draft}
        onChange={setDraft}
        submitLabel="Apply Range"
        onSubmit={(selection) => {
          setDraft(selection);
          try {
            const valid = reportRangeSchema.parse(selection);
            setRange(valid);
            setError("");
            router.replace(overviewRangeHref(valid), { scroll: false });
          } catch (e) {
            setError(validationMessage(e, "Unable To Apply Date Range"));
          }
        }}
      />
      {error && <ErrorState title={error} />}
      <p className="text-sm text-muted-foreground">{w.facility.timezone}</p>
      {range &&
        (draft.from !== range.from || draft.through !== range.through) && (
          <p role="status" className="text-sm text-muted-foreground">
            Showing {formatCivilDate(range.from)} –{" "}
            {formatCivilDate(range.through)}; Apply Range To Use Selection
          </p>
        )}
      {report && (
        <>
          <OverviewMetrics
            rows={flowMetricDefinitions.map((metric) => ({
              ...metric,
              value: flowCohortRows(report, metric.key).length,
              selection: {
                kind: "flow",
                range: report.range,
                cohort: metric.key,
              } satisfies ReportSelection,
            }))}
          />
          {(report.excludedLinks > 0 || report.invalidDates > 0) && (
            <p className="text-sm text-muted-foreground">
              Excluded Patient Links: {report.excludedLinks} · Unusable Metric
              Dates: {report.invalidDates}
            </p>
          )}
        </>
      )}
    </OverviewGroup>
  );
}

function WorkOverview() {
  const { context, sources } = useWorkReportSources();
  const report = buildWorkReportRows(context, sources);
  return (
    <OverviewGroup
      title="Current Work Backlog"
      selection={{ kind: "work", cohort: "all" }}
    >
      <OverviewMetrics
        rows={workReportMetricDefinitions.map((metric) => ({
          ...metric,
          value: workReportCohortRows(report.rows, metric.key).length,
          selection: {
            kind: "work",
            cohort: metric.key,
          } satisfies ReportSelection,
        }))}
      />
      {report.excludedLinks > 0 && (
        <p className="text-sm text-muted-foreground">
          Unavailable Patient Links: {report.excludedLinks}
        </p>
      )}
    </OverviewGroup>
  );
}
function ResourceOverview() {
  const { context, stock } = useResourceReportSources();
  const rows = buildStockReportRows(context, stock);
  return (
    <OverviewGroup
      title="Current Stock Overview"
      selection={{ kind: "resource", cohort: "all" }}
    >
      <OverviewMetrics
        rows={stockReportMetricDefinitions.map((metric) => ({
          ...metric,
          value: stockReportCohortRows(rows, metric.key).length,
          selection: {
            kind: "resource",
            cohort: metric.key,
          } satisfies ReportSelection,
        }))}
      />
    </OverviewGroup>
  );
}
function FinancialOverview() {
  const { context, sources } = useFinancialReportSources();
  const report = buildFinancialReport(context, sources);
  return (
    <OverviewGroup
      title="Current Financial Sources"
      selection={{ kind: "finance", sourceKind: "all" }}
    >
      <OverviewMetrics
        rows={financialReportMetricDefinitions.map((metric) => {
          const value = financialMetricValue(report, metric.key);
          return {
            ...metric,
            selection: {
              kind: "finance",
              sourceKind: metric.key === "reports" ? "reports" : "balance",
            } satisfies ReportSelection,
            value:
              typeof value === "number" ? (
                value
              ) : value === undefined ? (
                <span aria-label="Balance Not Established">—</span>
              ) : (
                formatINRAmount(value)
              ),
          };
        })}
      />
      {report.excludedLinks > 0 && (
        <p className="text-sm text-muted-foreground">
          Unavailable Patient Links: {report.excludedLinks}
        </p>
      )}
    </OverviewGroup>
  );
}
export function ManagementOverview({
  initialRange = {},
}: {
  initialRange?: ReportRangeQuery;
}) {
  const w = useWorkspace();
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("management.overview").title} />
      <div className="grid items-start gap-6 xl:grid-cols-2">
        {pageRegistry.isVisible("management.flow", w.displayContext) && (
          <FlowOverview initialRange={initialRange} />
        )}
        {pageRegistry.isVisible("management.work", w.displayContext) && (
          <WorkOverview />
        )}
        {pageRegistry.isVisible("management.resources", w.displayContext) && (
          <ResourceOverview />
        )}
        {pageRegistry.isVisible("management.finance", w.displayContext) && (
          <FinancialOverview />
        )}
      </div>
    </PageLayout>
  );
}
