"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import {
  investigationReportRows,
  investigationSourceLabel,
} from "./report-projection";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { MetricCard } from "@rikuj/ui/dashboard";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { diagnosticsStore } from "./local-repository";
type ResultRow = ReturnType<typeof investigationReportRows>[number];
const helper = createColumnHelper<DataTableFeatures, ResultRow>();
export function ResultsQueue() {
  const w = useWorkspace();
  const state = diagnosticsStore.useValue();
  const patients = patientStore.useValue();
  const rows = investigationReportRows(state.requests, patients.patients, {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
  }).filter((row) => !row.review);
  const columns = helper.columns([
    helper.accessor("patient", { header: "Patient" }),
    helper.accessor("item", {
      header: "Investigation",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.reportReview", {
            request: row.original.requestId,
            item: row.original.itemId,
            version: String(row.original.version),
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("version", { header: investigationReceiptLabels.version }),
    helper.accessor(investigationSourceLabel, {
      id: "sourceReference",
      header: investigationReceiptLabels.sourceReference,
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("receivedAt", {
      header: "Received At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "clinical.results",
    ["patient", "item", "version", "sourceReference", "receivedAt"],
    ["item"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("clinical.results").title} />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Report Receipts Awaiting Review"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Patients"
          value={new Set(rows.map((row) => row.patientId)).size}
          labelRows={2}
        />
        <MetricCard
          label="Investigation Items"
          value={
            new Set(rows.map((row) => `${row.requestId}/${row.itemId}`)).size
          }
          labelRows={2}
        />
        <MetricCard
          label="Later Receipts For Item"
          value={rows.filter((row) => row.version > 1).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        rowLabel={(row) =>
          `${row.patient} ${row.item} ${investigationReceiptLabels.version} ${row.version}`
        }
        labels={{
          patient: "Patient",
          item: "Investigation",
          version: investigationReceiptLabels.version,
          sourceReference: investigationReceiptLabels.sourceReference,
          receivedAt: "Received At",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
