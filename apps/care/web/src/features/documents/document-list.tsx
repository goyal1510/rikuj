"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatInstant } from "@rikuj/values/instant";
import { documentStore, type LocalDocument } from "./local-repository";
import { patientStore } from "../patients/local-repository";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { pageRegistry } from "../../config/navigation";
const helper = createColumnHelper<DataTableFeatures, LocalDocument>();
export function DocumentList() {
  const w = useWorkspace();
  const state = documentStore.useValue();
  const patients = patientStore.useValue();
  const patientFor = (id: string) =>
    patients.patients.find(
      (row) =>
        row.publicId === id &&
        row.organizationId === w.organization.id &&
        row.facilityIds.includes(w.facility.id),
    );
  const [purposeFilter, setPurposeFilter] = useState("all");
  const allRows = state.documents.filter(
    (row) =>
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id &&
      patientFor(row.patientId),
  );
  const purposes = [...new Set(allRows.map((row) => row.purpose))].sort();
  const rows = allRows.filter(
    (row) =>
      purposeFilter === "all" || `purpose:${row.purpose}` === purposeFilter,
  );
  const columns = helper.columns([
    helper.accessor("name", {
      header: "File",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("records.document", {
            document: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => patientDisplayName(patientFor(row.patientId) ?? {}),
      {
        id: "patient",
        header: "Patient",
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={pageRegistry.build("patient.documents", {
              patient: row.original.patientId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("purpose", { header: "Purpose", enableGrouping: true }),
    helper.accessor("at", {
      header: "Received At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.display({
      id: "state",
      header: "State",
      cell: () => <StatusBadge tone="neutral">Received</StatusBadge>,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "records.documents",
    ["name", "patient", "purpose", "at", "state"],
    ["purpose"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("records.documents").title}
        actions={
          pageRegistry.isVisible("records.documentNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("records.documentNew")}>
                <ActionIcon intent="create" />
                Add Document
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Documents" value={allRows.length} />
        <MetricCard
          label="Patients"
          value={new Set(allRows.map((row) => row.patientId)).size}
        />
        <MetricCard label="Document Purposes" value={purposes.length} />
      </div>
      <DataTable
        activeFilterCount={Number(purposeFilter !== "all")}
        onResetFilters={() => setPurposeFilter("all")}
        filters={
          <div className="max-w-sm">
            <SelectionChip
              label="Document Purpose"
              value={purposeFilter}
              options={[
                { value: "all", label: "All Purposes" },
                ...purposes.map((value) => ({
                  value: `purpose:${value}`,
                  label: value,
                })),
              ]}
              onValueChange={setPurposeFilter}
            />
          </div>
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.name}
        labels={{
          name: "File",
          patient: "Patient",
          purpose: "Purpose",
          at: "Received At",
          state: "State",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
