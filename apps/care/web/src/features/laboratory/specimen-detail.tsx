"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useRouter } from "next/navigation";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { StatusBadge } from "@rikuj/ui/chips";
import { EmptyState } from "@rikuj/ui/page-state";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { profiles } from "../../config/workspace";
import { patientStore } from "../patients/local-repository";
import { inLocalScope } from "../local/action-context";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  laboratoryStore,
  laboratoryRepository,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
export function SpecimenDetail({
  publicId,
  section = "lab.specimen",
}: {
  publicId: string;
  section?: "lab.specimen" | "lab.specimenHistory" | "lab.specimenActivity";
}) {
  const router = useRouter();
  patientStore.useValue();
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = laboratoryStore.useValue();
  const specimen = state.specimens.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const request = state.requests.find(
    (row) =>
      row.publicId === specimen?.requestId && labRequestInScope(row, context),
  );
  const [kind, setKind] = useState<"received" | "rejected">("received");
  const [source, setSource] = useState("");
  const [timing, setTiming] = useState("");
  const [reason, setReason] = useState("");
  const clear = useUnsavedChanges(Boolean(source || timing || reason));
  const [error, setError] = useState("");
  if (
    !specimen ||
    !request ||
    !pageRegistry.isVisible(section, w.displayContext)
  )
    return <UnavailablePage title="Specimen Not Available In This Workspace" />;
  const remaining = (["received", "rejected"] as const).filter(
    (value) =>
      !specimen.events.some((event) => event.kind === value) &&
      !(
        value === "received" &&
        specimen.events.some((event) => event.kind === "rejected")
      ),
  );
  const chosen = remaining.includes(kind) ? kind : remaining[0];
  const priorSpecimen = specimen.replacementOf
    ? state.specimens.find(
        (r) =>
          r.publicId === specimen.replacementOf &&
          r.requestId === request.publicId &&
          inLocalScope(r, context),
      )
    : undefined;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={specimen.publicId}
        title={pageRegistry.get(section).title}
        actions={
          section !== "lab.specimenActivity" &&
          remaining.includes("received") ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.specimenActivity", {
                  specimen: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Receiving Event
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "lab.specimenActivity" && chosen === "rejected" && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("lab.specimenActivity", {
                    specimen: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Rejection Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.requestSpecimens", {
                  request: request.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Request Specimens
              </WorkspaceLink>
            </DropdownMenuItem>
          </>
        }
      />
      <FormSection title="Specimen Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: labSubjectLabel(request, context),
            },
            {
              key: "label",
              label: "Specimen Label",
              value: specimen.labelText,
            },
            {
              key: "receipt",
              label: "Receiving Account",
              value: (
                <StatusBadge
                  tone={
                    specimen.events.some((e) => e.kind === "rejected")
                      ? "warning"
                      : specimen.events.length
                        ? "neutral"
                        : "warning"
                  }
                >
                  {specimen.events.some((e) => e.kind === "rejected")
                    ? "Rejection Recorded"
                    : specimen.events.length
                      ? "Receipt Recorded"
                      : "Not Recorded"}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {section === "lab.specimen" && (
        <>
          <FormSection title="Collection Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {[
                ["Material", specimen.materialText],
                ["Collector As Supplied", specimen.collectorLabel],
                ["Collector Uncertainty", specimen.collectorUnknownReason],
                [
                  "Source Collection Date",
                  specimen.collectedOn
                    ? formatCivilDate(specimen.collectedOn)
                    : undefined,
                ],
                ["Source Collection Timing", specimen.collectionTimingText],
                ["Collection Source", specimen.sourceContext],
                [
                  "Recorded At",
                  formatInstant(specimen.recordedAt, w.facility.timezone),
                ],
                ["Recollection Reason", specimen.replacementReason],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                  </div>
                ))}
            </dl>
            <ul className="mt-4 grid gap-2 text-sm">
              {request.items
                .filter((item) => specimen.itemIds.includes(item.publicId))
                .map((item) => (
                  <li key={item.publicId}>{item.name}</li>
                ))}
            </ul>
            {priorSpecimen && (
              <WorkspaceLink
                className="text-sm text-primary underline"
                href={pageRegistry.build("lab.specimen", {
                  specimen: priorSpecimen.publicId,
                })}
              >
                Prior Specimen: {priorSpecimen.labelText}
              </WorkspaceLink>
            )}
          </FormSection>
        </>
      )}
      {section === "lab.specimenHistory" && (
        <FormSection title="Receipt And Disposition History">
          {specimen.events.length ? (
            specimen.events.map((event) => (
              <article
                className="rounded-md border p-4 text-sm"
                key={event.kind}
              >
                <h3 className="font-medium">
                  {event.kind === "received"
                    ? "Receipt Recorded"
                    : "Rejection Recorded"}
                </h3>
                <p className="mt-2">
                  {event.sourceParty} · {event.sourceTimingText}
                </p>
                {event.reason && <p className="mt-2">{event.reason}</p>}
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
              No Receiving Event Recorded
            </p>
          )}
        </FormSection>
      )}
      {section === "lab.specimenActivity" && !chosen && (
        <EmptyState title="No Further Receiving Event Available" />
      )}
      {section === "lab.specimenActivity" && chosen && (
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              laboratoryRepository.disposition(
                specimen.publicId,
                chosen,
                source,
                timing,
                reason,
                context,
              );
              clear();
              setSource("");
              setTiming("");
              setReason("");
              setError("");
              router.replace(
                pageRegistry.build("lab.specimenHistory", {
                  specimen: publicId,
                }),
              );
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Unable To Record Specimen Event",
              );
            }
          }}
        >
          <FormSection title="Record Receiving Event">
            {error && <ErrorState title={error} />}
            <FormSelection
              name="specimenEvent"
              label="Source Event"
              value={chosen}
              options={remaining.map((value) => ({
                value,
                label: value === "received" ? "Received" : "Rejected",
              }))}
              onValueChange={(value) => setKind(value as typeof kind)}
            />
            <FormField name="sourceParty" label="Receiving Party As Supplied">
              {(props) => (
                <Input
                  {...props}
                  value={source}
                  onChange={(event) => setSource(event.target.value)}
                />
              )}
            </FormField>
            <FormField name="eventTiming" label="Source Event Timing">
              {(props) => (
                <Input
                  {...props}
                  value={timing}
                  onChange={(event) => setTiming(event.target.value)}
                />
              )}
            </FormField>
            {chosen === "rejected" && (
              <FormField name="rejectionReason" label="Source Rejection Reason">
                {(props) => (
                  <Textarea
                    {...props}
                    value={reason}
                    onChange={(event) => setReason(event.target.value)}
                  />
                )}
              </FormField>
            )}
          </FormSection>
          <FormActions>
            <Button type="submit">Record Source Event</Button>
          </FormActions>
        </form>
      )}
    </PageLayout>
  );
}
