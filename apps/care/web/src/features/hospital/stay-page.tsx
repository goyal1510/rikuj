"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { StayClinicalRecords } from "./clinical-records";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { InvestigationPanel } from "../diagnostics/investigation-panel";
import { MedicationPanel } from "../pharmacy/medication-panel";
import { HospitalFinancePanel } from "../finance/hospital-finance-panel";
import { hospitalStore } from "./local-repository";
import { HospitalDischargePanel } from "./discharge-panel";
import { hospitalLabel, hospitalStateTone } from "./presentation";
import { StayCareNotes } from "./care-notes";
import { StayHistory } from "./stay-history";
import type { StaySection } from "./hospital-navigation";
export function HospitalStayPage({
  publicId,
  section,
}: {
  publicId: string;
  section: Exclude<StaySection, "hospital.detail">;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = hospitalStore.useValue();
  patientStore.useValue();
  const record = state.cases.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = record
    ? patientRepository.get(context, record.patientId)
    : undefined;
  if (!record || !patient || !pageRegistry.isVisible(section, w.displayContext))
    return (
      <UnavailablePage title="Hospital Record Not Found In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(section).title}
        reference={publicId}
        secondaryActions={
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build("patient.detail", {
                patient: patient.publicId,
              })}
            >
              <ActionIcon intent="open" />
              Open Patient
            </WorkspaceLink>
          </DropdownMenuItem>
        }
      />
      <FormSection title="Stay Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            {
              key: "state",
              label: "State",
              value: (
                <StatusBadge tone={hospitalStateTone(hospitalLabel(record))}>
                  {hospitalLabel(record)}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {section === "hospital.history" ? (
        <StayHistory record={record} beds={state.beds} />
      ) : section === "hospital.account" ? (
        <HospitalFinancePanel caseId={publicId} />
      ) : !record.admission ? (
        <EmptyState title="Admission Has Not Been Recorded" />
      ) : section === "hospital.care" ? (
        <>
          <StayCareNotes record={record} />
          <StayClinicalRecords record={record} />
          <InvestigationPanel caseId={publicId} />
        </>
      ) : section === "hospital.medicines" ? (
        <MedicationPanel caseId={publicId} />
      ) : (
        <HospitalDischargePanel record={record} />
      )}
    </PageLayout>
  );
}
