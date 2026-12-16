"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  supportCaseFields,
  supportCaseActivityFields,
  supportCaseActivityOptions,
  supportCaseEvents,
  supportCaseReview,
  type SupportCaseInput,
  type SupportCaseActivityInput,
  type SupportCaseView,
} from "@rikuj/care-contracts/support-case-view";
import {
  sourceReviewLabels,
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SourceAccountHistory } from "../local/source-account-history";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { patientRepository, patientStore } from "../patients/local-repository";
import {
  caseReceivers,
  supportCaseStore,
  supportCasesFor,
  supportCaseRepository,
} from "./case-repository";
type Kind = SupportCaseInput["kind"];
const keys = (kind: Kind) =>
  kind === "incident"
    ? ({
        list: "support.incidents",
        create: "support.incidentNew",
        detail: "support.incidentDetail",
        report: "support.incidentReport",
        history: "support.incidentHistory",
        activity: "support.incidentActivity",
      } as const)
    : ({
        list: "support.grievances",
        create: "support.grievanceNew",
        detail: "support.grievanceDetail",
        report: "support.grievanceReport",
        history: "support.grievanceHistory",
        activity: "support.grievanceActivity",
      } as const);
const target = (row: SupportCaseView) =>
  row.kind === "incident"
    ? pageRegistry.build("support.incidentDetail", { case: row.publicId })
    : pageRegistry.build("support.grievanceDetail", { case: row.publicId });
const activityLabel = (kind: SupportCaseActivityInput["kind"]) =>
  supportCaseActivityOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, SupportCaseView>();
