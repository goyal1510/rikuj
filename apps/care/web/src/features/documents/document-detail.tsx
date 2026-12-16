"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, EmptyState, UnavailablePage } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatInstant } from "@rikuj/values/instant";
import { documentStore } from "./local-repository";
import { correctionStore, correctionsFor } from "./correction-repository";
import { useDocumentDownload } from "./use-document-download";
import { patientStore, patientRepository } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
export function DocumentDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "related";
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const state = documentStore.useValue(),
    clinical = clinicalStore.useValue(),
    corrections = correctionStore.useValue();
  patientStore.useValue();
  const download = useDocumentDownload();
  const record = state.documents.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = record
    ? patientRepository.get(context, record.patientId)
    : undefined;
  if (!record || !patient)
    return <UnavailablePage title="Document Not Available In This Workspace" />;
  const contact = clinical.consultations.find(
    (r) =>
      r.publicId === record.consultationId &&
      r.patientId === record.patientId &&
      inLocalScope(r, context),
  );
  const requests = pageRegistry.isVisible(
    "records.correction",
    w.displayContext,
  )
    ? correctionsFor(corrections, context).filter(
        (r) => r.source.kind === "document" && r.source.id === publicId,
      )
    : [];
  const canCorrect = pageRegistry.isVisible(
    "records.documentCorrectionNew",
    w.displayContext,
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={record.publicId}
        title={record.name}
        actions={
          <Button
            className="hidden lg:inline-flex"
            disabled={Boolean(download.busyId)}
            onClick={() => download.start(publicId)}
          >
            <ActionIcon intent="download" />

            {download.busyId ? "Opening File…" : "Download Original"}
          </Button>
        }
        secondaryActions={
          <>
            <DropdownMenuItem
              className="lg:hidden"
              disabled={Boolean(download.busyId)}
              onSelect={() => {
                void download.start(publicId);
              }}
            >
              <ActionIcon intent="download" />

              {download.busyId ? "Opening File…" : "Download Original"}
            </DropdownMenuItem>
            {canCorrect && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.documentCorrectionNew", {
                    document: publicId,
                  })}
                >
                  <ActionIcon intent="correction" />
                  Request Correction
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.documents", {
                  patient: record.patientId,
                })}
              >
                <ActionIcon intent="document" />
                Patient Documents
              </WorkspaceLink>
            </DropdownMenuItem>
          </>
        }
      />
      {download.error && <ErrorState title={download.error} />}
      {section === "overview" && (
        <FormSection title="Document Information">
          <RecordFieldList
            fields={[
              { key: "name", label: "File Name", value: record.name },
              {
                key: "state",
                label: "State",
                value: <StatusBadge tone="neutral">Received</StatusBadge>,
              },
              {
                key: "patient",
                label: "Patient",
                value: patientDisplayName(patient),
              },
              { key: "purpose", label: "Purpose", value: record.purpose },
              { key: "format", label: "File Format", value: record.type },
              {
                key: "size",
                label: "File Size",
                value: `${Math.ceil(record.size / 1024)} KB`,
              },
              {
                key: "at",
                label: "Received At",
                value: formatInstant(record.at, w.facility.timezone),
              },
              {
                key: "actor",
                label: "Uploaded By",
                value:
                  profiles.find((p) => p.id === record.actorId)?.name ??
                  "Recording Account Unavailable",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "related" && (
        <>
          <FormSection title="Patient And Consultation">
            <div className="flex flex-wrap gap-2">
              <Button asChild variant="outline">
                <WorkspaceLink
                  href={pageRegistry.build("patient.documents", {
                    patient: record.patientId,
                  })}
                >
                  Patient Documents
                </WorkspaceLink>
              </Button>
              {contact &&
                pageRegistry.isVisible("clinical.detail", w.displayContext) && (
                  <Button asChild variant="outline">
                    <WorkspaceLink
                      href={pageRegistry.build("clinical.detail", {
                        consultation: contact.publicId,
                      })}
                    >
                      Linked Consultation
                    </WorkspaceLink>
                  </Button>
                )}
            </div>
            {!contact && (
              <p className="text-sm text-muted-foreground">
                No Available Consultation Link
              </p>
            )}
          </FormSection>
          {pageRegistry.isVisible("records.corrections", w.displayContext) && (
            <FormSection title="Correction Requests">
              {requests.length ? (
                <ul className="grid gap-3">
                  {requests.map((r) => (
                    <li key={r.publicId}>
                      <WorkspaceLink
                        className="font-medium text-primary hover:underline"
                        href={pageRegistry.build("records.correction", {
                          request: r.publicId,
                        })}
                      >
                        {r.title}
                      </WorkspaceLink>
                    </li>
                  ))}
                </ul>
              ) : (
                <EmptyState title="No Available Correction Requests" />
              )}
            </FormSection>
          )}
        </>
      )}
    </PageLayout>
  );
}
