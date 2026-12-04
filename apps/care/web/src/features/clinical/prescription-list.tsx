"use client";
import { clinicalCaptureHref } from "./capture-context";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { PrescriptionView } from "@rikuj/care-contracts/prescription-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { prescriptionStore } from "./prescription-repository";
const helper = createColumnHelper<DataTableFeatures, PrescriptionView>();
export function PrescriptionList({
  patientId,
  embedded = false,
}: {
  patientId?: string;
  embedded?: boolean;
}) {
  const w = useWorkspace();
  const state = prescriptionStore.useValue();
  const patients = patientStore.useValue();
  const rows = state.prescriptions.filter(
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
      { id: "patient", header: "Patient" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.authoredOn, {
      id: "date",
      header: "Authoring Date",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.prescription", {
            prescription: row.original.publicId,
          })}
        >
          {formatCivilDate(getValue())}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
    helper.accessor((row) => row.versions.at(-1)!.data.items.length, {
      id: "items",
      header: "Items",
    }),
    helper.accessor(
      (row) =>
        row.versions.filter((version) => version.issued).at(-1)?.version ?? 0,
      {
        id: "issuedVersion",
        header: "Last Issued Version",
        cell: ({ getValue }) => getValue() || "Not Issued",
      },
    ),
    helper.accessor(
      (row) => (row.versions.at(-1)!.issued ? "Issued" : "Draft"),
      {
        id: "state",
        header: "Latest Version State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge tone={getValue() === "Issued" ? "success" : "neutral"}>
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    patientId ? "patient.care.prescriptions" : "clinical.prescriptions",
    ["patient", "date", "version", "items", "issuedVersion", "state"],
    ["state"],
  );
  const action =
    w.profile.id === "doctor" ? (
      <Button asChild>
        <WorkspaceLink
          href={clinicalCaptureHref(
            "clinical.prescriptionNew",
            patientId ? { patientId } : undefined,
          )}
        >
          New Prescription
        </WorkspaceLink>
      </Button>
    ) : undefined;
  const table = (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.publicId}
      rowLabel={(row) =>
        `${patientDisplayName(patients.patients.find((p) => p.publicId === row.patientId && p.organizationId === row.organizationId) ?? {})} · ${formatCivilDate(row.versions.at(-1)!.data.authoredOn)}`
      }
      labels={{
        patient: "Patient",
        date: "Authoring Date",
        version: "Version",
        items: "Items",
        state: "Latest Version State",
        issuedVersion: "Last Issued Version",
      }}
      view={view}
      onViewChange={onViewChange}
    />
  );
  return embedded ? (
    <>
      {action && <div className="flex justify-end">{action}</div>}
      {table}
    </>
  ) : (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("clinical.prescriptions").title}
        actions={action}
      />
      {table}
    </PageLayout>
  );
}
