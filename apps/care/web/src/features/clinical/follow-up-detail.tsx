"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { followUpDisplaySource } from "./follow-up-source-label";
import { useRouter } from "next/navigation";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  followUpStateLabels,
  followUpEventLabels,
  pendingFollowUpHandover,
  type FollowUpView,
  type FollowUpAction,
} from "@rikuj/care-contracts/follow-up-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import {
  followUpStore,
  canReadFollowUp,
  followUpRepository,
} from "./follow-up-repository";
import { FollowUpHandover } from "./follow-up-handover";
type Section = "overview" | "history" | "action" | "handover";
export function FollowUpDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: Section;
}) {
  const context = useLocalActionContext();
  const state = followUpStore.useValue();
  patientStore.useValue();
  const record = state.items.find(
    (row) => row.publicId === publicId && canReadFollowUp(row, context),
  );
  if (!record)
    return (
      <UnavailablePage title="Follow-Up Not Available In This Workspace" />
    );
  return (
    <FollowUpBody
      key={`${context.actorId}/${context.facilityId}/${publicId}/${section}`}
      record={record}
      section={section}
    />
  );
}
function FollowUpBody({
  record,
  section,
}: {
  record: FollowUpView;
  section: Section;
}) {
  const router = useRouter();
  const w = useWorkspace();
  const context = useLocalActionContext();
  const patients = patientStore.useValue();
  const patient = patients.patients.find(
    (row) =>
      row.publicId === record.patientId &&
      row.organizationId === record.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const [basis, setBasis] = useState(record.revision);
  const [action, setAction] = useState<FollowUpAction>();
  const [note, setNote] = useState("");
  const [evidence, setEvidence] = useState("");
  const [error, setError] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const clearDirty = useUnsavedChanges(
    Boolean(action) || Boolean(note) || Boolean(evidence),
  );
  const closed = record.state === "resolved" || record.state === "cancelled";
  const options: { value: FollowUpAction; label: string }[] = [];
  if (closed) {
    if (record.createdBy === context.actorId)
      options.push({ value: "reopened", label: "Reopen For Acceptance" });
  } else {
    if (record.ownerId === context.actorId) {
      if (record.state === "proposed")
        options.push({ value: "accepted", label: "Accept This Work" });
      else
        options.push(
          { value: "in_progress", label: "Record Progress" },
          { value: "resolved", label: "Record Resolution" },
          { value: "deferred", label: "Record Deferral" },
        );
    }
    if (record.createdBy === context.actorId)
      options.push({ value: "cancelled", label: "Cancel Follow-Up" });
  }
  const chosen =
    options.find((option) => option.value === action)?.value ??
    options[0]?.value;
  const source = record.source;
  const sourceRoute =
    source.kind === "patient"
      ? {
          key: "patient.detail" as const,
          href: pageRegistry.build("patient.detail", {
            patient: record.patientId,
          }),
        }
      : source.kind === "consultation"
        ? {
            key: "clinical.detail" as const,
            href: pageRegistry.build("clinical.detail", {
              consultation: source.id,
            }),
          }
        : source.kind === "report" && source.itemId && source.version
          ? {
              key: "clinical.reportReview" as const,
              href: pageRegistry.build("clinical.reportReview", {
                request: source.id,
                item: source.itemId,
                version: String(source.version),
              }),
            }
          : source.kind === "work" && source.version
            ? {
                key: "clinical.workVersion" as const,
                href: pageRegistry.build("clinical.workVersion", {
                  work: source.id,
                  version: String(source.version),
                }),
              }
            : source.kind === "prescription" && source.version
              ? {
                  key: "clinical.prescriptionVersion" as const,
                  href: pageRegistry.build("clinical.prescriptionVersion", {
                    prescription: source.id,
                    version: String(source.version),
                  }),
                }
              : undefined;
  if (section === "action" && !chosen)
    return <UnavailablePage title="No Follow-Up Action Is Available" />;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={record.publicId}
        title={
          pageRegistry.get(
            section === "history"
              ? "clinical.followUpHistory"
              : section === "action"
                ? "clinical.followUpAction"
                : section === "handover"
                  ? "clinical.followUpHandover"
                  : "clinical.followUpDetail",
          ).title
        }
        actions={
          section !== "handover" &&
          pendingFollowUpHandover(record)?.receiverId === context.actorId ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("clinical.followUpHandover", {
                  followup: record.publicId,
                })}
              >
                <ActionIcon intent="review" />
                Review Handover
              </WorkspaceLink>
            </Button>
          ) : section !== "action" && chosen ? (
            <Button variant="outline" asChild>
              <WorkspaceLink
                href={pageRegistry.build("clinical.followUpAction", {
                  followup: record.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Action
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <FormSection title="Work Context">
          <RecordFieldList
            fields={[
              {
                key: "action",
                label: "Remaining Action",
                value: record.actionText,
              },
              {
                key: "patient",
                label: "Patient",
                value: patient ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("patient.detail", {
                      patient: record.patientId,
                    })}
                  >
                    {patientDisplayName(patient)}
                  </WorkspaceLink>
                ) : (
                  "Patient Unavailable"
                ),
              },
              {
                key: "state",
                label: "State",
                value: (
                  <StatusBadge
                    tone={
                      record.state === "resolved"
                        ? "success"
                        : record.state === "deferred"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {followUpStateLabels[record.state]}
                  </StatusBadge>
                ),
              },
              { key: "reason", label: "Reason", value: record.reasonText },
              {
                key: "function",
                label: "Responsible Function",
                value: record.maintainingFunction,
              },
              {
                key: "receiver",
                label: "Intended Receiver",
                value:
                  profiles.find((profile) => profile.id === record.ownerId)
                    ?.name ?? "Receiver Account Unavailable",
              },
              {
                key: "author",
                label: "Proposed By",
                value:
                  profiles.find((profile) => profile.id === record.createdBy)
                    ?.name ?? "Recording Account Unavailable",
              },
              {
                key: "date",
                label: "Stated Review Date",
                value: record.intendedOn
                  ? formatCivilDate(record.intendedOn)
                  : "Not Stated",
              },
              {
                key: "source",
                label: "Source At Proposal",
                value:
                  sourceRoute &&
                  pageRegistry.isVisible(sourceRoute.key, w.displayContext) ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={sourceRoute.href}
                    >
                      {followUpDisplaySource(record.sourceLabel, record.source)}
                    </WorkspaceLink>
                  ) : (
                    followUpDisplaySource(record.sourceLabel, record.source)
                  ),
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Handoff And Action History">
          <ol className="grid gap-3">
            {record.events.map((event, index) => (
              <li key={index} className="rounded-md border p-4 text-sm">
                <p className="font-medium">{followUpEventLabels[event.kind]}</p>
                <p className="mt-2 whitespace-pre-wrap">{event.note}</p>
                {event.resolutionEvidence && (
                  <p className="mt-2 whitespace-pre-wrap">
                    Evidence: {event.resolutionEvidence}
                  </p>
                )}
                <p className="mt-2 text-xs text-muted-foreground">
                  {profiles.find((profile) => profile.id === event.actorId)
                    ?.name ?? "Recording Account Unavailable"}{" "}
                  · {formatInstant(event.at, w.facility.timezone)}
                </p>
              </li>
            ))}
          </ol>
        </FormSection>
      )}
      {section === "handover" && <FollowUpHandover record={record} />}
      {section === "action" && chosen && (
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const saved = followUpRepository.record(
                record.publicId,
                basis,
                chosen,
                note,
                evidence,
                context,
                key,
              );
              clearDirty();
              setNote("");
              setEvidence("");
              setAction(undefined);
              setBasis(saved.revision);
              setKey(crypto.randomUUID());
              setError("");
              router.push(
                pageRegistry.build("clinical.followUpHistory", {
                  followup: record.publicId,
                }),
              );
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Unable To Record Follow-Up Action",
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormSelection
            name="followUpAction"
            label="Action"
            value={chosen}
            options={options}
            onValueChange={(value) => {
              setAction(value as FollowUpAction);
              setKey(crypto.randomUUID());
            }}
          />
          {chosen !== "accepted" && (
            <FormField name="actionNote" label="Action Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={note}
                  onChange={(event) => {
                    setNote(event.target.value);
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
          )}
          {chosen === "resolved" && (
            <FormField
              name="resolutionEvidence"
              label="Evidence Supporting Resolution"
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={evidence}
                  onChange={(event) => {
                    setEvidence(event.target.value);
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
          )}
          <FormActions>
            <Button variant="outline" asChild>
              <WorkspaceLink
                href={pageRegistry.build("clinical.followUpDetail", {
                  followup: record.publicId,
                })}
              >
                Cancel
              </WorkspaceLink>
            </Button>
            {basis !== record.revision && (
              <ReloadRecordButton onDiscard={() => clearDirty()} />
            )}
            <Button type="submit">
              {options.find((option) => option.value === chosen)?.label}
            </Button>
          </FormActions>
        </form>
      )}
    </PageLayout>
  );
}
