"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { labCollectionRows, type CollectionRow } from "./collection-projection";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
const helper = createColumnHelper<DataTableFeatures, CollectionRow>();
export function LabCollectionList({
  mode = "collection",
}: {
  mode?: "collection" | "processing";
}) {
  const context = useLocalActionContext();
  const w = useWorkspace();
  const state = laboratoryStore.useValue();
  patientStore.useValue();
  const rows = labCollectionRows(
    state.requests.filter((r) => labRequestInScope(r, context)),
    state.specimens,
    state.work,
    context,
    (r) => labSubjectLabel(r, context),
  );
  const columns = helper.columns([
    helper.accessor("patient", { header: "Patient", enableGrouping: true }),
    helper.accessor("name", {
      header: "Requested Test",
      enableHiding: false,
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("lab.request", {
            request: row.original.requestId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.specimens.map((s) => s.label).join(" "), {
      id: "specimens",
      header: "Recorded Specimens",
      cell: ({ row }) => (
        <div className="grid gap-2">
          {row.original.specimens.length ? (
            row.original.specimens.map((specimen) => (
              <div key={specimen.id} className="grid gap-1">
                {pageRegistry.isVisible("lab.specimen", w.displayContext) ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("lab.specimen", {
                      specimen: specimen.id,
                    })}
                  >
                    {specimen.label}
                  </WorkspaceLink>
                ) : (
                  <span>{specimen.label}</span>
                )}
                <span className="text-xs text-muted-foreground">
                  {specimen.receipt}
                </span>
              </div>
            ))
          ) : (
            <StatusBadge tone="warning">Collection Not Recorded</StatusBadge>
          )}
        </div>
      ),
    }),
    helper.accessor("rejected", { header: "Rejected Specimens" }),
    ...(mode === "processing"
      ? [
          helper.accessor("workCount", { header: "Source Work Accounts" }),
          helper.display({
            id: "action",
            header: "Action",
            cell: ({ row }) => (
              <WorkspaceLink
                className="font-medium text-primary hover:underline"
                href={pageRegistry.build("lab.workNew", {
                  request: row.original.requestId,
                  item: row.original.publicId,
                })}
              >
                Record Source Work
              </WorkspaceLink>
            ),
          }),
        ]
      : []),
  ]);
  const { view, onViewChange } = useScopedTableView(
    mode === "processing" ? "lab.processing" : "lab.collection",
    [
      "patient",
      "name",
      "specimens",
      "rejected",
      ...(mode === "processing" ? ["workCount", "action"] : []),
    ],
    ["patient", "name"],
  );
  const metrics =
    mode === "processing"
      ? [
          ["Accepted Test Items", rows.length],
          ["With Source Work", rows.filter((r) => r.workCount > 0).length],
          ["Without Source Work", rows.filter((r) => r.workCount === 0).length],
        ]
      : [
          ["Accepted Test Items", rows.length],
          [
            "Without Collection",
            rows.filter((r) => !r.specimens.length).length,
          ],
          ["With Rejection Account", rows.filter((r) => r.rejected > 0).length],
        ];
  return (
    <PageLayout width="full">
      <PageHeader
        title={
          pageRegistry.get(
            mode === "processing" ? "lab.processing" : "lab.collection",
          ).title
        }
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("lab.requests")}>
              <ActionIcon intent="open" />
              Laboratory Requests
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map(([label, value]) => (
          <MetricCard
            key={label}
            label={String(label)}
            value={value}
            labelRows={2}
          />
        ))}
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => `${row.requestId}/${row.publicId}`}
        rowLabel={(row) => `${row.patient} · ${row.name}`}
        labels={{
          patient: "Patient",
          name: "Requested Test",
          specimens: "Recorded Specimens",
          rejected: "Rejected Specimens",
          workCount: "Source Work Accounts",
          action: "Action",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
