"use client";
import type { ReactNode } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "./local-repository";
import type { patientsPages } from "../../config/pages/patients";
export type PatientSection =
  | (typeof patientsPages)["patient.detail"]["recordNavigation"]["sections"][number]["page"]
  | "patient.care";
export function useScopedPatient(publicId: string) {
  const w = useWorkspace();
  const data = patientStore.useValue();
  return data.patients.find(
    (patient) =>
      patient.publicId === publicId &&
      patient.organizationId === w.organization.id &&
      patient.facilityIds.includes(w.facility.id),
  );
}
export function PatientPage({
  publicId,
  actions,
  secondaryActions,
  children,
}: {
  publicId: string;
  pageKey: PatientSection;
  actions?: ReactNode;
  secondaryActions?: ReactNode;
  children: ReactNode;
}) {
  const patient = useScopedPatient(publicId);
  if (!patient)
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={patient.publicId}
        title={patientDisplayName(patient)}
        actions={actions}
        secondaryActions={secondaryActions}
      />

      {children}
    </PageLayout>
  );
}
