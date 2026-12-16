"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import type { EstimateView } from "@rikuj/care-contracts/billing-preparation-view";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { MetricCard } from "@rikuj/ui/dashboard";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { estimateStore } from "./estimate-repository";
const helper = createColumnHelper<DataTableFeatures, EstimateView>();
export function EstimateList() {
  const context = useLocalActionContext();
  const state = estimateStore.useValue();
  const patients = patientStore.useValue();
  const w = useWorkspace();
  const rows = patientRecordsInScope(
    state.estimates,
    patients.patients,
    context,
  );
  const columns = helper.columns([
    helper.accessor(
      (row) => {
        const patient = patientInScope(
          patients.patients,
          row.patientId,
          context,
        );
        return patient ? patientDisplayName(patient) : "Patient Not Available";
      },
      { id: "patient", header: "Patient" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.title, {
      id: "title",
      header: "Estimate",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.estimate", {
            estimate: row.original.publicId,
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
    helper.accessor(
      (row) => {
        const data = row.versions.at(-1)!.data;
        return data.statedTotal !== undefined
          ? `${data.statedTotal} ${data.currency}`
          : `Not Established · ${data.currency}`;
      },
      {
        id: "total",
        header: "Stated Total",
        sortFn: (a, b) =>
          a.original.versions
            .at(-1)!
            .data.currency.localeCompare(
              b.original.versions.at(-1)!.data.currency,
            ) ||
          compareOptionalDecimalAmounts(
            a.original.versions.at(-1)!.data.statedTotal,
            b.original.versions.at(-1)!.data.statedTotal,
          ),
      },
    ),
    helper.accessor(
      (row) =>
        row.versions
          .at(-1)!
          .data.items.some((item) => item.lineAmount === undefined)
          ? "Unpriced Items"
          : "Stated Item Amounts",
      { id: "context", header: "Pricing Context", enableGrouping: true },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.currency, {
      id: "currency",
      header: "Currency",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.estimates",
    ["patient", "title", "version", "total", "context", "currency"],
    ["context", "currency"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.estimates").title}
        actions={
          pageRegistry.isVisible("finance.estimateNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.estimateNew")}>
                <ActionIcon intent="create" />
                New Estimate
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Estimates" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Unpriced Items"
          value={
            rows.filter((r) =>
              r.versions
                .at(-1)!
                .data.items.some((i) => i.lineAmount === undefined),
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="With Stated Total"
          value={
            rows.filter(
              (r) => r.versions.at(-1)!.data.statedTotal !== undefined,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.data.title}
        labels={{
          currency: "Currency",
          patient: "Patient",
          title: "Estimate",
          version: "Version",
          total: "Stated Total",
          context: "Pricing Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
