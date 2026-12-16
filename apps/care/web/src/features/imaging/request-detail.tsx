"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useRouter } from "next/navigation";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { EmptyState } from "@rikuj/ui/page-state";
import { patientStore } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { inLocalScope } from "../local/action-context";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  imagingEventLabels,
  type ImagingRequestEvent,
} from "@rikuj/care-contracts/imaging-view";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingRepository,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
type ImagingSection =
  | "imaging.request"
  | "imaging.requestStudies"
  | "imaging.requestHistory"
  | "imaging.requestActivity";
export function ImagingRequestDetail({
  publicId,
  section = "imaging.request",
}: {
  publicId: string;
  section?: ImagingSection;
}) {
  const router = useRouter();
  patientStore.useValue();
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = imagingStore.useValue();
  const row = state.requests.find(
    (row) => row.publicId === publicId && imagingInScope(row, context),
  );
  const [kind, setKind] = useState<ImagingRequestEvent["kind"]>("accepted");
  const [source, setSource] = useState("");
  const [timing, setTiming] = useState("");
  const [note, setNote] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState("");
  const clear = useUnsavedChanges(Boolean(source || timing || note));
  const changed = () => setKey(crypto.randomUUID());
  if (!row || !pageRegistry.isVisible(section, w.displayContext))
    return (
      <UnavailablePage title="Imaging Request Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={row.publicId}
        title={pageRegistry.get(section).title}
        actions={
          section !== "imaging.requestActivity" &&
          pageRegistry.isVisible(
            "imaging.requestActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("imaging.requestActivity", {
                  request: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Request Event
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {pageRegistry.isVisible("imaging.studyNew", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("imaging.studyNew", {
                    request: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Source Study
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {row.subject.basis === "local_patient" &&
              pageRegistry.isVisible("patient.detail", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("patient.detail", {
                      patient: row.subject.patientId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Open Patient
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
              value: imagingSubjectLabel(row, context),
            },
            {
              key: "exam",
              label: "Requested Examination",
              value: row.examination,
            },
            {
              key: "event",
              label: "Latest Source Event",
              value: row.events.at(-1)
                ? imagingEventLabels[row.events.at(-1)!.kind]
                : "Received Request",
            },
          ]}
        />
      </FormSection>
      {section === "imaging.request" && (
        <>
          <FormSection title="Request Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {[
                [
                  "Source Issuer",
                  row.subject.basis === "source_only"
                    ? row.subject.sourceIssuer
                    : undefined,
                ],
                [
                  "Source Patient Reference",
                  row.subject.basis === "source_only"
                    ? row.subject.sourcePatientReference
                    : undefined,
                ],
                ["Requested Anatomy", row.requestedAnatomy],
                ["Requested Side", row.requestedSide],
                ["Requesting Doctor", row.requestingDoctor],
                ["Source Request Reference", row.sourceReference],
                ["Source Timing", row.sourceTimingText],
                ["Source Context", row.sourceContext],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                  </div>
                ))}
            </dl>
          </FormSection>
        </>
      )}
      {section === "imaging.requestStudies" && (
        <FormSection title="Recorded Studies">
          {!state.studies.some(
            (study) =>
              study.requestId === row.publicId && inLocalScope(study, context),
          ) && <EmptyState title="No Source Studies Recorded" />}
          <div className="grid gap-3">
            {state.studies
              .filter(
                (study) =>
                  study.requestId === row.publicId &&
                  inLocalScope(study, context),
              )
              .map((study) => (
                <WorkspaceLink
                  key={study.publicId}
                  className="text-sm font-medium text-primary hover:underline"
                  href={pageRegistry.build("imaging.study", {
                    study: study.publicId,
                  })}
                >
                  {study.examination}
                </WorkspaceLink>
              ))}
          </div>
        </FormSection>
      )}
      {section === "imaging.requestHistory" && (
        <FormSection title="Request Event History">
          {row.events.length ? (
            row.events
              .slice()
              .reverse()
              .map((event, index) => (
                <article key={index} className="rounded-md border p-4 text-sm">
                  <h3 className="font-medium">
                    {imagingEventLabels[event.kind]}
                  </h3>
                  <p className="mt-2">
                    {event.sourceParty} · {event.sourceTimingText}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap">{event.note}</p>
                  <p className="mt-2 text-muted-foreground">
                    Recorded:{" "}
                    {formatInstant(event.recordedAt, w.facility.timezone)} ·{" "}
                    {profiles.find((p) => p.id === event.recordedBy)?.name ??
                      "Recording Account Unavailable"}
                  </p>
                </article>
              ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Source Event Recorded
            </p>
          )}
        </FormSection>
      )}
      {section === "imaging.requestActivity" && (
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              imagingRepository.event(
                publicId,
                kind,
                source,
                timing,
                note,
                context,
                key,
              );
              clear();
              setSource("");
              setTiming("");
              setNote("");
              setKey(crypto.randomUUID());
              setError("");
              router.replace(
                pageRegistry.build("imaging.requestHistory", {
                  request: publicId,
                }),
              );
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Unable To Record Source Event",
              );
            }
          }}
        >
          <FormSection title="Record Request Event">
            {error && <ErrorState title={error} />}
            <FormSelection
              name="requestEvent"
              label="Source Event"
              value={kind}
              options={Object.entries(imagingEventLabels).map(
                ([value, label]) => ({ value, label }),
              )}
              onValueChange={(value) => {
                setKind(value as typeof kind);
                changed();
              }}
            />
            <FormField name="sourceParty" label="Source Party">
              {(props) => (
                <Input
                  {...props}
                  value={source}
                  onChange={(event) => {
                    setSource(event.target.value);
                    changed();
                  }}
                />
              )}
            </FormField>
            <FormField name="sourceEventTiming" label="Source Event Timing">
              {(props) => (
                <Input
                  {...props}
                  value={timing}
                  onChange={(event) => {
                    setTiming(event.target.value);
                    changed();
                  }}
                />
              )}
            </FormField>
            <FormField name="sourceEventContext" label="Source Event Context">
              {(props) => (
                <Textarea
                  {...props}
                  value={note}
                  onChange={(event) => {
                    setNote(event.target.value);
                    changed();
                  }}
                />
              )}
            </FormField>
          </FormSection>
          <FormActions>
            <Button type="submit">Record Source Event</Button>
          </FormActions>
        </form>
      )}
    </PageLayout>
  );
}
