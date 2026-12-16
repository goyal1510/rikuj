"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  theatreFields,
  theatreAccountFields,
  theatreAccountOptions,
  theatreReview,
  type TheatreInput,
  type TheatreView,
  type TheatreAccountInput,
} from "@rikuj/care-contracts/theatre-view";
import {
  sourceReviewLabels,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { workCompletionLabels } from "@rikuj/care-contracts/performed-work-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { SourceCaptureForm } from "../local/source-capture-form";
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceAccountHistory } from "../local/source-account-history";
import { patientStore, patientRepository } from "../patients/local-repository";
import { planStore } from "../clinical/plan-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import {
  theatreStore,
  theatreFor,
  theatreRepository,
  theatrePlanOptions,
  theatreWorkOptions,
} from "./local-repository";
const href = (work: string) =>
  pageRegistry.build("specialty.otDetail", { work });
const label = (kind: TheatreAccountInput["kind"]) =>
  theatreAccountOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, TheatreView>();
export function TheatreList() {
  const context = useLocalActionContext(),
    state = theatreStore.useValue();
  const patients = patientStore.useValue();
  const [contextFilter, setContextFilter] = useState("all");
  const allRows = theatreFor(state, context);
  const rows = allRows.filter(
    (row) => contextFilter === "all" || theatreReview(row).length > 0,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Procedure Coordination",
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
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId,
          ) ?? {},
        ),
      { id: "patientName", header: "Patient" },
    ),
    helper.accessor("scheduleContext", {
      header: "Source Slot Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor((r) => r.planSnapshot?.name ?? "Source Proposal Only", {
      id: "plan",
      header: "Planned Item At Capture",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor((r) => theatreReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "specialty.ot",
    ["title", "patientName", "scheduleContext", "plan", "review"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("specialty.ot").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("specialty.otNew")}>
              <ActionIcon intent="record" />
              Record Procedure Context
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Coordination Records" value={allRows.length} />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={allRows.filter((row) => theatreReview(row).length > 0).length}
        />
        <MetricCard
          label="Plan References"
          value={allRows.filter((row) => Boolean(row.planSnapshot)).length}
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setContextFilter("all");
        }}
        activeFilterCount={Number(contextFilter !== "all")}
        filters={
          <div className="w-full sm:w-auto sm:min-w-48">
            <SelectionChip
              label="Context Filter"
              value={contextFilter}
              options={[
                { value: "all", label: "All Coordination Records" },
                { value: "follow-up", label: sourceReviewLabels.withFlags },
              ]}
              onValueChange={setContextFilter}
            />
          </div>
        }
        columns={columns}
        data={rows}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Procedure Coordination",
          patientName: "Patient",
          scheduleContext: "Source Slot Context",
          plan: "Planned Item At Capture",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function TheatreNew() {
  const context = useLocalActionContext();
  patientStore.useValue();
  planStore.useValue();
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("specialty.otNew").title} />
      <SourceCaptureForm<TheatreInput>
        initialValue={{
          patientId: "",
          title: "",
          procedureContext: "",
          scheduleContext: "",
          teamContext: "",
          readinessContext: "",
          pendingContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        }}
        fields={theatreFields}
        title="Procedure Source Context"
        saveLabel="Save Procedure Context"
        cancelHref={pageRegistry.build("specialty.ot")}
        onSave={(values, key) =>
          href(theatreRepository.record(values, context, key).publicId)
        }
      >
        {(values, change) => (
          <>
            <FormSelection
              name="patient"
              label="Patient"
              value={values.patientId}
              options={patientRepository.list(context).map((p) => ({
                value: p.publicId,
                label: patientDisplayName(p),
              }))}
              onValueChange={(v) =>
                change({ ...values, patientId: v, planItemKey: undefined })
              }
            />
            {values.patientId && (
              <FormSelection
                name="plan"
                label="Exact Planned Item Version"
                value={values.planItemKey ?? "none"}
                options={[
                  {
                    value: "none",
                    label: "Source Proposal Without A Local Plan Link",
                  },
                  ...theatrePlanOptions(values.patientId, context).map((p) => ({
                    value: p.key,
                    label:
                      p.title + " · " + p.name + " · Version " + p.planVersion,
                  })),
                ]}
                onValueChange={(v) =>
                  change({
                    ...values,
                    planItemKey: v === "none" ? undefined : v,
                  })
                }
              />
            )}
          </>
        )}
      </SourceCaptureForm>
    </PageLayout>
  );
}
export function TheatreDetail({
  publicId,
  section = "context",
}: {
  publicId: string;
  section?: "context" | "history" | "record" | "related";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = theatreStore.useValue(),
    plans = planStore.useValue();
  performedWorkStore.useValue();
  patientStore.useValue();
  const row = theatreFor(state, context).find((r) => r.publicId === publicId);
  if (!row) return <UnavailablePage title="Theatre Work Is Unavailable" />;
  const flags = theatreReview(row),
    current = row.planSnapshot
      ? plans.plans
          .find((p) => p.publicId === row.planSnapshot!.planId)
          ?.versions.at(-1)
      : undefined;
  const initial: TheatreAccountInput = {
    kind: "slot",
    scopeText: "",
    responsibleContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <PageLayout width="standard">
      <PageHeader title={row.title} reference={row.publicId} />
      {flags.length > 0 && (
        <FormSection title={sourceReviewLabels.title}>
          <ul className="grid gap-2 text-sm">
            {flags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      {row.planSnapshot &&
        current?.version !== row.planSnapshot.planVersion && (
          <p className="text-sm text-amber-800">
            Current Plan Changed Or Is Unavailable; Captured Item Version
            Retained
          </p>
        )}
      <>
        {section === "context" && (
          <div className="grid gap-5">
            <FormSection title="Original Procedure Context">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Patient At Capture",
                    value: row.patientName,
                  },
                  ...theatreFields
                    .filter((f) => f.key !== "title")
                    .map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: row[f.key],
                    })),
                  ...sourceEvidenceFieldDefinitions.map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: row[f.key],
                  })),
                  {
                    key: "recorded",
                    label: "Recorded",
                    value:
                      formatInstant(row.recordedAt, w.facility.timezone) +
                      " · " +
                      (profiles.find((p) => p.id === row.recordedBy)?.name ??
                        "Recording Account Unavailable"),
                  },
                  ...(row.planSnapshot
                    ? [
                        {
                          key: "plan",
                          label: "Exact Planned Item At Capture",
                          value:
                            row.planSnapshot.title +
                            " · " +
                            row.planSnapshot.name +
                            " · Version " +
                            row.planSnapshot.planVersion,
                        },
                        {
                          key: "target",
                          label: "Planned Anatomical Scope At Capture",
                          value: row.planSnapshot.targetText ?? "Not Supplied",
                        },
                      ]
                    : []),
                ]}
              />
            </FormSection>
          </div>
        )}
        {section === "history" && (
          <div className="grid gap-5">
            <SourceAccountHistory
              entries={row.events}
              label={label}
              fields={(event) => [
                ...theatreAccountFields.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: event[f.key],
                })),
                ...sourceEvidenceFieldDefinitions.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: event[f.key],
                })),
                ...(event.workSnapshot
                  ? [
                      {
                        key: "work",
                        label: "Exact Clinical Work At Reference",
                        value:
                          event.workSnapshot.data.name +
                          " · Version " +
                          event.workSnapshot.version,
                      },
                      {
                        key: "scope",
                        label: "Recorded Actual Work Scope",
                        value: event.workSnapshot.data.actualScopeText,
                      },
                      {
                        key: "completion",
                        label: "Source Work Completion",
                        value:
                          workCompletionLabels[
                            event.workSnapshot.data.completion
                          ],
                      },
                    ]
                  : []),
              ]}
            />
          </div>
        )}
        {section === "record" && (
          <div className="grid gap-5">
            <FormSection title="Record Source Account">
              <SourceActivityForm
                initialValue={initial}
                eventCount={row.events.length}
                fieldDefinitions={theatreAccountFields}
                extraFields={sourceEvidenceFieldDefinitions}
                options={theatreAccountOptions}
                selections={[
                  {
                    key: "workKey",
                    label: "Exact Existing Clinical Work Version",
                    kinds: ["performance_reference"],
                    options: theatreWorkOptions(row.patientId, context).map(
                      (work) => ({
                        value: work.key,
                        label:
                          work.data.name +
                          " · Version " +
                          work.version +
                          " · " +
                          workCompletionLabels[work.data.completion],
                      }),
                    ),
                  },
                  {
                    key: "relatedActivityId",
                    label: "Exact Earlier Source Account",
                    options: [
                      {
                        value: "none",
                        label: "Earlier Source Account Not Linked",
                      },
                      ...row.events.map((e) => ({
                        value: e.publicId,
                        label: formatRecordedLabel(
                          label(e.kind),
                          e.recordedAt,
                          w.facility.timezone,
                        ),
                      })),
                    ],
                  },
                ]}
                documents={[]}
                onSave={(input, expected, key) =>
                  theatreRepository.activity(
                    row.publicId,
                    {
                      ...input,
                      relatedActivityId:
                        input.relatedActivityId === "none"
                          ? undefined
                          : input.relatedActivityId,
                    },
                    expected,
                    context,
                    key,
                  ).events.length
                }
              />
            </FormSection>
          </div>
        )}
        {section === "related" && (
          <div className="grid gap-5">
            <FormSection title="Source Record Links">
              <div className="flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.detail", {
                      patient: row.patientId,
                    })}
                  >
                    {row.patientName}
                  </WorkspaceLink>
                </Button>
                {row.planSnapshot &&
                  pageRegistry.isVisible(
                    "clinical.planVersion",
                    w.displayContext,
                  ) && (
                    <Button asChild variant="outline">
                      <WorkspaceLink
                        href={pageRegistry.build("clinical.planVersion", {
                          plan: row.planSnapshot.planId,
                          version: String(row.planSnapshot.planVersion),
                        })}
                      >
                        Captured Plan Version
                      </WorkspaceLink>
                    </Button>
                  )}
                {row.events
                  .filter((e) => e.workSnapshot)
                  .map(
                    (e) =>
                      pageRegistry.isVisible(
                        "clinical.workrecord",
                        w.displayContext,
                      ) && (
                        <Button key={e.publicId} asChild variant="outline">
                          <WorkspaceLink
                            href={pageRegistry.build("clinical.workrecord", {
                              work: e.workSnapshot!.workId,
                            })}
                          >
                            {e.workSnapshot!.data.name} · Current Work History
                          </WorkspaceLink>
                        </Button>
                      ),
                  )}
              </div>
            </FormSection>
          </div>
        )}
      </>
    </PageLayout>
  );
}
