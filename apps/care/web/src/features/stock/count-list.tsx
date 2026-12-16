"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { stockCountRows } from "./queue-projection";
type Row = ReturnType<typeof stockCountRows>[number];
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { stockStore } from "./local-repository";
import { stockCountStore, countDifference } from "./count-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function StockCountList() {
  const context = useLocalActionContext(),
    w = useWorkspace();
  const state = stockCountStore.useValue();
  const stock = stockStore.useValue();
  const rows = stockCountRows(state.counts, stock.holdings, context);
  const columns = helper.columns([
    helper.accessor("product", {
      header: "Product Or Material",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("stock.countDetail", {
            count: row.original.record.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("location", {
      header: "Holding Location",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) => `${row.record.countedQuantity} ${row.record.countedUnit}`,
      {
        id: "count",
        header: "Source Count",
        sortFn: (a, b) =>
          a.original.record.countedUnit === b.original.record.countedUnit
            ? compareDecimalAmounts(
                a.original.record.countedQuantity,
                b.original.record.countedQuantity,
              )
            : a.original.record.countedUnit.localeCompare(
                b.original.record.countedUnit,
              ),
      },
    ),
    helper.accessor(
      (row) =>
        row.record.comparison.quantity !== undefined
          ? `${row.record.comparison.quantity} ${row.record.comparison.unitText}`
          : "Not Calculated",
      { id: "comparison", header: "Captured Balance" },
    ),
    helper.accessor((row) => countDifference(row.record).label, {
      id: "difference",
      header: "Count Difference",
    }),
    helper.accessor("history", {
      id: "context",
      header: "History Context",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "stock.counts",
    ["product", "location", "count", "comparison", "difference", "context"],
    ["location", "context"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("stock.counts").title}
        actions={
          pageRegistry.isVisible("stock.countNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("stock.countNew")}>
                <ActionIcon intent="record" />
                Record Stock Count
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Count Accounts" value={rows.length} labelRows={2} />
        <MetricCard
          label="Earlier Corrected Accounts"
          value={
            rows.filter((r) => r.history === "Has Corrected Source").length
          }
          labelRows={2}
        />
        <MetricCard
          label="Comparable Accounts"
          value={
            rows.filter((r) => countDifference(r.record).quantity !== undefined)
              .length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${row.product} · ${row.record.countedQuantity} ${row.record.countedUnit} · ${row.history}`
        }
        labels={{
          product: "Product Or Material",
          location: "Holding Location",
          count: "Source Count",
          comparison: "Captured Balance",
          difference: "Count Difference",
          context: "History Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
