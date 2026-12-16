"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoadingState } from "@rikuj/ui/page-state";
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
import { PrescriptionList } from "../clinical/prescription-list";
import { PerformedWorkList } from "../clinical/performed-work-list";
import { PatientPage } from "./patient-page";
const helper = createColumnHelper<DataTableFeatures, ConsultationView>();
const carePages = {
  consultations: "patient.careConsultations",
  hospital: "patient.careHospital",
  work: "patient.careWork",
  prescriptions: "patient.carePrescriptions",
  investigations: "patient.careInvestigations",
} as const;
export type PatientCareSection = keyof typeof carePages;
export function PatientCare({
  publicId,
  section,
}: {
  publicId: string;
  section?: PatientCareSection;
}) {
  const router = useRouter();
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
  const patientAvailable = patients.patients.some(
    (patient) =>
      patient.publicId === publicId &&
      patient.organizationId === w.organization.id &&
      patient.facilityIds.includes(w.facility.id),
  );
  const defaultPage =
    hospitalVisible && hospitalRows.length
      ? "patient.careHospital"
      : "patient.careConsultations";
  useEffect(() => {
    if (!section && patientAvailable)
      router.replace(pageRegistry.build(defaultPage, { patient: publicId }));
  }, [section, patientAvailable, defaultPage, publicId, router]);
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
    <PatientPage
      publicId={publicId}
      pageKey={section ? carePages[section] : "patient.care"}
    >
      {!section && <LoadingState label="Opening Clinical History" />}
      {section === "consultations" && (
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
      )}
      {section === "hospital" && hospitalVisible && (
        <PatientHospitalCareTable rows={hospitalRows} />
      )}
      {section === "work" && (
        <PerformedWorkList patientId={publicId} embedded />
      )}
      {section === "prescriptions" && (
        <PrescriptionList patientId={publicId} embedded />
      )}
      {section === "investigations" && (
        <InvestigationList patientId={publicId} embedded />
      )}
    </PatientPage>
  );
}
