"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { EmptyState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { PatientPage, useScopedPatient } from "./patient-page";
export function PatientPeople({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const patient = useScopedPatient(publicId);
  return (
    <PatientPage
      publicId={publicId}
      pageKey="patient.people"
      actions={
        w.displayContext.capabilities.has("care.registration.correct") ? (
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("patient.edit", { patient: publicId })}
            >
              <ActionIcon intent="edit" />
              Edit Contacts
            </WorkspaceLink>
          </Button>
        ) : undefined
      }
    >
      <FormSection title="Patient Contact">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            ["Phone Number", patient?.contactPhone],
            ["Contact Purpose", patient?.contactPurpose],
            ["Email", patient?.email],
            ["Address", patient?.addressText],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="mt-1 whitespace-pre-wrap">
                {value ?? "Not Recorded"}
              </dd>
            </div>
          ))}
        </dl>
      </FormSection>
      <FormSection title="Related People">
        {patient?.relatedPeople.length ? (
          patient.relatedPeople.map((person, index) => (
            <article
              key={index}
              className="grid gap-3 rounded-md border p-4 sm:grid-cols-2"
            >
              <div>
                <p className="font-medium">{person.recordedName}</p>
                <p className="text-sm text-muted-foreground">
                  {person.relationshipText ?? "Relationship Not Recorded"}
                </p>
              </div>
              <dl className="text-sm">
                <dt className="text-muted-foreground">Purpose</dt>
                <dd>{person.purpose}</dd>
                <dt className="mt-2 text-muted-foreground">Phone Number</dt>
                <dd>{person.contactPhone ?? "Not Recorded"}</dd>
              </dl>
            </article>
          ))
        ) : (
          <EmptyState title="No Related People Recorded" />
        )}
      </FormSection>
    </PatientPage>
  );
}
