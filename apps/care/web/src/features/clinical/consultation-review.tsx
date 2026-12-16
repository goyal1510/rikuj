"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { ConsultationHistoryStatements } from "./history-statements";
import { ConsultationAssessments } from "./assessments";
import { ConsultationObservations } from "./observations";
import { clinicalCaptureHref } from "./capture-context";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, EmptyState, UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { clinicalRepository } from "./local-repository";
import { useLocalActionContext as useContext } from "../local/use-action-context";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { useContact } from "./use-contact";
import { schedulingStore } from "../scheduling/local-repository";
import { consultationArrival } from "./consultation-arrival";
export function ConsultationReview({
  publicId,
  versionId,
  allowSign = true,
}: {
  publicId: string;
  versionId?: string;
  allowSign?: boolean;
}) {
  const context = useContext();
  const w = useWorkspace();
  const router = useRouter();
  const contact = useContact(publicId);
  const scheduling = schedulingStore.useValue();
  const [error, setError] = useState("");
  const patients = patientStore.useValue().patients;
  const patient = patients.find(
    (patient) =>
      patient.publicId === contact?.patientId &&
      patient.organizationId === context.organizationId,
  );
  if (!contact)
    return <UnavailablePage title="Consultation Not Found In This Workspace" />;
  const arrival = consultationArrival(
    contact,
    scheduling.attendances,
    patients,
    context,
  );
  const notes = versionId
    ? contact.notes.filter((note) => note.publicId === versionId)
    : contact.notes.filter((note) => note.attestation);
  if (versionId && !notes.length)
    return <UnavailablePage title="Note Version Not Found In This Workspace" />;
  const latest = contact.notes.at(-1);
  const editorLabel =
    latest && !latest.attestation
      ? "Continue Draft"
      : notes.length
        ? "Add Addendum"
        : "Draft Note";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(
            versionId ? "clinical.signreview" : "clinical.detail",
          ).title
        }
        reference={contact.publicId}
        actions={
          !versionId && context.actorId === contact.clinicianId ? (
            <Button asChild className="hidden lg:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("clinical.edit", {
                  consultation: publicId,
                })}
              >
                <ActionIcon intent="edit" />

                {editorLabel}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.detail", {
                  patient: contact.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Open Patient
              </WorkspaceLink>
            </DropdownMenuItem>
            {!versionId &&
              context.actorId === contact.clinicianId &&
              pageRegistry.isVisible(
                "clinical.investigationNew",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={clinicalCaptureHref("clinical.investigationNew", {
                      patientId: contact.patientId,
                      consultationId: contact.publicId,
                    })}
                  >
                    <ActionIcon intent="create" />
                    New Investigation Request
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}

            {!versionId &&
              context.actorId === contact.clinicianId &&
              pageRegistry.isVisible(
                "clinical.prescriptionNew",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={clinicalCaptureHref("clinical.prescriptionNew", {
                      patientId: contact.patientId,
                      consultationId: contact.publicId,
                    })}
                  >
                    <ActionIcon intent="create" />
                    New Prescription
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {!versionId &&
              context.actorId === contact.clinicianId &&
              pageRegistry.isVisible("clinical.workNew", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={clinicalCaptureHref("clinical.workNew", {
                      patientId: contact.patientId,
                      consultationId: contact.publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Clinical Work
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {!versionId &&
              context.actorId === contact.clinicianId &&
              pageRegistry.isVisible("clinical.planNew", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={clinicalCaptureHref("clinical.planNew", {
                      patientId: contact.patientId,
                      consultationId: contact.publicId,
                    })}
                  >
                    <ActionIcon intent="create" />
                    New Treatment Plan
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {!versionId && context.actorId === contact.clinicianId && (
              <DropdownMenuItem asChild className="lg:hidden">
                <WorkspaceLink
                  href={pageRegistry.build("clinical.edit", {
                    consultation: publicId,
                  })}
                >
                  <ActionIcon intent="edit" />

                  {editorLabel}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {!!contact.notes.length && !notes.length && (
        <EmptyState
          title={
            contact.notes.length
              ? "No Signed Note Available"
              : "No Note Recorded"
          }
        />
      )}
      <FormSection title="Consultation Context">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Patient</dt>
            <dd>
              {patient ? patientDisplayName(patient) : "Patient Unavailable"}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Note State</dt>
            <dd>
              <StatusBadge tone={latest?.attestation ? "success" : "neutral"}>
                {!latest
                  ? "No Note Recorded"
                  : latest.attestation
                    ? "Latest Note Signed"
                    : "Latest Saved Draft"}
              </StatusBadge>
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Assigned Doctor</dt>
            <dd>
              {profiles.find((profile) => profile.id === contact.clinicianId)
                ?.name ?? "Assigned Doctor Unavailable"}
            </dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Started At</dt>
            <dd>{formatInstant(contact.startedAt, w.facility.timezone)}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Recorded Arrival</dt>
            <dd>
              {arrival &&
              pageRegistry.isVisible(
                "schedule.arrivalDetail",
                w.displayContext,
              ) ? (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("schedule.arrivalDetail", {
                    attendance: arrival.publicId,
                  })}
                >
                  {arrival.entryRoute === "walk_in" ? "Walk-In" : "Booked"} ·{" "}
                  {formatInstant(arrival.recordedAt, w.facility.timezone)}
                </WorkspaceLink>
              ) : (
                "Unavailable In This Context"
              )}
            </dd>
          </div>
        </dl>
      </FormSection>
      {!versionId && (
        <ConsultationObservations key={contact.publicId} contact={contact} />
      )}
      {!versionId && (
        <ConsultationHistoryStatements
          key={`history/${contact.publicId}`}
          contact={contact}
        />
      )}
      {!versionId && (
        <ConsultationAssessments
          key={`assessment/${contact.publicId}`}
          contact={contact}
        />
      )}
      {error && <ErrorState title={error} />}
      <div className="grid gap-5">
        {notes.map((note) => (
          <FormSection
            key={note.publicId}
            title={`${note.kind === "addendum" ? "Addendum" : "Consultation Note"} · Version ${note.version}`}
          >
            <div className="flex items-center gap-3">
              <StatusBadge tone={note.attestation ? "success" : "neutral"}>
                {note.attestation ? "Signed" : "Saved Draft"}
              </StatusBadge>
              <span className="text-sm">
                {profiles.find((profile) => profile.id === note.authorId)
                  ?.name ?? "Author Unavailable"}
              </span>
            </div>
            {note.reason && <p className="text-sm">Reason: {note.reason}</p>}
            <div className="whitespace-pre-wrap text-sm leading-7">
              {note.bodyText}
            </div>
            {note.attestation && (
              <p className="text-xs text-muted-foreground">
                Signed ·{" "}
                {formatInstant(note.attestation.at, w.facility.timezone)}
              </p>
            )}
            {versionId &&
              allowSign &&
              !note.attestation &&
              context.actorId === contact.clinicianId && (
                <FormActions>
                  <Button variant="outline" asChild>
                    <WorkspaceLink
                      href={pageRegistry.build("clinical.edit", {
                        consultation: publicId,
                      })}
                    >
                      Back To Editor
                    </WorkspaceLink>
                  </Button>
                  <Button
                    onClick={() => {
                      try {
                        clinicalRepository.sign(
                          publicId,
                          note.publicId,
                          context,
                          `sign/${note.publicId}`,
                        );
                        router.replace(
                          pageRegistry.build("clinical.detail", {
                            consultation: publicId,
                          }),
                        );
                      } catch (e) {
                        setError(
                          e instanceof Error
                            ? e.message
                            : "Unable To Sign Note",
                        );
                      }
                    }}
                  >
                    Sign This Version
                  </Button>
                </FormActions>
              )}
          </FormSection>
        ))}
      </div>
    </PageLayout>
  );
}
