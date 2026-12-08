"use client";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import type {
  HospitalCaseView,
  BedView,
} from "@rikuj/care-contracts/hospital-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { stayCareNoteAnchor } from "./presentation";
import { stayHistory, type StayHistoryItem } from "./hospital-history";
const helper = createColumnHelper<DataTableFeatures, StayHistoryItem>();
export function StayHistory({
  record,
  beds,
}: {
  record: HospitalCaseView;
  beds: readonly BedView[];
}) {
  const w = useWorkspace();
  const columns = helper.columns([
    helper.accessor("label", {
      header: "Activity",
      enableHiding: false,
      cell: ({ row, getValue }) =>
        row.original.sourceHref ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={row.original.sourceHref}
          >
            {getValue()}
          </WorkspaceLink>
        ) : row.original.careNoteId ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={
              pageRegistry.build("hospital.care", { stay: record.publicId }) +
              "#" +
              stayCareNoteAnchor(record, row.original.careNoteId)
            }
          >
            {getValue()}
          </WorkspaceLink>
        ) : (
          getValue()
        ),
    }),
    helper.accessor("at", {
      header: "Time",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor(
      (r) =>
        r.actorId
          ? (profiles.find((p) => p.id === r.actorId)?.name ??
            "Recording Account Unavailable")
          : "Not Recorded Separately",
      { id: "actor", header: "Recorded By" },
    ),
    helper.accessor("context", { header: "Context" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "hospital.history",
    ["label", "at", "actor", "context"],
    [],
  );
  return (
    <DataTable
      columns={columns}
      data={stayHistory(record, beds)}
      getRowId={(r) => r.id}
      rowLabel={(r) => r.label}
      view={view}
      onViewChange={onViewChange}
      labels={{
        label: "Activity",
        at: "Time",
        actor: "Recorded By",
        context: "Context",
      }}
    />
  );
}
