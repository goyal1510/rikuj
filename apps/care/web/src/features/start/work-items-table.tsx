"use client";
import type { ReactNode } from "react";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import type { WorkReportRow } from "../reports/work-projection";
const helper = createColumnHelper<DataTableFeatures, WorkReportRow>();
export function WorkItemsTable({
  rows,
  viewKey,
  filters,
}: {
  rows: WorkReportRow[];
  viewKey: "management.work" | "start.team";
  filters?: ReactNode;
}) {
  const columns = helper.columns([
    helper.accessor("kind", {
      header: "Record Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        getValue() === "followup" ? "Follow-Up" : "Request Conversation",
    }),
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor("title", {
      header: "Recorded Work",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={
            row.original.kind === "followup"
              ? pageRegistry.build("clinical.followUpDetail", {
                  followup: row.original.sourceId,
                })
              : pageRegistry.build("records.request", {
                  request: row.original.sourceId,
                })
          }
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) =>
        profiles.find((profile) => profile.id === row.ownerId)?.name ??
        "Recorded Owner Unavailable",
      { id: "owner", header: "Recorded Owner", enableGrouping: true },
    ),
    helper.accessor("stateLabel", {
      header: "Recorded State",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge
          tone={
            row.original.state === "deferred"
              ? "warning"
              : row.original.state === "resolved"
                ? "success"
                : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor("intendedOn", {
      header: "Stated Intended Date",
      cell: ({ getValue }) =>
        getValue() ? formatCivilDate(getValue()!) : "Not Stated",
    }),
    helper.accessor("revision", { header: "Captured Revision" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    viewKey,
    [
      "kind",
      "patientName",
      "title",
      "owner",
      "stateLabel",
      "intendedOn",
      "revision",
    ],
    ["kind", "owner", "stateLabel"],
  );
  return (
    <DataTable
      filters={filters}
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      rowLabel={(row) => `${row.patientName} · ${row.title}`}
      view={view}
      onViewChange={onViewChange}
      labels={{
        kind: "Record Type",
        patientName: "Patient",
        title: "Recorded Work",
        owner: "Recorded Owner",
        stateLabel: "Recorded State",
        intendedOn: "Stated Intended Date",
        revision: "Captured Revision",
      }}
    />
  );
}
