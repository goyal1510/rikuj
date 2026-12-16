"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { inLocalScope } from "../local/action-context";
import { Button } from "@rikuj/ui/button";
import type { ImagingRequestView } from "@rikuj/care-contracts/imaging-view";
import { imagingEventLabels } from "@rikuj/care-contracts/imaging-view";
import { StatusBadge } from "@rikuj/ui/chips";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
const helper = createColumnHelper<DataTableFeatures, ImagingRequestView>();
export function ImagingRequestList() {
  const context = useLocalActionContext();
  const state = imagingStore.useValue();
  patientStore.useValue();
  const rows = state.requests.filter((row) => imagingInScope(row, context));
  const columns = helper.columns([
    helper.accessor((row) => imagingSubjectLabel(row, context), {
      id: "patient",
      header: "Patient",
    }),
    helper.accessor("examination", {
      header: "Requested Examination",
      enableHiding: false,
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("imaging.request", {
            request: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("requestedAnatomy", { header: "Requested Anatomy" }),
    helper.accessor(
      (row) =>
        row.events.at(-1)
          ? imagingEventLabels[row.events.at(-1)!.kind]
          : "Received Request",
      {
        id: "latestEvent",
        header: "Latest Source Event",
        enableGrouping: true,
        cell: ({ getValue }) => <StatusBadge>{getValue()}</StatusBadge>,
      },
    ),
    helper.accessor(
      (row) =>
        state.studies.filter(
          (study) =>
            study.requestId === row.publicId && inLocalScope(study, context),
        ).length,
      { id: "studies", header: "Recorded Studies" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "imaging.requests",
    ["patient", "examination", "requestedAnatomy", "latestEvent", "studies"],
    ["examination", "latestEvent"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("imaging.requests").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("imaging.new")}>
              <ActionIcon intent="create" />
              New Imaging Intake
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Recorded Requests"
          labelRows={2}
          value={rows.length}
        />
        <MetricCard
          label="With Source Study"
          labelRows={2}
          value={
            rows.filter((r) =>
              state.studies.some(
                (study) =>
                  study.requestId === r.publicId &&
                  inLocalScope(study, context),
              ),
            ).length
          }
        />
        <MetricCard
          label="Without Source Study"
          labelRows={2}
          value={
            rows.filter(
              (r) =>
                !state.studies.some(
                  (study) =>
                    study.requestId === r.publicId &&
                    inLocalScope(study, context),
                ),
            ).length
          }
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${imagingSubjectLabel(row, context)} · ${row.examination}`
        }
        labels={{
          patient: "Patient",
          examination: "Requested Examination",
          requestedAnatomy: "Requested Anatomy",
          latestEvent: "Latest Source Event",
          studies: "Recorded Studies",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
