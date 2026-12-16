"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { clinicalRepository } from "./local-repository";
import { useLocalActionContext as useContext } from "../local/use-action-context";
import { useEffect, useId, useState } from "react";
import { useRouter } from "next/navigation";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Textarea } from "@rikuj/ui/textarea";
import { Input } from "@rikuj/ui/input";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { DocumentPanel } from "../documents/document-panel";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useContact } from "./use-contact";
export function ConsultationEditor({ publicId }: { publicId: string }) {
  const context = useContext();
  const contact = useContact(publicId);
  if (!contact)
    return <UnavailablePage title="Consultation Not Found In This Workspace" />;
  if (contact.clinicianId !== context.actorId)
    return (
      <UnavailablePage title="Only The Assigned Doctor Can Edit This Consultation" />
    );
  return (
    <EditorBody key={`${context.actorId}/${publicId}`} contact={contact} />
  );
}
function EditorBody({ contact }: { contact: ConsultationView }) {
  const w = useWorkspace();
  const context = useContext();
  const router = useRouter();
  const uid = useId();
  const latest = contact.notes.at(-1);
  const addendum = contact.notes.some((note) => note.attestation);
  const [text, setText] = useState(
    latest && !latest.attestation ? latest.bodyText : "",
  );
  const [reason, setReason] = useState(
    latest && !latest.attestation ? (latest.reason ?? "") : "",
  );
  const [base, setBase] = useState(latest?.version ?? 0);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const [commandId, setCommandId] = useState(() => crypto.randomUUID());
  const { setDirty: setWorkspaceDirty } = w;
  useEffect(() => {
    setWorkspaceDirty(uid, dirty);
    return () => setWorkspaceDirty(uid, false);
  }, [uid, dirty, setWorkspaceDirty]);
  const patient = patientStore
    .useValue()
    .patients.find(
      (patient) =>
        patient.publicId === contact.patientId &&
        patient.organizationId === contact.organizationId,
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={addendum ? "Addendum" : "Consultation Note"}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="clinical.edit"
            parameters={{ consultation: contact.publicId }}
          />
        }
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("patient.detail", {
                patient: contact.patientId,
              })}
            >
              <ActionIcon intent="open" />
              Open Patient
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="font-medium">
          {patient ? patientDisplayName(patient) : contact.patientId}
        </span>
        <span className="text-muted-foreground">{w.profile.name}</span>
        <StatusBadge tone={dirty ? "warning" : "neutral"}>
          {dirty ? "Unsaved" : saved ? "Saved" : "Draft"}
        </StatusBadge>
      </div>
      {error && (
        <ErrorState
          title={error}
          action={
            (latest?.version ?? 0) !== base ? (
              <ReloadRecordButton
                onDiscard={() => {
                  setDirty(false);
                  setWorkspaceDirty(uid, false);
                }}
              />
            ) : undefined
          }
        />
      )}
      <FormSection title={addendum ? "Correction Details" : "Manual Note"}>
        <form
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const note = clinicalRepository.save(
                contact.publicId,
                {
                  bodyText: text,
                  kind: addendum ? "addendum" : "consultation",
                  reason,
                },
                base,
                context,
                commandId,
              );
              setBase(note.version);
              setDirty(false);
              setWorkspaceDirty(uid, false);
              setSaved(true);
              setCommandId(crypto.randomUUID());
              setError("");
            } catch (e) {
              setError(e instanceof Error ? e.message : "Unable To Save Note");
            }
          }}
        >
          {addendum && (
            <FormField name="reason" label="Reason For Addendum">
              {(props) => (
                <Input
                  {...props}
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    setDirty(true);
                    setSaved(false);
                  }}
                />
              )}
            </FormField>
          )}
          <FormField name="bodyText" label="Clinical Note">
            {(props) => (
              <Textarea
                {...props}
                className="min-h-80 leading-7"
                value={text}
                placeholder={
                  addendum
                    ? "Add The Correction Without Rewriting The Signed Note"
                    : "Presenting Concern\nHistory\nExamination\nAssessment\nPlan"
                }
                onChange={(event) => {
                  setText(event.target.value);
                  setDirty(true);
                  setSaved(false);
                }}
              />
            )}
          </FormField>
          <FormActions>
            <Button type="submit" variant="outline">
              Save Draft
            </Button>
            <Button
              type="button"
              disabled={dirty || !latest || Boolean(latest.attestation)}
              onClick={() => {
                if (latest)
                  router.push(
                    pageRegistry.build("clinical.signreview", {
                      consultation: contact.publicId,
                      version: latest.publicId,
                    }),
                  );
              }}
            >
              Review Saved Version
            </Button>
          </FormActions>
        </form>
      </FormSection>
      <DocumentPanel
        patientId={contact.patientId}
        consultationId={contact.publicId}
      />
    </PageLayout>
  );
}
