"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { DocumentPanel } from "../documents/document-panel";
import { useContact } from "./use-contact";
export function ConsultationRecords({
  publicId,
  section,
}: {
  publicId: string;
  section: "notes" | "documents";
}) {
  const w = useWorkspace(),
    contact = useContact(publicId);
  if (!contact) return <UnavailablePage title="Consultation Is Unavailable" />;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(
            section === "notes" ? "clinical.notes" : "clinical.documents",
          ).title
        }
        reference={contact.publicId}
      />
      {section === "documents" ? (
        <DocumentPanel
          patientId={contact.patientId}
          consultationId={contact.publicId}
        />
      ) : contact.notes.length ? (
        <FormSection title="Notes And Addenda">
          <RecordVersionList
            entries={[...contact.notes].reverse().map((note) => ({
              key: note.publicId,
              link: (
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("clinical.noteVersion", {
                    consultation: contact.publicId,
                    note: note.publicId,
                  })}
                >
                  Version {note.version}
                </WorkspaceLink>
              ),
              description:
                (note.kind === "addendum" ? "Addendum" : "Consultation Note") +
                " · " +
                (note.attestation ? "Signed" : "Saved Draft"),
              recorded: formatInstant(note.authoredAt, w.facility.timezone),
              reason: note.reason ?? "Original Note",
            }))}
          />
        </FormSection>
      ) : (
        <EmptyState title="No Note Recorded" />
      )}
    </PageLayout>
  );
}
