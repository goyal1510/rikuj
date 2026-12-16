"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import {
  stockAvailabilityLabels,
  type StockHoldingView,
} from "@rikuj/care-contracts/stock-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import {
  stockStore,
  stockBalance,
  stockAvailability,
} from "./local-repository";
const helper = createColumnHelper<DataTableFeatures, StockHoldingView>();
export function StockList({ exceptions = false }: { exceptions?: boolean }) {
  const context = useLocalActionContext(),
    w = useWorkspace();
  const state = stockStore.useValue();
  const rows = state.holdings.filter(
    (row) =>
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId &&
      (!exceptions ||
        stockAvailability(row, state.conditions) !== "available" ||
        compareDecimalAmounts(stockBalance(row, state.movements), "0") < 0),
  );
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
    helper.accessor("sourceBatchReference", { header: "Source Batch" }),
    helper.accessor("locationText", {
      header: "Holding Location",
      enableGrouping: true,
    }),
    helper.accessor((row) => stockBalance(row, state.movements), {
      id: "balance",
      header: "Recorded Balance",
      sortFn: (left, right) =>
        compareDecimalAmounts(
          stockBalance(left.original, state.movements),
          stockBalance(right.original, state.movements),
        ),
      cell: ({ row, getValue }) => (
        <span
          className={
            compareDecimalAmounts(getValue(), "0") < 0
              ? "font-medium text-destructive"
              : undefined
          }
        >
          {getValue()} {row.original.unitText}
        </span>
      ),
    }),
    helper.accessor(
      (row) =>
        stockAvailabilityLabels[stockAvailability(row, state.conditions)],
      {
        id: "availability",
        header: "Source Availability",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge
            tone={
              getValue() === stockAvailabilityLabels.available
                ? "success"
                : getValue() === stockAvailabilityLabels.held
                  ? "warning"
                  : "neutral"
            }
          >
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
    helper.accessor("expiryOn", {
      header: "Source Expiry",
      cell: ({ row }) =>
        row.original.expiryOn
          ? formatCivilDate(row.original.expiryOn)
          : (row.original.expiryText ?? "Not Recorded"),
    }),
  ]);
  const page = exceptions ? "stock.expiry" : "stock.balance";
  const { view, onViewChange } = useScopedTableView(
    page,
    [
      "productDescription",
      "sourceBatchReference",
      "locationText",
      "balance",
      "availability",
      "expiryOn",
    ],
    ["locationText", "availability"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get(page).title}
        actions={
          pageRegistry.isVisible("stock.new", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("stock.new")}>
                <ActionIcon intent="record" />
                Record Stock Opening
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Holdings In View"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="On Source Hold"
          value={
            rows.filter(
              (r) => stockAvailability(r, state.conditions) === "held",
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Negative Recorded Balances"
          value={
            rows.filter(
              (r) =>
                compareDecimalAmounts(stockBalance(r, state.movements), "0") <
                0,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => `${row.productDescription} · ${row.locationText}`}
        labels={{
          productDescription: "Product Or Material",
          sourceBatchReference: "Source Batch",
          locationText: "Holding Location",
          balance: "Recorded Balance",
          availability: "Source Availability",
          expiryOn: "Source Expiry",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
