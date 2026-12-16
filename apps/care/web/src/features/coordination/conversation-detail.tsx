"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { patientStore, patientRepository } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import type {
  ConversationView,
  ConversationMessage,
} from "@rikuj/care-contracts/conversation-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { documentStore } from "../documents/local-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import {
  conversationStore,
  canReadConversation,
  conversationRepository,
} from "./local-repository";
export function ConversationDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "messages" | "reply";
}) {
  const context = useLocalActionContext();
  const state = conversationStore.useValue();
  const record = state.conversations.find(
    (row) => row.publicId === publicId && canReadConversation(row, context),
  );
  if (!record)
    return <UnavailablePage title="Request Not Available In This Workspace" />;
  return <ConversationBody key={publicId} record={record} section={section} />;
}
function ConversationBody({
  record,
  section,
}: {
  record: ConversationView;
  section: "overview" | "messages" | "reply";
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const documents = documentStore.useValue();
  patientStore.useValue();
  const hospital = hospitalStore.useValue(),
    clinical = clinicalStore.useValue();
  const patient = patientRepository.get(context, record.patientId);
  const [body, setBody] = useState("");
  const [ids, setIds] = useState<string[]>([]);
  const [kind, setKind] =
    useState<Exclude<ConversationMessage["kind"], "request">>("reply");
  const [basis, setBasis] = useState(record.revision);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const clearDirty = useUnsavedChanges(Boolean(body) || ids.length > 0);
  const files = documents.documents.filter(
    (row) => row.patientId === record.patientId && inLocalScope(row, context),
  );
  const participant =
    record.createdBy === context.actorId || record.ownerId === context.actorId;
  const actor = (id: string) =>
    profiles.find((profile) => profile.id === id)?.name ??
    "Recording Account Unavailable";
  const canReply =
    participant &&
    (record.state === "open" || record.createdBy === context.actorId);
  const actualKind = record.state === "closed" ? "reopened" : kind;
  if (!patient)
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  if (section === "reply" && !canReply)
    return <UnavailablePage title="Response Is Not Available For This User" />;
  const related =
    record.contextKind === "hospital"
      ? hospital.cases.find(
          (r) =>
            r.publicId === record.contextReference &&
            r.patientId === record.patientId &&
            inLocalScope(r, context),
        )
      : record.contextKind === "consultation"
        ? clinical.consultations.find(
            (r) =>
              r.publicId === record.contextReference &&
              r.patientId === record.patientId &&
              inLocalScope(r, context),
          )
        : record.contextKind === "document"
          ? files.find((r) => r.publicId === record.contextReference)
          : patient;
  const relatedPage =
    record.contextKind === "hospital"
      ? "hospital.detail"
      : record.contextKind === "consultation"
        ? "clinical.detail"
        : record.contextKind === "document"
          ? "records.document"
          : "patient.detail";
  const relatedHref = related
    ? record.contextKind === "hospital"
      ? pageRegistry.build("hospital.detail", { stay: related.publicId })
      : record.contextKind === "consultation"
        ? pageRegistry.build("clinical.detail", {
            consultation: related.publicId,
          })
        : record.contextKind === "document"
          ? pageRegistry.build("records.document", {
              document: related.publicId,
            })
          : pageRegistry.build("patient.detail", { patient: record.patientId })
    : undefined;
  const contextLabel =
    record.contextKind === "hospital"
      ? "Hospital Stay"
      : record.contextKind === "consultation"
        ? "Consultation"
        : record.contextKind === "document"
          ? (files.find((f) => f.publicId === record.contextReference)?.name ??
            "Document")
          : "Patient Record";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={record.subject}
        reference={record.publicId}
        actions={
          canReply && section !== "reply" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("records.requestReply", {
                  request: record.publicId,
                })}
              >
                <ActionIcon intent="reply" />

                {record.state === "closed" ? "Reopen Request" : "Respond"}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {canReply && section !== "reply" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.requestReply", {
                    request: record.publicId,
                  })}
                >
                  <ActionIcon intent="reply" />

                  {record.state === "closed" ? "Reopen Request" : "Respond"}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.requests", {
                  patient: record.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Patient Requests
              </WorkspaceLink>
            </DropdownMenuItem>
            {relatedHref &&
              pageRegistry.isVisible(relatedPage, w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink href={relatedHref}>
                    <ActionIcon intent="open" />
                    Open Related Record
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Request Information">
            <RecordFieldList
              fields={[
                { key: "subject", label: "Request", value: record.subject },
                {
                  key: "state",
                  label: "State",
                  value: (
                    <StatusBadge
                      tone={record.state === "open" ? "warning" : "neutral"}
                    >
                      {record.state === "open" ? "Open" : "Closed"}
                    </StatusBadge>
                  ),
                },
                {
                  key: "patient",
                  label: "Patient",
                  value: patientDisplayName(patient),
                },
                {
                  key: "owner",
                  label: "Recipient",
                  value: actor(record.ownerId),
                },
                {
                  key: "context",
                  label: "Request Context",
                  value: contextLabel,
                },
                {
                  key: "requester",
                  label: "Requested By",
                  value: actor(record.createdBy),
                },
              ]}
            />
          </FormSection>
          <FormSection title="Original Request">
            <p className="whitespace-pre-wrap break-words text-sm">
              {record.messages.find((m) => m.kind === "request")?.body ??
                "Original Request Not Available"}
            </p>
          </FormSection>
        </>
      )}
      {section === "messages" && (
        <ol className="grid gap-4">
          {record.messages.map((message) => (
            <li
              key={message.publicId}
              className="rounded-lg border bg-card p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <p className="font-medium">{actor(message.actorId)}</p>
                <span className="text-xs text-muted-foreground">
                  {formatInstant(message.at, w.facility.timezone)}
                </span>
              </div>
              {message.kind !== "reply" && (
                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  {
                    {
                      request: "Request",
                      closed: "Request Closed",
                      reopened: "Request Reopened",
                    }[message.kind]
                  }
                </p>
              )}
              <p className="mt-3 whitespace-pre-wrap break-words text-sm leading-6">
                {message.body}
              </p>
              {message.documentIds.length > 0 && (
                <ul className="mt-3 flex flex-wrap gap-2">
                  {message.documentIds.map((id) => (
                    <li key={id}>
                      {files.some((file) => file.publicId === id) ? (
                        <Button asChild size="sm" variant="outline">
                          <WorkspaceLink
                            href={pageRegistry.build("records.document", {
                              document: id,
                            })}
                          >
                            {files.find((file) => file.publicId === id)?.name ??
                              "Attachment Not Available"}
                          </WorkspaceLink>
                        </Button>
                      ) : (
                        <span className="text-sm text-muted-foreground">
                          Attachment Not Available
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      )}
      {section === "reply" && canReply && (
        <form
          noValidate
          className="grid gap-4 rounded-lg border bg-card p-5"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const saved = conversationRepository.record(
                record.publicId,
                basis,
                actualKind,
                body,
                ids,
                context,
                key,
              );
              clearDirty();
              setBody("");
              setIds([]);
              setBasis(saved.revision);
              setKey(crypto.randomUUID());
              setKind("reply");
              setError("");
              setSuccess(
                actualKind === "reply"
                  ? "Reply Saved"
                  : actualKind === "closed"
                    ? "Request Closed"
                    : "Request Reopened",
              );
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Record Message",
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          {success && (
            <p role="status" className="text-sm text-primary">
              {success}
            </p>
          )}
          {basis !== record.revision && (
            <ErrorState title="New Messages Are Available. Load The Current Conversation Before Saving" />
          )}
          {record.state === "open" && record.createdBy === context.actorId && (
            <SelectionChip
              label="Action"
              value={kind}
              options={[
                { value: "reply", label: "Reply" },
                { value: "closed", label: "Close Request" },
              ]}
              onValueChange={(value) => {
                setKind(value as typeof kind);
                setSuccess("");
                setKey(crypto.randomUUID());
              }}
            />
          )}
          <FormField
            name="message"
            label={
              actualKind === "reply"
                ? "Reply"
                : actualKind === "closed"
                  ? "Closure Reason"
                  : "Reopening Reason"
            }
          >
            {(props) => (
              <Textarea
                {...props}
                value={body}
                onChange={(event) => {
                  setBody(event.target.value);
                  setSuccess("");
                  setKey(crypto.randomUUID());
                }}
              />
            )}
          </FormField>
          <FormMultiSelection
            name="documentIds"
            label="Attach Documents"
            values={ids}
            options={files.map((file) => ({
              value: file.publicId,
              label: file.name,
            }))}
            onValuesChange={(value) => {
              setIds(value);
              setSuccess("");
              setKey(crypto.randomUUID());
            }}
          />
          <FormActions>
            {basis !== record.revision && (
              <ReloadRecordButton onDiscard={() => clearDirty()} />
            )}
            <Button type="submit">
              {actualKind === "reply"
                ? "Send Reply"
                : actualKind === "closed"
                  ? "Close Request"
                  : "Reopen Request"}
            </Button>
          </FormActions>
        </form>
      )}
    </PageLayout>
  );
}
