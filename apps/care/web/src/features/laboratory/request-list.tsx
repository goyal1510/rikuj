"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import type { LabRequestView } from "@rikuj/care-contracts/laboratory-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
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
const helper = createColumnHelper<DataTableFeatures, LabRequestView>();
export function LabRequestList() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = laboratoryStore.useValue();
  patientStore.useValue();
  const rows = state.requests.filter((row) => labRequestInScope(row, context));
  const columns = helper.columns([
    helper.accessor((row) => labSubjectLabel(row, context), {
      id: "patient",
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("lab.request", {
            request: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("sourceRequestReference", {
      header: "Source Reference",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    helper.accessor((row) => row.items.length, {
      id: "items",
      header: "Requested Items",
    }),
    helper.accessor(
      (row) =>
        row.items.filter((item) => item.decision?.disposition === "accepted")
          .length,
      { id: "accepted", header: "Accepted Items" },
    ),
    helper.accessor(
      (row) =>
        row.items.filter((item) => item.decision?.disposition === "declined")
          .length,
      { id: "declined", header: "Declined Items" },
    ),
    helper.accessor("recordedAt", {
      header: "Received At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView("lab.requests", [
    "patient",
    "sourceRequestReference",
    "items",
    "accepted",
    "declined",
    "recordedAt",
  ]);
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("lab.requests").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("lab.new")}>
              <ActionIcon intent="create" />
              New Laboratory Intake
            </WorkspaceLink>
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => labSubjectLabel(row, context)}
        labels={{
          patient: "Patient",
          sourceRequestReference: "Source Reference",
          items: "Requested Items",
          accepted: "Accepted Items",
          declined: "Declined Items",
          recordedAt: "Received At",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
