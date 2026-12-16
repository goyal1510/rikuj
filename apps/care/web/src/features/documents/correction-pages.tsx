"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  correctionFields,
  correctionActivityFields,
  correctionActivityOptions,
  correctionStatus,
  correctionSourceKey,
  type CorrectionInput,
  type CorrectionActivityInput,
  type CorrectionView,
  type CorrectionSnapshot,
} from "@rikuj/care-contracts/correction-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant } from "@rikuj/values/instant";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { patientStore } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { documentStore } from "./local-repository";
import {
  correctionSources,
  correctionSourceChoiceLabel,
  correctionOwners,
  compatibleCorrectionResult,
} from "./correction-sources";
import {
  correctionStore,
  correctionsFor,
  correctionRepository,
} from "./correction-repository";
const href = (id: string) =>
  pageRegistry.build("records.correction", { request: id });
const sourceChoiceKey = (source: CorrectionSnapshot) =>
  JSON.stringify([correctionSourceKey(source.source), source.stamp]);
function sourceHref(source: CorrectionSnapshot) {
  return source.source.kind === "patient"
    ? pageRegistry.build("patient.detail", { patient: source.patientId })
    : source.source.kind === "document"
      ? pageRegistry.build("records.document", { document: source.source.id })
      : pageRegistry.build("clinical.detail", {
          consultation: source.source.id,
        });
}
function sourceLinkLabel(source: CorrectionSnapshot) {
  return source.source.kind === "patient"
    ? `${source.patientName} — Patient Record`
    : source.source.kind === "clinical_note"
      ? "Open Consultation Record"
      : source.label;
}
const helper = createColumnHelper<DataTableFeatures, CorrectionView>();
export function CorrectionList() {
  const context = useLocalActionContext(),
    state = correctionStore.useValue(),
    [scope, setScope] = useState("pending"),
    [responseFilter, setResponseFilter] = useState("all");
  patientStore.useValue();
  const allRows = correctionsFor(state, context);
  const responses = [...new Set(allRows.map(correctionStatus))].sort();
  const linked = allRows.filter((row) =>
    row.events.some((event) => event.kind === "result_linked"),
  ).length;
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Correction Request",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={href(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.snapshot.patientName, {
      id: "patient",
      header: "Patient",
    }),
    helper.accessor((row) => row.snapshot.label, {
      id: "source",
      header: "Original Source",
    }),
    helper.accessor("ownerName", {
      header: "Source Owner",
      enableGrouping: true,
    }),
    helper.accessor(correctionStatus, {
      id: "response",
      header: "Response",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "records.corrections",
    ["title", "patient", "source", "ownerName", "response"],
    ["ownerName", "response"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("records.corrections").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("records.correctionNew")}>
              <ActionIcon intent="correction" />
              New Correction Request
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Requests" value={allRows.length} />
        <MetricCard
          label="Without Linked Result"
          value={allRows.length - linked}
        />
        <MetricCard label="Result Records Linked" value={linked} />
      </div>
      <DataTable
        onResetFilters={() => {
          setScope("pending");
          setResponseFilter("all");
        }}
        activeFilterCount={
          Number(scope !== "pending") + Number(responseFilter !== "all")
        }
        filters={
          <>
            <div className="w-full sm:w-56">
              <SelectionChip
                label="Work Scope"
                value={scope}
                options={[
                  { value: "pending", label: "Without Linked Result" },
                  { value: "linked", label: "Result Records Linked" },
                  { value: "all", label: "All Requests" },
                ]}
                onValueChange={setScope}
              />
            </div>
            <div className="w-full sm:w-56">
              <SelectionChip
                label="Correction Response"
                value={responseFilter}
                options={[
                  { value: "all", label: "All Responses" },
                  ...responses.map((label) => ({
                    value: `response:${label}`,
                    label,
                  })),
                ]}
                onValueChange={setResponseFilter}
              />
            </div>
          </>
        }
        columns={columns}
        data={allRows.filter((row) => {
          const hasResult = row.events.some(
            (event) => event.kind === "result_linked",
          );
          return (
            (scope === "all" ||
              (scope === "linked" ? hasResult : !hasResult)) &&
            (responseFilter === "all" ||
              `response:${correctionStatus(row)}` === responseFilter)
          );
        })}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Correction Request",
          patient: "Patient",
          source: "Original Source",
          ownerName: "Source Owner",
          response: "Response",
        }}
      />
    </PageLayout>
  );
}
export function CorrectionNew({
  patientId,
  documentId,
}: {
  patientId?: string;
  documentId?: string;
}) {
  const context = useLocalActionContext(),
    router = useRouter();
  patientStore.useValue();
  documentStore.useValue();
  clinicalStore.useValue();
  const sources = correctionSources(context, patientId).filter(
    (row) =>
      !documentId ||
      (row.source.kind === "document" && row.source.id === documentId),
  );
  const w = useWorkspace();
  const [selected, setSelected] = useState<CorrectionSnapshot>();
  const choice = selected ? sourceChoiceKey(selected) : "";
  if ((patientId || documentId) && sources.length === 0)
    return (
      <UnavailablePage title="Source Record Not Found In This Workspace" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("records.correctionNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="records.correctionNew" />}
      />
      <FormSelection
        name="sourceRecord"
        label="Exact Source Record"
        value={choice}
        options={sources.map((row) => ({
          value: sourceChoiceKey(row),
          label: correctionSourceChoiceLabel(row),
        }))}
        onValueChange={(value) => {
          if (w.canNavigate())
            setSelected(
              sources.find((source) => sourceChoiceKey(source) === value),
            );
        }}
      />
      {selected && (
        <CorrectionForm
          key={choice}
          source={selected}
          onSaved={(id) => router.replace(href(id))}
        />
      )}
    </PageLayout>
  );
}
function CorrectionForm({
  source,
  onSaved,
}: {
  source: CorrectionSnapshot;
  onSaved: (id: string) => void;
}) {
  const context = useLocalActionContext(),
    [values, setValues] = useState<CorrectionInput>({
      source: source.source,
      sourceStamp: source.stamp,
      ownerId: "",
      title: "",
      requesterContext: "",
      requestedChange: "",
      reasonText: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const change = (next: CorrectionInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <form
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          const saved = correctionRepository.record(values, context, key);
          clear();
          setDirty(false);
          onSaved(saved.publicId);
        } catch (e) {
          setError(validationMessage(e, "Unable To Record Correction Request"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <RecordFieldList
        fields={[
          {
            key: "source",
            label: "Source At Selection",
            value: correctionSourceChoiceLabel(source),
          },
        ]}
      />
      <FormSection title="Requested Correction">
        <FormSelection
          name="ownerId"
          label="Requested Source Owner"
          value={values.ownerId}
          options={correctionOwners(source, context).map((profile) => ({
            value: profile.id,
            label: profile.name,
          }))}
          onValueChange={(ownerId) => change({ ...values, ownerId })}
        />
        <ConfiguredFields
          fields={correctionFields}
          values={values}
          onValueChange={(field, value) =>
            change({ ...values, [field]: value })
          }
        />
      </FormSection>
      <FormSection title="Source Context">
        <ConfiguredFields
          fields={sourceEvidenceFieldDefinitions}
          values={values}
          onValueChange={(field, value) =>
            change({ ...values, [field]: value })
          }
        />
      </FormSection>
      <FormActions>
        {error && <ReloadRecordButton onDiscard={clear} />}
        <Button asChild variant="outline">
          <WorkspaceLink href={pageRegistry.build("records.corrections")}>
            Cancel
          </WorkspaceLink>
        </Button>
        <Button type="submit">Save Correction Request</Button>
      </FormActions>
    </form>
  );
}
export function CorrectionDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = correctionStore.useValue(),
    w = useWorkspace();
  patientStore.useValue();
  documentStore.useValue();
  clinicalStore.useValue();
  const row = correctionsFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row)
    return (
      <UnavailablePage title="Correction Request Not Found In This Workspace" />
    );
  const isParticipant = [row.ownerId, row.recordedBy].includes(context.actorId),
    current = correctionSources(context, row.snapshot.patientId),
    sourceStillPresent = current.some(
      (source) => sourceChoiceKey(source) === sourceChoiceKey(row.snapshot),
    );
  const options = correctionActivityOptions.filter((option) =>
    ["information_supplied", "withdrawal"].includes(option.value)
      ? row.recordedBy === context.actorId
      : row.ownerId === context.actorId,
  );
  const sourcePage =
    row.snapshot.source.kind === "clinical_note"
      ? "clinical.detail"
      : "records.document";
  if (section === "activity" && !isParticipant)
    return (
      <UnavailablePage title="Response Capture Is Not Available For This User" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={row.title}
        reference={row.publicId}
        actions={
          isParticipant && section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("records.correctionActivity", {
                  request: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Response
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {isParticipant && section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.correctionActivity", {
                    request: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Response
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {(row.snapshot.source.kind === "patient" ||
              pageRegistry.isVisible(sourcePage, w.displayContext)) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink href={sourceHref(row.snapshot)}>
                  <ActionIcon intent="open" />
                  Open Original Source
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <FormSection title="Correction Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Correction Request", value: row.title },
              {
                key: "state",
                label: "Response",
                value: (
                  <StatusBadge tone="neutral">
                    {correctionStatus(row)}
                  </StatusBadge>
                ),
              },
              {
                key: "patient",
                label: "Patient At Capture",
                value: row.snapshot.patientName,
              },
              {
                key: "owner",
                label: "Requested Source Owner",
                value: row.ownerName,
              },
            ]}
          />
        </FormSection>
      )}
      {!sourceStillPresent && (
        <ErrorState title="Original Source Has Changed Or Is Not Available In This View" />
      )}
      {row.events.some((event) => event.kind === "withdrawal") && (
        <ErrorState title="Requester Withdrawal Recorded — Review Owner Responsibility" />
      )}
      {section === "overview" && (
        <FormSection title="Original Request">
          <RecordFieldList
            fields={[
              {
                key: "source",
                label: "Exact Source At Capture",
                value: row.snapshot.label,
              },
              ...correctionFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
              ...sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: row[field.key],
              })),
              {
                key: "recorded",
                label: "Recorded",
                value:
                  formatInstant(row.recordedAt, w.facility.timezone) +
                  " · " +
                  (profiles.find((profile) => profile.id === row.recordedBy)
                    ?.name ?? "Recording Account Unavailable"),
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Response Recorded
            </p>
          ) : (
            row.events
              .slice()
              .reverse()
              .map((event) => (
                <FormSection
                  key={event.publicId}
                  title={
                    correctionActivityOptions.find(
                      (option) => option.value === event.kind,
                    )!.label
                  }
                >
                  {event.resultSnapshot && (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={sourceHref(event.resultSnapshot)}
                    >
                      {sourceLinkLabel(event.resultSnapshot)}
                    </WorkspaceLink>
                  )}
                  <RecordFieldList
                    fields={[
                      ...(event.resultSnapshot
                        ? [
                            {
                              key: "result",
                              label: "Result At Capture",
                              value: event.resultSnapshot.label,
                            },
                          ]
                        : []),
                      ...correctionActivityFields.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      ...sourceEvidenceFieldDefinitions.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      {
                        key: "recorded",
                        label: "Recorded",
                        value:
                          formatInstant(event.recordedAt, w.facility.timezone) +
                          " · " +
                          (profiles.find(
                            (profile) => profile.id === event.recordedBy,
                          )?.name ?? "Recording Account Unavailable"),
                      },
                    ]}
                  />
                </FormSection>
              ))
          )}
        </div>
      )}
      {section === "activity" &&
        (isParticipant ? (
          <FormSection title="Your Source Response">
            <SourceActivityForm<CorrectionActivityInput & { resultKey: string }>
              initialValue={{
                kind: options[0]!.value,
                resultKey: "",
                scopeText: "",
                outcomeText: "",
                sourceName: "",
                sourceTimingText: "",
                evidence: "",
                documentIds: [],
              }}
              eventCount={row.events.length}
              fieldDefinitions={correctionActivityFields}
              options={options}
              extraFields={sourceEvidenceFieldDefinitions}
              documents={[]}
              selections={[
                {
                  key: "resultKey",
                  label: "Exact Result Record",
                  options: [
                    { value: "", label: "Result Not Linked" },
                    ...current
                      .filter((source) =>
                        compatibleCorrectionResult(row.snapshot, source),
                      )
                      .map((source) => ({
                        value: sourceChoiceKey(source),
                        label: correctionSourceChoiceLabel(source),
                      })),
                  ],
                },
              ]}
              onSave={(input, count, key) => {
                const { resultKey, ...data } = input,
                  result = current.find(
                    (source) => sourceChoiceKey(source) === resultKey,
                  );
                return correctionRepository.activity(
                  row.publicId,
                  {
                    ...data,
                    ...(data.kind === "result_linked" && result
                      ? {
                          resultSource: result.source,
                          resultStamp: result.stamp,
                        }
                      : {}),
                  },
                  count,
                  context,
                  key,
                ).events.length;
              }}
            />
          </FormSection>
        ) : (
          <UnavailablePage title="Response Capture Is Not Available For This User" />
        ))}
    </PageLayout>
  );
}
