"use client";
import type { ReactNode } from "react";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
  type TableFilterActions,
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
  filterActions,
  activeFilterCount,
  onResetFilters,
  revisionLabel = "Captured Revision",
}: {
  rows: WorkReportRow[];
  viewKey: "management.work" | "start.team";
  filters?: ReactNode;
  filterActions?: TableFilterActions;
  activeFilterCount?: number;
  onResetFilters?: () => void;
  revisionLabel?: string;
}) {
  const teamView = viewKey === "start.team";
  const labels = {
    kind: teamView ? "Work Type" : "Record Type",
    patientName: "Patient",
    title: teamView ? "Work" : "Recorded Work",
    owner: teamView ? "Owner" : "Recorded Owner",
    stateLabel: teamView ? "State" : "Recorded State",
    intendedOn: teamView ? "Intended Date" : "Stated Intended Date",
    revision: revisionLabel,
    handover: "Handover",
  };
  const columns = helper.columns([
    helper.accessor("kind", {
      header: labels.kind,
      enableGrouping: true,
      cell: ({ getValue }) =>
        getValue() === "followup"
          ? "Follow-Up"
          : teamView
            ? "Request"
            : "Request Conversation",
    }),
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor("title", {
      header: labels.title,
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
      { id: "owner", header: labels.owner, enableGrouping: true },
    ),
    helper.accessor("stateLabel", {
      header: labels.stateLabel,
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
      header: labels.intendedOn,
      cell: ({ getValue }) =>
        getValue() ? formatCivilDate(getValue()!) : "Not Stated",
    }),
    helper.accessor("revision", { header: revisionLabel }),
    ...(teamView
      ? [
          helper.accessor("handover", {
            header: "Handover",
            enableSorting: false,
            cell: ({ getValue }) => {
              const proposal = getValue();
              return proposal ? (
                <div className="grid gap-1">
                  <StatusBadge tone="warning">
                    {proposal.unchanged ? "Pending" : "Review Needed"}
                  </StatusBadge>
                  <span>
                    {profiles.find(
                      (profile) => profile.id === proposal.receiverId,
                    )?.name ?? "Receiver Unavailable"}
                  </span>
                </div>
              ) : (
                "—"
              );
            },
          }),
        ]
      : []),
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
      ...(teamView ? ["handover"] : []),
    ],
    ["kind", "owner", "stateLabel"],
  );
  return (
    <DataTable
      filters={filters}
      filterActions={filterActions}
      activeFilterCount={activeFilterCount}
      onResetFilters={onResetFilters}
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      rowLabel={(row) => `${row.patientName} · ${row.title}`}
      view={view}
      onViewChange={onViewChange}
      labels={labels}
    />
  );
}
