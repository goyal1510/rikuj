"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { clinicalStore } from "../clinical/local-repository";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { diagnosticsStore } from "./local-repository";
import { InvestigationPanel } from "./investigation-panel";
import { InvestigationHistory } from "./request-history";
export function InvestigationDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history";
}) {
  const w = useWorkspace(),
    state = diagnosticsStore.useValue(),
    patients = patientStore.useValue(),
    stays = hospitalStore.useValue();
  const clinical = clinicalStore.useValue();
  const request = state.requests.find(
    (r) =>
      r.publicId === publicId &&
      r.organizationId === w.organization.id &&
      r.facilityId === w.facility.id,
  );
  const patient = patients.patients.find(
    (p) =>
      p.publicId === request?.patientId &&
      p.organizationId === w.organization.id &&
      p.facilityIds.includes(w.facility.id),
  );
  if (!request || !patient)
    return (
      <UnavailablePage title="Investigation Request Not Available In This Workspace" />
    );
  const stay = stays.cases.find(
    (r) =>
      r.publicId === request.caseId &&
      r.patientId === patient.publicId &&
      r.organizationId === w.organization.id &&
      r.facilityId === w.facility.id,
  );
  const contact = clinical.consultations.find(
    (row) =>
      row.publicId === request.consultationId &&
      row.patientId === patient.publicId &&
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            section === "overview"
              ? "clinical.request"
              : "clinical.requestHistory",
          ).title
        }
        reference={publicId}
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.care", {
                  patient: patient.publicId,
                })}
              >
                <ActionIcon intent="history" />
                Clinical History
              </WorkspaceLink>
            </DropdownMenuItem>
            {stay &&
              pageRegistry.isVisible("hospital.care", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("hospital.care", {
                      stay: stay.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Stay Care Record
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Request Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            {
              key: "context",
              label: "Request Context",
              value: request.caseId
                ? "Hospital Stay"
                : request.consultationId
                  ? "Consultation"
                  : "Patient Record",
            },
            {
              key: "sourceContact",
              label: "Linked Consultation",
              value: contact ? (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("clinical.detail", {
                    consultation: contact.publicId,
                  })}
                >
                  Started{" "}
                  {formatInstant(contact.startedAt, w.facility.timezone)}
                </WorkspaceLink>
              ) : request.consultationId ? (
                "Consultation Unavailable"
              ) : (
                "No Linked Consultation"
              ),
            },
            {
              key: "contextNote",
              label: "Clinical Context Note",
              value: request.contextText ?? "Not Recorded",
            },
            {
              key: "requested",
              label: "Requested At",
              value: formatInstant(request.requestedAt, w.facility.timezone),
            },
            {
              key: "by",
              label: "Requested By",
              value:
                profiles.find((p) => p.id === request.requestedBy)?.name ??
                "Recording Account Unavailable",
            },
          ]}
        />
      </FormSection>
      {section === "history" ? (
        <InvestigationHistory request={request} />
      ) : (
        <InvestigationPanel
          caseId={request.caseId}
          requestId={request.publicId}
          showReports={false}
        />
      )}
    </PageLayout>
  );
}
