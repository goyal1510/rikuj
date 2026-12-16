"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import {
  stockReportMetricDefinitions,
  type StockReportCohort,
} from "@rikuj/care-contracts/reporting-view";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { readReportChoice } from "@rikuj/care-contracts/saved-report-view";
import { SaveReportViewButton } from "./saved-view-form";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { stockAvailabilityLabels } from "@rikuj/care-contracts/stock-view";
import { formatInstant } from "@rikuj/values/instant";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import {
  buildStockReportRows,
  stockReportFingerprint,
  stockReportCohortRows,
  type StockReportRow,
} from "./resource-projection";
import { MetricDefinition } from "./metric-definition";
import { useResourceReportSources } from "./report-sources";
const helper = createColumnHelper<DataTableFeatures, StockReportRow>();
type Snapshot = {
  rows: StockReportRow[];
  generatedAt: string;
  fingerprint: string;
  timezone: string;
};
const options = [
  { value: "all", label: "All Holdings" },
  { value: "held", label: "Held Or Availability Unknown" },
  { value: "negative", label: "Negative Recorded Balances" },
  { value: "calculation", label: "Unestablished Balances" },
] as const;
export function ResourceReport() {
  const query = useSearchParams();
  const { context, w, stock } = useResourceReportSources();
  const [report, setReport] = useState<Snapshot>(),
    [filter, setFilter] = useState<StockReportCohort>(() =>
      readReportChoice<StockReportCohort>(
        query,
        "cohort",
        stockReportMetricDefinitions.map((option) => option.key),
        "all",
      ),
    );
  const rows = report ? stockReportCohortRows(report.rows, filter) : [];
  const columns = helper.columns([
    helper.accessor("productDescription", {
      header: "Product Or Material",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("stock.batch", {
            batch: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("locationText", {
      header: "Holding Location",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("balance", {
      header: "Recorded Balance",
      sortFn: (a, b) =>
        a.original.unitText.localeCompare(b.original.unitText) ||
        compareOptionalDecimalAmounts(a.original.balance, b.original.balance),
      cell: ({ row, getValue }) =>
        getValue() === undefined
          ? "Not Established"
          : getValue() + " " + row.original.unitText,
    }),
    helper.accessor("availability", {
      header: "Source Availability",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "available"
              ? "success"
              : getValue() === "held"
                ? "warning"
                : "neutral"
          }
        >
          {stockAvailabilityLabels[getValue()]}
        </StatusBadge>
      ),
    }),
    helper.accessor("movementCount", { header: "Recorded Movements" }),
    helper.accessor(
      (row) =>
        row.calculationIssue
          ? "Calculation Needs Review"
          : "Within Supported Precision",
      { id: "review", header: "Balance Calculation" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "management.resources",
    [
      "productDescription",
      "locationText",
      "balance",
      "availability",
      "movementCount",
      "review",
    ],
    ["availability"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("management.resources").title}
        breadcrumbs={<PageBreadcrumbs pageKey="management.resources" />}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() =>
                setReport({
                  rows: buildStockReportRows(context, stock),
                  fingerprint: stockReportFingerprint(context, stock),
                  generatedAt: new Date().toISOString(),
                  timezone: w.facility.timezone,
                })
              }
            >
              <ActionIcon intent="run" />
              Run Report
            </Button>
            <SaveReportViewButton
              selection={{ kind: "resource", cohort: filter }}
            />
          </div>
        }
      />
      {report && (
        <>
          <p className="text-sm text-muted-foreground">
            Snapshot {formatInstant(report.generatedAt, report.timezone)} ·{" "}
            {report.timezone}
          </p>
          {report.fingerprint !== stockReportFingerprint(context, stock) && (
            <p role="status" className="text-sm text-muted-foreground">
              Stock Sources Changed; Run Report To Refresh
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stockReportMetricDefinitions.map((metric) => (
              <MetricCard
                labelRows={2}
                key={metric.key}
                label={metric.label}
                value={stockReportCohortRows(report.rows, metric.key).length}
                detail={
                  <div className="flex flex-wrap gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setFilter(metric.key)}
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
          <DataTable
            onResetFilters={() => setFilter("all")}
            activeFilterCount={Number(filter !== "all")}
            filters={
              <div className="w-full sm:w-72">
                <SelectionChip
                  label="Included Holdings"
                  value={filter}
                  options={options}
                  onValueChange={(value) =>
                    setFilter(value as StockReportCohort)
                  }
                />
              </div>
            }
            columns={columns}
            data={rows}
            getRowId={(row) => row.publicId}
            rowLabel={(row) =>
              `${row.productDescription} · ${row.locationText}`
            }
            view={view}
            onViewChange={onViewChange}
            labels={{
              productDescription: "Product Or Material",
              locationText: "Holding Location",
              balance: "Recorded Balance",
              availability: "Source Availability",
              movementCount: "Recorded Movements",
              review: "Balance Calculation",
            }}
          />
        </>
      )}
    </PageLayout>
  );
}
