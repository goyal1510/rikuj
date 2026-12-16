"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { DocumentPanel } from "./document-panel";
/** Reuses the same local file capture; this page does not introduce a second upload path. */
export function DocumentCapture() {
  const w = useWorkspace(),
    patients = patientStore.useValue();
  const [patientId, setPatientId] = useState("");
  const scope = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
  };
  const patient = patientInScope(patients.patients, patientId, scope);
  if (!pageRegistry.isVisible("records.documentNew", w.displayContext))
    return (
      <UnavailablePage title="Document Capture Is Unavailable In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("records.documentNew").title}
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("records.documents")}>
              <ActionIcon intent="back" />
              Back
            </WorkspaceLink>
          </Button>
        }
      />
      <FormSelection
        label="Patient"
        name="patientId"
        value={patientId}
        options={patients.patients
          .filter(
            (row) =>
              row.organizationId === scope.organizationId &&
              row.facilityIds.includes(scope.facilityId),
          )
          .map((row) => ({
            value: row.publicId,
            label: patientDisplayName(row),
          }))}
        onValueChange={(value) => {
          if (value !== patientId && w.canNavigate()) setPatientId(value);
        }}
      />
      {patient && <DocumentPanel key={patientId} patientId={patientId} />}
    </PageLayout>
  );
}
