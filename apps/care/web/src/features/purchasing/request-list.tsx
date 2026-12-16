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
import { purchaseRequestRows } from "./queue-projection";
type Row = ReturnType<typeof purchaseRequestRows>[number];
import { formatCivilDate } from "@rikuj/values/civil-date";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { purchaseRequestStore } from "./request-repository";
import { purchaseRequestLabel } from "./request-presentation";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function PurchaseRequestList() {
  const context = useLocalActionContext();
  const state = purchaseRequestStore.useValue();
  const orders = purchaseOrderStore.useValue(),
    w = useWorkspace();
  const rows = purchaseRequestRows(state.requests, orders.orders, context);
  const columns = helper.columns([
    helper.accessor(
      (r) => r.record.items.map((item) => item.description).join(" · "),
      {
        id: "requestedWork",
        header: "Requested Work",
        enableHiding: false,
        cell: ({ row }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("purchase.requestDetail", {
              request: row.original.record.publicId,
            })}
          >
            {purchaseRequestLabel(row.original.record)}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor((r) => r.record.requestingFunction, {
      id: "requestingFunction",
      header: "Requesting Function",
      enableGrouping: true,
    }),
    helper.accessor((r) => r.record.destinationText, {
      id: "destinationText",
      header: "Required Location",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.record.items.length, {
      id: "items",
      header: "Requested Items",
    }),
    helper.accessor((r) => r.record.neededOn, {
      id: "neededOn",
      header: "Needed On",
      cell: ({ getValue }) =>
        getValue() ? formatCivilDate(getValue()!) : "Not Stated",
    }),
    helper.accessor("linkedVersions", { header: "Linked Versions" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "purchase.requests",
    [
      "requestedWork",
      "requestingFunction",
      "destinationText",
      "items",
      "neededOn",
      "linkedVersions",
    ],
    ["requestingFunction", "destinationText"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("purchase.requests").title}
        actions={
          pageRegistry.isVisible("purchase.requestNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("purchase.requestNew")}>
                <ActionIcon intent="request" />
                New Purchase Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Request Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Linked Versions"
          value={rows.filter((r) => r.linkedVersions > 0).length}
          labelRows={2}
        />
        <MetricCard
          label="Needed Date Not Stated"
          value={rows.filter((r) => !r.record.neededOn).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          `${purchaseRequestLabel(row.record)} · ${row.record.destinationText}`
        }
        labels={{
          requestedWork: "Requested Work",
          linkedVersions: "Linked Versions",
          requestingFunction: "Requesting Function",
          destinationText: "Required Location",
          items: "Requested Items",
          neededOn: "Needed On",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
