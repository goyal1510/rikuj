"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { pharmacyReturnRows } from "./queue-projection";
type Row = ReturnType<typeof pharmacyReturnRows>[number];
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { supplyStore } from "./supply-repository";
import { supplyReturnStore } from "./return-repository";
const helper = createColumnHelper<DataTableFeatures, Row>();
export function SupplyReturnList() {
  const context = useLocalActionContext(),
    w = useWorkspace();
  const state = supplyReturnStore.useValue();
  const supply = supplyStore.useValue();
  patientStore.useValue();
  const rows = pharmacyReturnRows(
    state.requests,
    supply.supplies,
    context,
    (id) => {
      const patient = patientRepository.get(context, id);
      return patient ? patientDisplayName(patient) : undefined;
    },
  );
  const columns = helper.columns([
    helper.accessor("patient", {
      header: "Patient",
      enableHiding: false,
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("pharmacy.returnDetail", {
            return: row.original.record.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((r) => r.supply.suppliedDescription, {
      id: "supply",
      header: "Original Supply",
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="text-primary hover:underline"
          href={pageRegistry.build("pharmacy.detail", {
            supply: row.original.supply.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => `${row.record.requestedQuantity} ${row.record.requestedUnit}`,
      {
        id: "requested",
        header: "Requested Return",
      },
    ),
    helper.accessor(
      (row) =>
        row.record.receipt
          ? `${row.record.receipt.receivedQuantity} ${row.record.receipt.receivedUnit}`
          : "None Recorded",
      { id: "received", header: "Recorded Receipt" },
    ),
    helper.accessor(
      (row) => (row.record.receipt ? "Receipt Recorded" : "Request Recorded"),
      {
        id: "state",
        header: "State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge
            tone={getValue() === "Receipt Recorded" ? "success" : "neutral"}
          >
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "pharmacy.returns",
    ["patient", "supply", "requested", "received", "state"],
    ["patient", "state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("pharmacy.returns").title}
        actions={
          pageRegistry.isVisible("pharmacy.returnNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("pharmacy.returnNew")}>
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
          label="Receipt Accounts"
          value={rows.filter((r) => r.record.receipt).length}
          labelRows={2}
        />
        <MetricCard
          label="Without Recorded Receipt"
          value={rows.filter((r) => !r.record.receipt).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.record.publicId}
        rowLabel={(row) =>
          formatRecordedLabel(
            `${row.patient} · ${row.supply.suppliedDescription} · ${row.record.requestedQuantity} ${row.record.requestedUnit}`,
            row.record.recordedAt,
            w.facility.timezone,
          )
        }
        labels={{
          patient: "Patient",
          supply: "Original Supply",
          requested: "Requested Return",
          received: "Recorded Receipt",
          state: "State",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
