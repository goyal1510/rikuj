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
import { purchaseOrderStore } from "./order-repository";
import { goodsReceiptRows } from "./queue-projection";
type Row = ReturnType<typeof goodsReceiptRows>[number];
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { goodsReceiptStore, receiptExceptions } from "./receipt-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function GoodsReceiptList() {
  const context = useLocalActionContext();
  const state = goodsReceiptStore.useValue();
  const orders = purchaseOrderStore.useValue(),
    w = useWorkspace();
  const rows = goodsReceiptRows(state.deliveries, orders.orders, context);
  const columns = helper.columns([
    helper.accessor("orderLabel", {
      id: "sourceOrder",
      header: "Source Order",
      enableGrouping: true,
      cell: ({ row, getValue }) =>
        row.original.order ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={pageRegistry.build("purchase.version", {
              order: row.original.record.orderId,
              version: String(row.original.record.orderVersion),
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ) : (
          getValue()
        ),
    }),
    helper.accessor((r) => r.record.deliveredDescription, {
      id: "deliveredDescription",
      header: "Delivered Item",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("purchase.receiptDetail", {
            receipt: row.original.record.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (r) => `${r.record.deliveredQuantity} ${r.record.deliveredUnit}`,
      {
        id: "deliveredQuantity",
        header: "Delivered Quantity",
        sortFn: (left, right) =>
          left.original.record.deliveredUnit ===
          right.original.record.deliveredUnit
            ? compareDecimalAmounts(
                left.original.record.deliveredQuantity,
                right.original.record.deliveredQuantity,
              )
            : left.original.record.deliveredUnit.localeCompare(
                right.original.record.deliveredUnit,
              ),
      },
    ),

    helper.accessor("context", {
      header: "Acceptance Context",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        receiptExceptions(row.record).join(" · ") ||
        "No Recorded Quantity Exception",
      {
        id: "exceptions",
        header: "Review Context",
      },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "purchase.receipts",
    [
      "sourceOrder",
      "deliveredDescription",
      "deliveredQuantity",
      "context",
      "exceptions",
    ],
    ["context", "sourceOrder"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("purchase.receipts").title}
        actions={
          pageRegistry.isVisible("purchase.receiptNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("purchase.receiptNew")}>
                <ActionIcon intent="record" />
                Record Delivery
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Delivery Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Source Acceptance"
          value={rows.filter((r) => r.record.acceptance).length}
          labelRows={2}
        />
        <MetricCard
          label="Quantity Review Accounts"
          value={
            rows.filter((r) => receiptExceptions(r.record).length > 0).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${row.record.deliveredDescription} · ${row.record.deliveredQuantity} ${row.record.deliveredUnit} · ${row.orderLabel}`
        }
        labels={{
          sourceOrder: "Source Order",
          deliveredDescription: "Delivered Item",
          deliveredQuantity: "Delivered Quantity",
          context: "Acceptance Context",
          exceptions: "Review Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
