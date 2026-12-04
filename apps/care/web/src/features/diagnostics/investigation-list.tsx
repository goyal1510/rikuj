"use client";
import { clinicalCaptureHref } from "../clinical/capture-context";
import { Button } from "@rikuj/ui/button";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  diagnosticsStore,
  type InvestigationRequest,
} from "./local-repository";
const helper = createColumnHelper<DataTableFeatures, InvestigationRequest>();
export function InvestigationList({
  patientId,
  embedded = false,
}: { patientId?: string; embedded?: boolean } = {}) {
  const w = useWorkspace();
  const state = diagnosticsStore.useValue();
  const patients = patientStore.useValue();
  const rows = state.requests.filter(
    (row) =>
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id &&
      (!patientId || row.patientId === patientId) &&
      patients.patients.some(
        (patient) =>
          patient.publicId === row.patientId &&
          patient.organizationId === row.organizationId &&
          patient.facilityIds.includes(w.facility.id),
      ),
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId,
          ) ?? {},
        ),
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("clinical.request", {
              request: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("requestedAt", {
      header: "Requested At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor(
      (row) => row.items.filter((item) => !item.cancelledAt).length,
      { id: "active", header: "Requested Items" },
    ),
    helper.accessor(
      (row) => row.items.filter((item) => item.cancelledAt).length,
      { id: "cancelled", header: "Cancelled Items" },
    ),
    helper.accessor(
      (row) =>
        row.items.flatMap((item) =>
          item.reports.filter((report) => !report.review),
        ).length,
      { id: "pendingReview", header: "Versions Awaiting Review" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView("clinical.investigations", [
    "patient",
    "requestedAt",
    "active",
    "cancelled",
    "pendingReview",
  ]);
  const action =
    w.profile.id === "doctor" ? (
      <Button asChild>
        <WorkspaceLink
          href={clinicalCaptureHref(
            "clinical.investigationNew",
            patientId ? { patientId } : undefined,
          )}
        >
          New Request
        </WorkspaceLink>
      </Button>
    ) : undefined;
  const content = (
    <>
      {embedded && action && <div className="flex justify-end">{action}</div>}
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          patientDisplayName(
            patients.patients.find(
              (p) =>
                p.publicId === row.patientId &&
                p.organizationId === row.organizationId,
            ) ?? {},
          )
        }
        labels={{
          patient: "Patient",
          requestedAt: "Requested At",
          active: "Requested Items",
          cancelled: "Cancelled Items",
          pendingReview: "Versions Awaiting Review",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </>
  );
  return embedded ? (
    content
  ) : (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("clinical.investigations").title}
        actions={action}
      />
      {content}
    </PageLayout>
  );
}
