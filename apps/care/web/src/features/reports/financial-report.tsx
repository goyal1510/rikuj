"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { readReportChoice } from "@rikuj/care-contracts/saved-report-view";
import { SaveReportViewButton } from "./saved-view-form";
import {
  financialReportKinds,
  financialReportMetricDefinitions,
} from "@rikuj/care-contracts/reporting-view";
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
import { formatInstant } from "@rikuj/values/instant";
import {
  formatINRAmount,
  compareOptionalDecimalAmounts,
} from "@rikuj/values/decimal";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import {
  buildFinancialReport,
  financialReportCohortRows,
  financialMetricValue,
  financialReportFingerprint,
  type FinancialReportRow,
} from "./financial-projection";
import { MetricDefinition } from "./metric-definition";
import { useFinancialReportSources } from "./report-sources";
const helper = createColumnHelper<DataTableFeatures, FinancialReportRow>();
type Snapshot = ReturnType<typeof buildFinancialReport> & {
  generatedAt: string;
  fingerprint: string;
  timezone: string;
};
function href(row: FinancialReportRow) {
  switch (row.kind) {
    case "balance":
      return pageRegistry.build("patient.account", { patient: row.targetId });
    case "collection":
      return pageRegistry.build("finance.collection", {
        collection: row.targetId,
      });
    case "claim":
      return pageRegistry.build("finance.claim", { claim: row.targetId });
    case "refund":
      return pageRegistry.build("finance.refund", { refund: row.targetId });
    case "obligation":
      return pageRegistry.build("finance.payable", { payable: row.targetId });
    case "settlement":
      return pageRegistry.build("finance.settlementDetail", {
        settlement: row.targetId,
      });
  }
}
export function FinancialReport() {
  const query = useSearchParams();
  const { context, w, sources } = useFinancialReportSources();
  const [report, setReport] = useState<Snapshot>(),
    [kind, setKind] = useState<(typeof financialReportKinds)[number]["value"]>(
      () =>
        readReportChoice<(typeof financialReportKinds)[number]["value"]>(
          query,
          "kind",
          financialReportKinds.map((option) => option.value),
          "all",
        ),
    );
  const columns = helper.columns([
    helper.accessor("kind", {
      header: "Source Type",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={href(row.original)}
        >
          {
            financialReportKinds.find((option) => option.value === getValue())!
              .label
          }
        </WorkspaceLink>
      ),
    }),
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor("partyContext", {
      header: "Party Or Purpose",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("amount", {
      header: "Source Amount",
      sortFn: (a, b) =>
        (a.original.currency ?? "").localeCompare(b.original.currency ?? "") ||
        compareOptionalDecimalAmounts(a.original.amount, b.original.amount),
      cell: ({ row, getValue }) =>
        getValue() === undefined
          ? row.original.currency
            ? (row.original.kind === "balance"
                ? "Not Established · "
                : "Not Supplied · ") + row.original.currency
            : "Not Supplied"
          : getValue() + " " + row.original.currency,
    }),
    helper.accessor("amountBasis", {
      header: "Amount Meaning",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("latestActivity", {
      header: "Latest Source Context",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor("sourceTiming", {
      header: "Source Timing Or As-Of",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "management.finance",
    [
      "kind",
      "patientName",
      "partyContext",
      "amount",
      "amountBasis",
      "latestActivity",
      "sourceTiming",
    ],
    ["kind", "latestActivity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("management.finance").title}
        breadcrumbs={<PageBreadcrumbs pageKey="management.finance" />}
        actions={
          <div className="flex flex-wrap items-center gap-2">
            <Button
              onClick={() =>
                setReport({
                  ...buildFinancialReport(context, sources),
                  fingerprint: financialReportFingerprint(context, sources),
                  generatedAt: new Date().toISOString(),
                  timezone: w.facility.timezone,
                })
              }
            >
              <ActionIcon intent="run" />
              Run Report
            </Button>
            <SaveReportViewButton
              selection={{ kind: "finance", sourceKind: kind }}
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
          {report.fingerprint !==
            financialReportFingerprint(context, sources) && (
            <p role="status" className="text-sm text-muted-foreground">
              Financial Sources Changed; Run Report To Refresh
            </p>
          )}
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {financialReportMetricDefinitions.map((metric) => {
              const value = financialMetricValue(report, metric.key);
              return (
                <MetricCard
                  key={metric.key}
                  labelRows={2}
                  label={metric.label}
                  value={
                    typeof value === "number" ? (
                      value
                    ) : value === undefined ? (
                      <span aria-label="Balance Not Established">—</span>
                    ) : (
                      formatINRAmount(value)
                    )
                  }
                  detail={
                    <MetricDefinition
                      label={metric.label}
                      basis={metric.basis}
                    />
                  }
                />
              );
            })}
          </div>
          {report.excludedLinks > 0 && (
            <p className="text-sm text-muted-foreground">
              Unavailable Patient Links: {report.excludedLinks}
            </p>
          )}
          <DataTable
            onResetFilters={() => setKind("all")}
            activeFilterCount={Number(kind !== "all")}
            filters={
              <div className="w-full sm:w-72">
                <SelectionChip
                  label="Included Sources"
                  value={kind}
                  options={financialReportKinds}
                  onValueChange={(value) =>
                    setKind(
                      value as (typeof financialReportKinds)[number]["value"],
                    )
                  }
                />
              </div>
            }
            columns={columns}
            data={financialReportCohortRows(report.rows, kind)}
            getRowId={(row) => row.id}
            rowLabel={(row) =>
              `${row.patientName} · ${row.partyContext} · ${row.amountBasis}`
            }
            view={view}
            onViewChange={onViewChange}
            labels={{
              kind: "Source Type",
              patientName: "Patient",
              partyContext: "Party Or Purpose",
              amount: "Source Amount",
              amountBasis: "Amount Meaning",
              latestActivity: "Latest Source Context",
              sourceTiming: "Source Timing Or As-Of",
            }}
          />
        </>
      )}
    </PageLayout>
  );
}
