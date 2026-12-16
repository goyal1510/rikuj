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
import { purchaseOrderRows } from "./queue-projection";
type Row = ReturnType<typeof purchaseOrderRows>[number];
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { purchaseOrderStore } from "./order-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function PurchaseOrderList() {
  const context = useLocalActionContext();
  const state = purchaseOrderStore.useValue();
  const w = useWorkspace();
  const rows = purchaseOrderRows(state.orders, context);
  const columns = helper.columns([
    helper.accessor((row) => row.current.supplierName, {
      id: "supplier",
      header: "Supplier",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("purchase.order", {
            order: row.original.record.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.current.deliveryLocation, {
      id: "location",
      header: "Delivery Location",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.current.version, {
      id: "version",
      header: "Version",
    }),
    helper.accessor("context", {
      header: "Current Version Context",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.current.items.length, {
      id: "items",
      header: "Order Lines",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "purchase.orders",
    ["supplier", "location", "version", "context", "items"],
    ["supplier", "context", "location"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("purchase.orders").title}
        actions={
          pageRegistry.isVisible("purchase.new", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("purchase.new")}>
                <ActionIcon intent="create" />
                New Order
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Order Accounts" value={rows.length} labelRows={2} />
        <MetricCard
          label="Current Issue Not Recorded"
          value={rows.filter((r) => !r.current.sourceIssue).length}
          labelRows={2}
        />
        <MetricCard
          label="With Source Issue History"
          value={rows.filter((r) => r.sourceIssueVersions > 0).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${row.current.supplierName} · Version ${row.current.version} · ${row.current.deliveryLocation}`
        }
        labels={{
          supplier: "Supplier",
          location: "Delivery Location",
          version: "Version",
          context: "Current Version Context",
          items: "Order Lines",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
