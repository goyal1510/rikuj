"use client";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { EmptyState, UnavailablePage } from "@rikuj/ui/page-state";
import { StatusIndicator } from "@rikuj/ui/status-indicator";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { patientStore, registrationStatuses } from "./local-repository";

export function PatientDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history";
}) {
  const workspace = useWorkspace();
  const state = patientStore.useValue();
  const patient = state.patients.find(
    (item) =>
      item.publicId === publicId &&
      item.organizationId === workspace.organization.id &&
      item.facilityIds.includes(workspace.facility.id),
  );
  if (!patient)
    return (
      <UnavailablePage
        title="Patient Not Found In This Workspace"
        action={
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("patient.list")}>
              Patient Directory
            </WorkspaceLink>
          </Button>
        }
      />
    );
  const status = registrationStatuses.find(
    (item) => item.value === patient.registrationStatus,
  );
  const history = state.history
    .filter((item) => item.publicId === publicId)
    .slice()
    .reverse();
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={patient.publicId}
        title={
          section === "history"
            ? pageRegistry.get("patient.registrationHistory").title
            : patientDisplayName(patient)
        }
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={
              section === "history"
                ? "patient.registrationHistory"
                : "patient.detail"
            }
            parameters={{ patient: publicId }}
            labels={{ "patient.detail": patientDisplayName(patient) }}
          />
        }
        actions={
          pageRegistry.isVisible("patient.edit", workspace.displayContext) && (
            <Button asChild variant="outline" className="hidden md:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("patient.edit", { patient: publicId })}
              >
                Edit Details
              </WorkspaceLink>
            </Button>
          )
        }
        secondaryActions={
          <>
            {pageRegistry.isVisible(
              "patient.edit",
              workspace.displayContext,
            ) && (
              <DropdownMenuItem asChild className="md:hidden">
                <WorkspaceLink
                  href={pageRegistry.build("patient.edit", {
                    patient: publicId,
                  })}
                >
                  Edit Details
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible(
              "records.patientCorrectionNew",
              workspace.displayContext,
            ) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.patientCorrectionNew", {
                    patient: publicId,
                  })}
                >
                  Request Correction
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <div className="grid gap-5">
          <FormSection title="Patient Information">
            <dl className="grid gap-5 text-sm sm:grid-cols-2">
              {(
                [
                  [
                    "Full Name",
                    <span
                      key="patient-name"
                      className="inline-flex items-center gap-1"
                    >
                      {patientDisplayName(patient)}
                      <StatusIndicator
                        label={status?.label ?? patient.registrationStatus}
                        ariaLabel={
                          "Registration Status: " +
                          (status?.label ?? patient.registrationStatus)
                        }
                        kind={status?.indicator ?? "info"}
                        tone={status?.tone ?? "neutral"}
                      />
                    </span>,
                  ],
                  [
                    "Date Of Birth",
                    patient.dateOfBirth
                      ? formatCivilDate(patient.dateOfBirth)
                      : "Not Recorded",
                  ],
                  ["Gender", patient.sourceGenderText ?? "Not Recorded"],
                  [
                    "Reported Age",
                    patient.reportedAge === undefined
                      ? "Not Recorded"
                      : `${patient.reportedAge} ${patient.reportedAgeUnit ?? ""}`,
                  ],
                  [
                    "Age Reference",
                    patient.ageAsOfDate
                      ? formatCivilDate(patient.ageAsOfDate)
                      : (patient.ageSourceText ?? "Not Recorded"),
                  ],
                  ["Sex As Reported", patient.sourceSexText ?? "Not Recorded"],
                  [
                    "Preferred Language",
                    patient.preferredLanguageText ?? "Not Recorded",
                  ],
                ] as const
              ).map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 font-medium">{value}</dd>
                </div>
              ))}
            </dl>
          </FormSection>
          <FormSection title="Contacts">
            <dl className="grid gap-5 text-sm sm:grid-cols-2">
              {[
                ["Phone Number", patient.contactPhone ?? "Not Recorded"],
                ["Contact Purpose", patient.contactPurpose ?? "Not Recorded"],
                ["Email", patient.email ?? "Not Recorded"],
                ["Address", patient.addressText ?? "Not Recorded"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                </div>
              ))}
            </dl>
          </FormSection>
          <FormSection title="Related People">
            {patient.relatedPeople.length ? (
              patient.relatedPeople.map((person, index) => (
                <div
                  key={index}
                  className="grid gap-1 rounded-md border p-4 text-sm"
                >
                  <span className="font-medium">{person.recordedName}</span>
                  <span>
                    {[
                      person.relationshipText,
                      person.purpose,
                      person.contactPhone,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </span>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No Related People Recorded
              </p>
            )}
          </FormSection>
        </div>
      )}
      {section === "history" && (
        <FormSection title="Registration Changes">
          {history.length ? (
            <ol className="grid gap-3">
              {history.map((item) => (
                <li
                  key={item.revision}
                  className="rounded-md border bg-card p-4 text-sm"
                >
                  <p className="font-medium">
                    {item.action === "registered"
                      ? "Patient Registered"
                      : "Details Updated"}{" "}
                    · Revision {item.revision}
                  </p>
                  <p className="mt-1 text-muted-foreground">
                    {profiles.find((profile) => profile.id === item.actorId)
                      ?.name ?? "Recording Account Unavailable"}{" "}
                    · {formatInstant(item.at, workspace.facility.timezone)}
                  </p>
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState title="No Changes Recorded" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
