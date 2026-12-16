"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  dialysisFields,
  dialysisAccountFields,
  dialysisDurationFields,
  dialysisAccountOptions,
  dialysisReview,
  type DialysisInput,
  type DialysisView,
  type DialysisAccountInput,
} from "@rikuj/care-contracts/dialysis-view";
import {
  sourceReviewLabels,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { workCompletionLabels } from "@rikuj/care-contracts/performed-work-view";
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
  dialysisStore,
  dialysisFor,
  dialysisRepository,
  dialysisPlanOptions,
  dialysisWorkOptions,
} from "./local-repository";
const href = (session: string) =>
  pageRegistry.build("specialty.dialysisDetail", { session });
const helper = createColumnHelper<DataTableFeatures, DialysisView>();
const accountLabel = (kind: DialysisAccountInput["kind"]) =>
  dialysisAccountOptions.find((o) => o.value === kind)!.label;
export function DialysisList() {
  const context = useLocalActionContext(),
    state = dialysisStore.useValue();
  const patients = patientStore.useValue();
  const [contextFilter, setContextFilter] = useState("all");
  const allRows = dialysisFor(state, context);
  const rows = allRows.filter(
    (row) =>
      contextFilter === "all" ||
      (contextFilter === "follow-up" && dialysisReview(row).length > 0) ||
      (contextFilter === "no-account" && row.events.length === 0),
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Session Coordination",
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
    helper.accessor("slotContext", {
      header: "Source Slot Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(
      (r) =>
        r.events.at(-1)
          ? accountLabel(r.events.at(-1)!.kind)
          : "No Source Account",
      { id: "account", header: "Latest Source Account", enableGrouping: true },
    ),
    helper.accessor((r) => dialysisReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "specialty.dialysis",
    ["title", "patientName", "slotContext", "account", "review"],
    ["account"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("specialty.dialysis").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("specialty.dialysisNew")}>
              <ActionIcon intent="record" />
              Record Session Context
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Session Contexts" value={allRows.length} />
        <MetricCard
          label="Without Source Accounts"
          value={allRows.filter((row) => row.events.length === 0).length}
        />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={allRows.filter((row) => dialysisReview(row).length > 0).length}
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
                { value: "all", label: "All Session Contexts" },
                { value: "follow-up", label: sourceReviewLabels.withFlags },
                { value: "no-account", label: "Without Source Accounts" },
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
          title: "Session Coordination",
          patientName: "Patient",
          slotContext: "Source Slot Context",
          account: "Latest Source Account",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function DialysisNew() {
  const context = useLocalActionContext();
  patientStore.useValue();
  planStore.useValue();
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("specialty.dialysisNew").title} />
      <SourceCaptureForm<DialysisInput>
        initialValue={{
          patientId: "",
          title: "",
          courseContext: "",
          sessionContext: "",
          slotContext: "",
          teamContext: "",
          pendingContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        }}
        fields={dialysisFields}
        title="Source Session Context"
        saveLabel="Save Session Context"
        cancelHref={pageRegistry.build("specialty.dialysis")}
        onSave={(input, key) =>
          href(dialysisRepository.record(input, context, key).publicId)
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
              onValueChange={(id) =>
                change({ ...values, patientId: id, planItemKey: undefined })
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
                    label: "Source Session Without A Local Plan Link",
                  },
                  ...dialysisPlanOptions(values.patientId, context).map(
                    (p) => ({
                      value: p.key,
                      label:
                        p.title +
                        " · " +
                        p.name +
                        " · Version " +
                        p.planVersion,
                    }),
                  ),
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
export function DialysisDetail({
  publicId,
  section = "context",
}: {
  publicId: string;
  section?: "context" | "history" | "record" | "related";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = dialysisStore.useValue(),
    plans = planStore.useValue();
  patientStore.useValue();
  performedWorkStore.useValue();
  const row = dialysisFor(state, context).find((r) => r.publicId === publicId);
  if (!row)
    return <UnavailablePage title="Session Coordination Is Unavailable" />;
  const flags = dialysisReview(row),
    latestPlan = row.planSnapshot
      ? plans.plans
          .find((p) => p.publicId === row.planSnapshot!.planId)
          ?.versions.at(-1)
      : undefined;
  const initial: DialysisAccountInput = {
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
      {row.planSnapshot &&
        latestPlan?.version !== row.planSnapshot.planVersion && (
          <p className="text-sm text-amber-800">
            Current Plan Changed Or Is Unavailable; Captured Item Version
            Retained
          </p>
        )}
      {flags.length > 0 && (
        <FormSection title={sourceReviewLabels.title}>
          <ul className="grid gap-2 text-sm">
            {flags.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </FormSection>
      )}
      <>
        {section === "context" && (
          <div className="grid gap-5">
            <FormSection title="Original Session Context">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Patient At Capture",
                    value: row.patientName,
                  },
                  ...dialysisFields
                    .filter((f) => f.key !== "title")
                    .map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: row[f.key],
                    })),
                  ...(row.planSnapshot
                    ? [
                        {
                          key: "plan",
                          label: "Planned Item At Capture",
                          value:
                            row.planSnapshot.title +
                            " · " +
                            row.planSnapshot.name +
                            " · Version " +
                            row.planSnapshot.planVersion,
                        },
                      ]
                    : []),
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
                ]}
              />
            </FormSection>
          </div>
        )}
        {section === "history" && (
          <div className="grid gap-5">
            <SourceAccountHistory
              entries={row.events}
              label={accountLabel}
              fields={(event) => [
                ...dialysisAccountFields.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: event[f.key],
                })),
                ...dialysisDurationFields
                  .filter((f) => event[f.key] !== undefined)
                  .map((f) => ({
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
                        key: "completion",
                        label: "Source Work Completion",
                        value:
                          workCompletionLabels[
                            event.workSnapshot.data.completion
                          ],
                      },
                      {
                        key: "actual",
                        label: "Recorded Actual Work Scope",
                        value: event.workSnapshot.data.actualScopeText,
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
                fieldDefinitions={dialysisAccountFields}
                fieldsByActivity={{
                  interruption: dialysisDurationFields,
                  session_end: dialysisDurationFields,
                }}
                extraFields={sourceEvidenceFieldDefinitions}
                options={dialysisAccountOptions}
                selections={[
                  {
                    key: "workKey",
                    label: "Exact Existing Clinical Work Version",
                    kinds: ["work_reference"],
                    options: dialysisWorkOptions(row.patientId, context).map(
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
                          accountLabel(e.kind),
                          e.recordedAt,
                          w.facility.timezone,
                        ),
                      })),
                    ],
                  },
                ]}
                documents={[]}
                onSave={(input, expected, key) =>
                  dialysisRepository.activity(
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
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.documents", {
                      patient: row.patientId,
                    })}
                  >
                    Patient Documents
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
