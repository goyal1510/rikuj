"use client";
import { DocumentPanel } from "../documents/document-panel";
import { PatientPage } from "./patient-page";
export function PatientDocuments({ publicId }: { publicId: string }) {
  return (
    <PatientPage publicId={publicId} pageKey="patient.documents">
      <DocumentPanel patientId={publicId} />
    </PatientPage>
  );
}
