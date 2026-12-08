"use client";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { investigationSourceLabel } from "./report-projection";
import type { InvestigationRequest } from "./local-repository";
type ReportRow = InvestigationRequest["items"][number]["reports"][number] & {
  itemId: string;
  item: string;
};
const helper = createColumnHelper<DataTableFeatures, ReportRow>();
export function InvestigationHistory({
  request,
}: {
  request: InvestigationRequest;
}) {
  const w = useWorkspace();
  const rows = request.items.flatMap((item) =>
    item.reports.map((report) => ({
      ...report,
      itemId: item.id,
      item: item.label,
    })),
  );
  const actor = (id: string) =>
    profiles.find((p) => p.id === id)?.name ?? "Recording Account Unavailable";
  const columns = helper.columns([
    helper.accessor("item", {
      header: "Investigation",
      enableHiding: false,
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.reportReview", {
            request: request.publicId,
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
    helper.accessor((r) => actor(r.recordedBy), {
      id: "receivedBy",
      header: "Receipt Recorded By",
    }),
    helper.accessor((r) => (r.review ? "Reviewed" : "Awaiting Review"), {
      id: "review",
      header: "Review",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "Reviewed" ? "success" : "warning"}>
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor(
      (r) =>
        r.review
          ? `${actor(r.review.actorId)} · ${formatInstant(r.review.at, w.facility.timezone)}`
          : "Not Recorded",
      { id: "reviewedBy", header: "Review Recorded" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "clinical.requestHistory",
    [
      "item",
      "version",
      "sourceReference",
      "receivedAt",
      "receivedBy",
      "review",
      "reviewedBy",
    ],
    ["item", "review"],
  );
  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(r) => `${r.itemId}/${r.version}`}
      rowLabel={(r) =>
        `${r.item} ${investigationReceiptLabels.version} ${r.version}`
      }
      view={view}
      onViewChange={onViewChange}
      empty="No Report Receipts Recorded"
      labels={{
        item: "Investigation",
        version: investigationReceiptLabels.version,
        sourceReference: "Source Reference",
        receivedAt: "Received At",
        receivedBy: "Receipt Recorded By",
        review: "Review",
        reviewedBy: "Review Recorded",
      }}
    />
  );
}