export function SupportCaseList({ kind }: { kind: Kind }) {
  const context = useLocalActionContext(),
    state = supportCaseStore.useValue(),
    page = keys(kind);
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Report",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={target(row.original)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("reportedCategory", {
      header: "Reported Category",
      enableGrouping: true,
    }),
    helper.accessor("locationContext", { header: "Reported Place Or Service" }),
    helper.accessor("ownerName", {
      header: "Receiving Function",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) => {
        const event = supportCaseEvents(row, context.actorId).at(-1);
        return event ? activityLabel(event.kind) : "Report Recorded";
      },
      {
        id: "activity",
        header: "Latest Visible Account",
        enableGrouping: true,
      },
    ),
    helper.accessor((row) => supportCaseReview(row, context.actorId).length, {
      id: "review",
      header: sourceReviewLabels.visibleTitle,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    page.list,
    [
      "title",
      "reportedCategory",
      "locationContext",
      "ownerName",
      "activity",
      "review",
    ],
    ["reportedCategory", "ownerName", "activity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get(page.list).title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build(page.create)}>
              <ActionIcon intent="create" />
              New {kind === "incident" ? "Incident Report" : "Grievance"}
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Visible Reports"
          value={
            supportCasesFor(state, context).filter((r) => r.kind === kind)
              .length
          }
          labelRows={2}
        />
        <MetricCard
          label={sourceReviewLabels.withVisibleFlags}
          value={
            supportCasesFor(state, context).filter(
              (r) =>
                r.kind === kind &&
                supportCaseReview(r, context.actorId).length > 0,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={supportCasesFor(state, context).filter((r) => r.kind === kind)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Report",
          reportedCategory: "Reported Category",
          locationContext: "Reported Place Or Service",
          ownerName: "Receiving Function",
          activity: "Latest Visible Account",
          review: sourceReviewLabels.visibleTitle,
        }}
      />
    </PageLayout>
  );
}
export function SupportCaseForm({ kind }: { kind: Kind }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    page = keys(kind);
  patientStore.useValue();
  const [values, setValues] = useState<SupportCaseInput>({
    kind,
    ownerId: "",
    title: "",
    reportedCategory: "",
    locationContext: "",
    occurrenceContext: "",
    subjectContext: "",
    narrative: "",
    immediateActions: "",
    responseContext: "",
    restrictionContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    change = (next: SupportCaseInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get(page.create).title} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = supportCaseRepository.record(values, context, key);
            clear();
            router.push(target(row));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Report"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Report Context">
          <FormSelection
            name="ownerId"
            label="Named Receiving Function"
            value={values.ownerId}
            options={caseReceivers(context).map((p) => ({
              value: p.id,
              label: p.name,
            }))}
            onValueChange={(ownerId) => change({ ...values, ownerId })}
          />
          <FormSelection
            name="patientId"
            label="Linked Patient If Established"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "No Local Patient Association" },
              ...patientRepository.list(context).map((p) => ({
                value: p.publicId,
                label: patientDisplayName(p),
              })),
            ]}
            onValueChange={(id) =>
              change({ ...values, patientId: id === "none" ? undefined : id })
            }
          />
          <ConfiguredFields
            fields={supportCaseFields}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Attribution">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Report</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build(page.list)}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function SupportCaseDetail({
  publicId,
  kind,
  section = "overview",
}: {
  publicId: string;
  kind: Kind;
  section?: "overview" | "report" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = supportCaseStore.useValue(),
    router = useRouter(),
    w = useWorkspace();
  const row = supportCasesFor(state, context).find(
    (r) => r.publicId === publicId && r.kind === kind,
  );
  if (!row)
    return (
      <UnavailablePage title="Restricted Case Not Available In This Workspace" />
    );
  const owner = row.ownerId === context.actorId,
    events = supportCaseEvents(row, context.actorId),
    page = keys(kind);
  const initial: SupportCaseActivityInput = {
    kind: owner ? "acceptance" : "clarification",
    audience: owner ? "owner_only" : "reporter_and_owner",
    scopeText: "",
    responsibleContext: "",
    nextWork: "",
    decisionBasis: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const recorded = (value: { recordedAt: string; recordedBy: string }) => ({
    key: "recorded",
    label: "Recorded",
    value:
      formatInstant(value.recordedAt, w.facility.timezone) +
      " · " +
      (profiles.find((p) => p.id === value.recordedBy)?.name ??
        "Recording Account Unavailable"),
  });
  return (
    <PageLayout width="standard">
      <PageHeader
        actions={
          section !== "activity" ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build(page.activity, { case: publicId })}
              >
                <ActionIcon intent="record" />
                Record Case Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        title={row.title}
        reference={row.publicId}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={page.detail}
            parameters={{ case: row.publicId }}
          />
        }
      />
      {section === "overview" && (
        <FormSection title="Report Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Report Title", value: row.title },
              {
                key: "owner",
                label: "Named Receiving Function",
                value: row.ownerName,
              },
              {
                key: "patient",
                label: "Patient At Report",
                value: row.patientName ?? "No Local Patient Association",
              },
              {
                key: "latest",
                label: "Latest Visible Account",
                value: events.length
                  ? activityLabel(events.at(-1)!.kind)
                  : "Report Recorded",
              },
              {
                key: "location",
                label: "Reported Place Or Service",
                value: row.locationContext,
              },
              recorded(row),
            ]}
          />
        </FormSection>
      )}
      {section === "overview" &&
        supportCaseReview(row, context.actorId).length > 0 && (
          <FormSection title={sourceReviewLabels.visibleTitle}>
            <ul className="grid gap-2 text-sm">
              {supportCaseReview(row, context.actorId).map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          </FormSection>
        )}
      {section === "report" && (
        <>
          <FormSection title="Source Report">
            <RecordFieldList
              fields={[
                ...supportCaseFields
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
                recorded(row),
              ]}
            />
          </FormSection>
        </>
      )}
      {section === "history" && (
        <>
          <SourceAccountHistory
            entries={events}
            label={(kind) => activityLabel(kind)}
            fields={(event) => [
              {
                key: "audience",
                label: "Account Audience",
                value:
                  event.audience === "owner_only"
                    ? "Named Receiving Function Only"
                    : "Reporter And Named Receiving Function",
              },
              ...supportCaseActivityFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: event[f.key],
              })),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: event[f.key],
              })),
            ]}
          />
        </>
      )}
      {section === "activity" && (
        <>
          <FormSection title="Record Case Account">
            <SourceActivityForm
              initialValue={initial}
              eventCount={row.events.length}
              fieldDefinitions={supportCaseActivityFields}
              extraFields={sourceEvidenceFieldDefinitions}
              options={supportCaseActivityOptions.filter((option) =>
                owner
                  ? option.value !== "withdrawal" ||
                    row.recordedBy === context.actorId
                  : [
                      "reply",
                      "withdrawal",
                      "response_received",
                      "clarification",
                    ].includes(option.value),
              )}
              selections={[
                {
                  key: "audience",
                  label: "Account Audience",
                  options: owner
                    ? [
                        {
                          value: "owner_only",
                          label: "Named Receiving Function Only",
                        },
                        {
                          value: "reporter_and_owner",
                          label: "Reporter And Named Receiving Function",
                        },
                      ]
                    : [
                        {
                          value: "reporter_and_owner",
                          label: "Reporter And Named Receiving Function",
                        },
                      ],
                },
                {
                  key: "relatedActivityId",
                  label: "Exact Earlier Account",
                  options: [
                    { value: "none", label: "Earlier Account Not Linked" },
                    ...events.map((e) => ({
                      value: e.publicId,
                      label: sourceEvidenceEntryLabel(
                        events,
                        e.publicId,
                        (item) => activityLabel(item.kind),
                        w.facility.timezone,
                      )!,
                    })),
                  ],
                },
              ]}
              documents={[]}
              onSave={(input, expected, key) => {
                const count = supportCaseRepository.activity(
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
                ).events.length;
                router.replace(
                  pageRegistry.build(page.history, { case: publicId }),
                );
                return count;
              }}
            />
          </FormSection>
        </>
      )}
    </PageLayout>
  );
}
