"use client";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { stockMovementRows } from "./queue-projection";
type Row = ReturnType<typeof stockMovementRows>[number];
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { stockStore } from "./local-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function StockMovementList() {
  const context = useLocalActionContext(),
    w = useWorkspace();
  const state = stockStore.useValue();
  const rows = stockMovementRows(
    state.movements,
    state.holdings,
    context,
    w.facility.timezone,
  );
  const columns = helper.columns([
    helper.accessor("product", {
      header: "Product Or Material",
      enableHiding: false,
      cell: ({ row, getValue }) =>
        row.original.holdingAvailable ? (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("stock.holdingMovements", {
              batch: row.original.record.holdingId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ) : (
          <span>{getValue()}</span>
        ),
    }),
    helper.accessor("location", {
      header: "Holding Location",
      enableGrouping: true,
    }),
    helper.accessor("direction", { header: "Direction", enableGrouping: true }),
    helper.accessor((r) => r.record.quantity, {
      id: "quantity",
      header: "Source Quantity",
      sortFn: (left, right) =>
        compareDecimalAmounts(
          left.original.record.quantity,
          right.original.record.quantity,
        ),
    }),
    helper.accessor((r) => r.record.unitText, {
      id: "unitText",
      header: "Source Unit",
    }),
    helper.accessor("purpose", {
      header: "Source Purpose",
      enableGrouping: true,
    }),
    helper.accessor((r) => r.record.sourceParty, {
      id: "sourceParty",
      header: "Source Party",
    }),
    helper.accessor((r) => r.record.sourceTimingText, {
      id: "sourceTimingText",
      header: "Source Timing",
    }),
    helper.accessor("reversal", {
      id: "reversesId",
      header: "Reverses Movement",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "stock.movements",
    [
      "product",
      "location",
      "direction",
      "quantity",
      "unitText",
      "purpose",
      "sourceParty",
      "sourceTimingText",
      "reversesId",
    ],
    ["location", "direction", "purpose"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("stock.movements").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Source Movement Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Outward Accounts"
          value={rows.filter((r) => r.record.direction === "out").length}
          labelRows={2}
        />
        <MetricCard
          label="Reversal Accounts"
          value={rows.filter((r) => r.record.reversesId).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${row.product} · ${row.direction} · ${row.record.quantity} ${row.record.unitText} · ${row.purpose}`
        }
        labels={{
          product: "Product Or Material",
          location: "Holding Location",
          direction: "Direction",
          quantity: "Source Quantity",
          unitText: "Source Unit",
          purpose: "Source Purpose",
          sourceParty: "Source Party",
          sourceTimingText: "Source Timing",
          reversesId: "Reverses Movement",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
