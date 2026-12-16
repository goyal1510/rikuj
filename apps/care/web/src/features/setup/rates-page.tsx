"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import type { TariffView } from "@rikuj/care-contracts/tariff-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useLocalActionContext } from "../local/use-action-context";
import { useScopedTableView } from "../workspace/use-table-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { inLocalScope } from "../local/action-context";
import { pageRegistry } from "../../config/navigation";
import { tariffStore } from "./tariff-repository";
const helper = createColumnHelper<DataTableFeatures, TariffView>();
const columns = helper.columns([
  helper.accessor((row) => row.versions.at(-1)!.name, {
    id: "name",
    header: "Name",
    enableHiding: false,
    cell: ({ row, getValue }) => (
      <WorkspaceLink
        className="font-medium text-primary hover:underline"
        href={pageRegistry.build("admin.rateDetail", {
          tariff: row.original.publicId,
        })}
      >
        {getValue()}
      </WorkspaceLink>
    ),
  }),
  helper.accessor((row) => row.versions.at(-1)!.version, {
    id: "version",
    header: "Version",
  }),
  helper.accessor((row) => row.versions.at(-1)!.effectiveFrom, {
    id: "start",
    header: "Starts From",
    cell: ({ getValue }) => formatCivilDate(getValue()),
  }),
  helper.accessor((row) => row.versions.at(-1)!.items.length, {
    id: "items",
    header: "Rate Items",
  }),
  helper.accessor((row) => row.versions.at(-1)!.state, {
    id: "state",
    header: "State",
    enableGrouping: true,
    cell: ({ getValue }) => (
      <StatusBadge tone={getValue() === "supplied" ? "neutral" : "warning"}>
        {getValue() === "supplied" ? "Supplied Version" : "Draft"}
      </StatusBadge>
    ),
  }),
]);
export function RatesPage() {
  const context = useLocalActionContext();
  const state = tariffStore.useValue();
  const rows = state.tariffs.filter((tariff) => inLocalScope(tariff, context));
  const { view, onViewChange } = useScopedTableView(
    "admin.rates",
    ["name", "version", "start", "items", "state"],
    ["state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("admin.rates").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("admin.rateNew")}>
              <ActionIcon intent="create" />
              Add Tariff
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard label="Tariff Records" value={rows.length} labelRows={2} />
        <MetricCard
          label="Latest Version Is Draft"
          value={
            rows.filter((row) => row.versions.at(-1)!.state === "draft").length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.name}
        labels={{
          name: "Name",
          version: "Version",
          start: "Starts From",
          items: "Rate Items",
          state: "State",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
