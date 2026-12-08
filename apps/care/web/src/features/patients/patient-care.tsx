"use client";
import { hospitalStore } from "../hospital/local-repository";
import { patientStore } from "./local-repository";
import { patientStayCareRows } from "../hospital/patient-care-projection";
import { PatientHospitalCareTable } from "../hospital/patient-care-table";
import { InvestigationList } from "../diagnostics/investigation-list";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatInstant } from "@rikuj/values/instant";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { clinicalStore } from "../clinical/local-repository";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { PrescriptionList } from "../clinical/prescription-list";
import { PerformedWorkList } from "../clinical/performed-work-list";
import { PatientPage } from "./patient-page";
const helper = createColumnHelper<DataTableFeatures, ConsultationView>();
export function PatientCare({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const state = clinicalStore.useValue();
  const hospital = hospitalStore.useValue(),
    patients = patientStore.useValue();
  const hospitalVisible = pageRegistry.isVisible(
    "hospital.care",
    w.displayContext,
  );
  const hospitalRows = patientStayCareRows(
    hospital.cases,
    patients.patients,
    publicId,
    {
      organizationId: w.organization.id,
      facilityId: w.facility.id,
      actorId: w.profile.id,
    },
  );
  const rows = state.consultations.filter(
    (row) =>
      row.patientId === publicId &&
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id &&
      (w.profile.id === "administrator" || row.clinicianId === w.profile.id),
  );
  const columns = helper.columns([
    helper.accessor("startedAt", {
      header: "Started At",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build(
            row.original.clinicianId === w.profile.id &&
              w.displayContext.capabilities.has("care.note.draft") &&
              !row.original.notes.at(-1)?.attestation
              ? "clinical.edit"
              : "clinical.detail",
            { consultation: row.original.publicId },
          )}
        >
          {formatInstant(getValue(), w.facility.timezone)}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("clinicianId", {
      header: "Doctor",
      cell: ({ getValue }) =>
        profiles.find((profile) => profile.id === getValue())?.name ??
        "Doctor Account Unavailable",
    }),
    helper.accessor(
      (row) =>
        row.notes.at(-1)?.attestation
          ? "Signed"
          : row.notes.length
            ? "Draft"
            : "Started",
      {
        id: "state",
        header: "Note State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge tone={getValue() === "Signed" ? "success" : "neutral"}>
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
    helper.accessor((row) => row.observations?.length ?? 0, {
      id: "observations",
      header: "Observations",
      cell: ({ row, getValue }) =>
        getValue() ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={`${pageRegistry.build("clinical.detail", { consultation: row.original.publicId })}#observations`}
          >
            {getValue()} {getValue() === 1 ? "Observation" : "Observations"}
          </WorkspaceLink>
        ) : (
          "None Recorded"
        ),
    }),
    helper.accessor((row) => row.assessments?.length ?? 0, {
      id: "assessments",
      header: "Assessments",
      cell: ({ row, getValue }) =>
        getValue() ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={`${pageRegistry.build("clinical.detail", { consultation: row.original.publicId })}#assessments`}
          >
            {getValue()} {getValue() === 1 ? "Assessment" : "Assessments"}
          </WorkspaceLink>
        ) : (
          "Not Recorded"
        ),
    }),
    helper.accessor((row) => row.historyStatements?.length ?? 0, {
      id: "historyStatements",
      header: "Captured Statements",
      cell: ({ row, getValue }) =>
        getValue() ? (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={`${pageRegistry.build("clinical.detail", { consultation: row.original.publicId })}#history-statements`}
          >
            {getValue()} {getValue() === 1 ? "Statement" : "Statements"}
          </WorkspaceLink>
        ) : (
          "Not Recorded"
        ),
    }),
    helper.accessor((row) => row.notes.length, {
      id: "versions",
      header: "Note Versions",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "patient.care",
    [
      "startedAt",
      "clinicianId",
      "state",
      "observations",
      "assessments",
      "historyStatements",
      "versions",
    ],
    ["state"],
  );
  return (
    <PatientPage publicId={publicId} pageKey="patient.care">
      <Tabs
        key={`${w.scopeKey}/${publicId}`}
        defaultValue={hospitalRows.length ? "hospital" : "consultations"}
      >
        <TabsList className="max-w-full overflow-x-auto">
          <TabsTrigger value="consultations">Consultations</TabsTrigger>
          {hospitalVisible && (
            <TabsTrigger value="hospital">Hospital Care</TabsTrigger>
          )}
          <TabsTrigger value="work">Recorded Work</TabsTrigger>
          <TabsTrigger value="prescriptions">Prescriptions</TabsTrigger>
          <TabsTrigger value="investigations">Investigations</TabsTrigger>
        </TabsList>
        <TabsContent value="consultations" className="mt-5">
          <DataTable
            columns={columns}
            data={rows}
            getRowId={(row) => row.publicId}
            rowLabel={(row) =>
              `${formatInstant(row.startedAt, w.facility.timezone)} · ${profiles.find((profile) => profile.id === row.clinicianId)?.name ?? "Doctor Account Unavailable"}`
            }
            labels={{
              startedAt: "Started At",
              clinicianId: "Doctor",
              state: "Note State",
              versions: "Note Versions",
              observations: "Observations",
              assessments: "Assessments",
              historyStatements: "Captured Statements",
            }}
            view={view}
            onViewChange={onViewChange}
          />
        </TabsContent>
        {hospitalVisible && (
          <TabsContent value="hospital" className="mt-5">
            <PatientHospitalCareTable rows={hospitalRows} />
          </TabsContent>
        )}
        <TabsContent value="work" className="mt-5">
          <PerformedWorkList patientId={publicId} embedded />
        </TabsContent>
        <TabsContent value="prescriptions" className="mt-5">
          <PrescriptionList patientId={publicId} embedded />
        </TabsContent>
        <TabsContent value="investigations" className="mt-5">
          <InvestigationList patientId={publicId} embedded />
        </TabsContent>
      </Tabs>
    </PatientPage>
  );
}
