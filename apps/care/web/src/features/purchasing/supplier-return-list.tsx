"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { supplierReturnRows } from "./queue-projection";
type Row = ReturnType<typeof supplierReturnRows>[number];
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { goodsReceiptStore } from "./receipt-repository";
import {
  supplierReturnStore,
  supplierReturnContext,
  supplierReturnExceptions,
} from "./supplier-return-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function SupplierReturnList() {
  const context = useLocalActionContext();
  const state = supplierReturnStore.useValue();
  const deliveries = goodsReceiptStore.useValue();
  const w = useWorkspace();
  const rows = supplierReturnRows(
    state.returns,
    deliveries.deliveries,
    context,
  );
  const columns = helper.columns([
    helper.accessor("delivery", {
      header: "Original Delivery",
      cell: ({ row, getValue }) =>
        row.original.receipt ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={pageRegistry.build("purchase.receiptDetail", {
              receipt: row.original.record.receiptId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ) : (
          getValue()
        ),
    }),
    helper.accessor((r) => r.record.requestedDestination, {
      id: "requestedDestination",
      header: "Proposed Destination",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("purchase.returnDetail", {
            supplierReturn: row.original.record.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => `${row.record.requestedQuantity} ${row.record.requestedUnit}`,
      {
        id: "quantity",
        header: "Requested Quantity",
      },
    ),
    helper.accessor((r) => supplierReturnContext(r.record), {
      id: "context",
      header: "Recorded Context",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        supplierReturnExceptions(row.record, row.receipt).join(" · ") ||
        "No Recorded Quantity Exception",
      { id: "exceptions", header: "Review Context" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "purchase.returns",
    ["delivery", "requestedDestination", "quantity", "context", "exceptions"],
    ["requestedDestination", "context"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("purchase.returns").title}
        actions={
          pageRegistry.isVisible("purchase.returnNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("purchase.returnNew")}>
                <ActionIcon intent="record" />
                Record Return Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Return Requests" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Source Handover"
          value={rows.filter((r) => r.record.handover).length}
          labelRows={2}
        />
        <MetricCard
          label="With Supplier Receipt"
          value={rows.filter((r) => r.record.supplierReceipt).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${row.record.requestedDestination} · ${row.record.requestedQuantity} ${row.record.requestedUnit} · ${row.delivery}`
        }
        labels={{
          delivery: "Original Delivery",
          requestedDestination: "Proposed Destination",
          quantity: "Requested Quantity",
          context: "Recorded Context",
          exceptions: "Review Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
