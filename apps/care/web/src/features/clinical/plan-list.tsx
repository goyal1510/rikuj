"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { PlanView } from "@rikuj/care-contracts/plan-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { PatientPage } from "../patients/patient-page";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { planStore } from "./plan-repository";
const helper = createColumnHelper<DataTableFeatures, PlanView>();
export function PlanList({ patientId }: { patientId?: string }) {
  const w = useWorkspace();
  const state = planStore.useValue();
  const patients = patientStore.useValue();
  const rows = state.plans.filter(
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
    helper.accessor((row) => row.versions.at(-1)!.title, {
      id: "title",
      header: "Plan",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.plan", {
            plan: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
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
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
    helper.accessor((row) => row.versions.at(-1)!.items.length, {
      id: "items",
      header: "Planned Items",
    }),
    helper.accessor((row) => row.versions.at(-1)!.recordedAt, {
      id: "at",
      header: "Recorded At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.display({
      id: "state",
      header: "State",
      cell: () => <StatusBadge tone="neutral">Draft</StatusBadge>,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    patientId ? "patient.plans" : "clinical.plans",
    ["title", "patient", "version", "items", "at", "state"],
  );
  const action =
    w.profile.id === "doctor" ? (
      <Button asChild>
        <WorkspaceLink
          href={
            patientId
              ? pageRegistry.build("clinical.patientPlanNew", {
                  patient: patientId,
                })
              : pageRegistry.build("clinical.planNew")
          }
        >
          New Plan
        </WorkspaceLink>
      </Button>
    ) : undefined;
  const table = (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.publicId}
      rowLabel={(row) => row.versions.at(-1)!.title}
      labels={{
        title: "Plan",
        patient: "Patient",
        version: "Version",
        items: "Planned Items",
        at: "Recorded At",
        state: "State",
      }}
      view={view}
      onViewChange={onViewChange}
    />
  );
  return patientId ? (
    <PatientPage publicId={patientId} pageKey="patient.plans" actions={action}>
      {table}
    </PatientPage>
  ) : (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("clinical.plans").title}
        actions={action}
      />
      {table}
    </PageLayout>
  );
}
