"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useMemo, useState } from "react";
import type {
  DirectoryEntry,
  DirectoryKind,
} from "@rikuj/care-contracts/directory-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { Button } from "@rikuj/ui/button";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { directoryStore } from "./local-repository";
import {
  getDirectoryDefinition,
  directorySummaryFields,
  entryClassification,
} from "./definition";
import { pageRegistry } from "../../config/navigation";
const helper = createColumnHelper<DataTableFeatures, DirectoryEntry>();
export function DirectoryList({ kind }: { kind: DirectoryKind }) {
  const w = useWorkspace();
  const state = directoryStore.useValue();
  const [status, setStatus] = useState("all");
  const definition = getDirectoryDefinition(kind);
  const fields = directorySummaryFields[kind];
  const { view, onViewChange } = useScopedTableView(
    definition.pageKey,
    ["name", "classification", ...fields.map((field) => field.name), "status"],
    ["classification", "status"],
  );
  const rows = state.entries.filter(
    (entry) =>
      entry.kind === kind &&
      entry.organizationId === w.organization.id &&
      entry.facilityIds.includes(w.facility.id) &&
      (status === "all" || entry.status === status),
  );
  const columns = useMemo(
    () =>
      helper.columns([
        helper.accessor("name", {
          header: "Name",
          enableHiding: false,
          cell: ({ row }) => (
            <WorkspaceLink
              className="font-medium hover:underline"
              href={pageRegistry.build("directory.detail", {
                kind: row.original.kind,
                entry: row.original.publicId,
              })}
            >
              {row.original.name}
            </WorkspaceLink>
          ),
        }),
        helper.accessor(entryClassification, {
          id: "classification",
          header: "Type",
          enableGrouping: true,
        }),
        ...fields.map((field) =>
          helper.accessor(
            (row) =>
              String(
                (row as unknown as Record<string, unknown>)[field.name] ??
                  "Not Recorded",
              ),
            {
              id: field.name,
              header: field.label,
              cell: ({ getValue }) =>
                field.name === "effectiveFrom" && getValue() !== "Not Recorded"
                  ? formatCivilDate(getValue())
                  : getValue(),
            },
          ),
        ),
        helper.accessor("status", {
          header: "Status",
          enableGrouping: true,
          cell: ({ getValue }) => (
            <StatusBadge tone={getValue() === "active" ? "success" : "neutral"}>
              {getValue() === "active" ? "Active" : "Inactive"}
            </StatusBadge>
          ),
        }),
      ]),
    [fields],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={definition.title}
        actions={
          w.profile.id === "administrator" && kind !== "facilities" ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("directory.new", { kind })}
              >
                <ActionIcon intent="create" />
                Add Entry
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Name",
          classification: "Type",
          ...Object.fromEntries(
            fields.map((field) => [field.name, field.label]),
          ),
          status: "Status",
        }}
        onResetFilters={() => {
          setStatus("all");
        }}
        activeFilterCount={Number(status !== "all")}
        filters={
          <SelectionChip
            label="Directory Status"
            value={status}
            options={[
              { value: "all", label: "All Statuses" },
              { value: "active", label: "Active" },
              { value: "inactive", label: "Inactive" },
            ]}
            onValueChange={setStatus}
          />
        }
      />
    </PageLayout>
  );
}
