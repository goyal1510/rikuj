"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState, type ReactNode } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import type {
  SourceEvidenceInput,
  RecordedSourceEvidence,
} from "@rikuj/care-contracts/source-evidence-view";
import {
  sourceReviewLabels,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import type { ConfiguredField } from "@rikuj/ui/configured-fields";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore, patientRepository } from "../patients/local-repository";
import { useLocalActionContext } from "./use-action-context";
import type { LocalActionContext } from "./action-context";
import { SourceCaptureForm } from "./source-capture-form";
import { SourceActivityForm } from "./source-activity-form";
import { SourceAccountHistory } from "./source-account-history";
type PageKey = Parameters<typeof pageRegistry.get>[0];
type Capture = SourceEvidenceInput & { patientId: string; title: string };
type Activity = SourceEvidenceInput & {
  kind: string;
  scopeText: string;
  remainingWork: string;
  documentIds: string[];
  relatedActivityId?: string;
};
type Entry<A extends Activity> = A &
  RecordedSourceEvidence & { publicId: string };
type RecordRow<I extends Capture, A extends Activity> = I &
  RecordedSourceEvidence & {
    publicId: string;
    patientName: string;
    events: Entry<A>[];
  };
/** App composition only: domain owners supply typed fields, exact relationship validation and local mutations. */
export function createPatientSourcePages<
  I extends Capture,
  A extends Activity,
  R extends RecordRow<I, A>,
>(config: {
  keys: {
    list: PageKey;
    create: PageKey;
    detail: PageKey;
    history: PageKey;
    activity: PageKey;
  };
  routes: {
    list: () => string;
    create: () => string;
    detail: (id: string) => string;
    history: (id: string) => string;
    activity: (id: string) => string;
  };
  initial: I;
  initialActivity: A;
  fields: readonly ConfiguredField<keyof I & string>[];
  activityFields: readonly ConfiguredField<keyof A & string>[];
  fieldsByActivity?: Readonly<
    Record<string, readonly ConfiguredField<keyof A & string>[]>
  >;
  options: readonly { value: A["kind"]; label: string }[];
  relatedKinds: Readonly<Partial<Record<A["kind"], readonly A["kind"][]>>>;
  useRows: (context: LocalActionContext) => R[];
  record: (input: I, context: LocalActionContext, key: string) => R;
  activity: (
    id: string,
    input: A,
    count: number,
    context: LocalActionContext,
    key: string,
  ) => R;
  followUp: (row: R) => string[];
  historyFields: (
    entry: Entry<A>,
  ) => readonly { key: string; label: string; value: ReactNode }[];
}) {
  const label = (kind: string) =>
    config.options.find((o) => o.value === kind)?.label ?? "Account";
  const helper = createColumnHelper<DataTableFeatures, R>();
  function List() {
    const context = useLocalActionContext();
    patientStore.useValue();
    const allRows = config.useRows(context);
    const [contextFilter, setContextFilter] = useState("all");
    const rows = allRows.filter(
      (row) =>
        contextFilter === "all" ||
        (contextFilter === "no-account" && row.events.length === 0) ||
        (contextFilter === "follow-up" && config.followUp(row).length > 0),
    );
    const columns = helper.columns([
      helper.accessor((r) => r.title, {
        id: "title",
        header: "Record",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={config.routes.detail(row.original.publicId)}
          >
            {String(getValue())}
          </WorkspaceLink>
        ),
      }),
      helper.accessor(
        (r) =>
          patientDisplayName(patientRepository.get(context, r.patientId) ?? {}),
        {
          id: "patientName",
          header: "Patient",
        },
      ),
      helper.accessor(
        (r) =>
          r.events.at(-1) ? label(r.events.at(-1)!.kind) : "No Source Account",
        { id: "activity", header: "Latest Account", enableGrouping: true },
      ),
      helper.accessor((r) => config.followUp(r).length, {
        id: "pending",
        header: sourceReviewLabels.title,
      }),
    ]);
    const { view, onViewChange } = useScopedTableView(
      config.keys.list,
      ["title", "patientName", "activity", "pending"],
      ["activity"],
    );
    return (
      <PageLayout width="full">
        <PageHeader
          title={pageRegistry.get(config.keys.list).title}
          actions={
            <Button asChild>
              <WorkspaceLink href={config.routes.create()}>
                <ActionIcon intent="create" />

                {pageRegistry.get(config.keys.create).title}
              </WorkspaceLink>
            </Button>
          }
        />
        <div className="grid gap-3 sm:grid-cols-3">
          <MetricCard label="Record Contexts" value={allRows.length} />
          <MetricCard
            label="Without Source Accounts"
            value={allRows.filter((row) => row.events.length === 0).length}
          />
          <MetricCard
            label={sourceReviewLabels.withFlags}
            value={
              allRows.filter((row) => config.followUp(row).length > 0).length
            }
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
                  { value: "all", label: "All Record Contexts" },
                  { value: "no-account", label: "Without Source Accounts" },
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
            title: "Record",
            patientName: "Patient",
            activity: "Latest Account",
            pending: sourceReviewLabels.title,
          }}
        />
      </PageLayout>
    );
  }
  function New() {
    const context = useLocalActionContext();
    patientStore.useValue();
    return (
      <PageLayout width="standard">
        <PageHeader title={pageRegistry.get(config.keys.create).title} />
        <SourceCaptureForm<I>
          initialValue={config.initial}
          fields={config.fields}
          title="Request Information"
          saveLabel="Save Record"
          cancelHref={config.routes.list()}
          onSave={(input, key) =>
            config.routes.detail(config.record(input, context, key).publicId)
          }
        >
          {(values, change) => (
            <FormSelection
              name="patient"
              label="Patient"
              value={values.patientId}
              options={patientRepository.list(context).map((p) => ({
                value: p.publicId,
                label: patientDisplayName(p),
              }))}
              onValueChange={(patientId) => change({ ...values, patientId })}
            />
          )}
        </SourceCaptureForm>
      </PageLayout>
    );
  }
  function Detail({
    publicId,
    section = "overview",
  }: {
    publicId: string;
    section?: "overview" | "history" | "activity";
  }) {
    const context = useLocalActionContext();
    patientStore.useValue();
    const row = config.useRows(context).find((r) => r.publicId === publicId);
    if (!row) return <UnavailablePage title="Record Is Unavailable" />;
    const followUp = config.followUp(row),
      allowed = config.relatedKinds;
    return (
      <PageLayout width="standard">
        <PageHeader
          title={row.title}
          reference={row.publicId}
          secondaryActions={
            section !== "activity" ? (
              <DropdownMenuItem asChild className="lg:hidden">
                <WorkspaceLink href={config.routes.activity(row.publicId)}>
                  <ActionIcon intent="record" />
                  Record Activity
                </WorkspaceLink>
              </DropdownMenuItem>
            ) : undefined
          }
          actions={
            section !== "activity" ? (
              <Button asChild className="hidden lg:inline-flex">
                <WorkspaceLink href={config.routes.activity(row.publicId)}>
                  <ActionIcon intent="record" />
                  Record Activity
                </WorkspaceLink>
              </Button>
            ) : undefined
          }
        />
        {section === "overview" && (
          <>
            {row.events.at(-1) && (
              <FormSection title="Latest Account">
                <RecordFieldList
                  fields={[
                    {
                      key: "activity",
                      label: "Activity",
                      value: label(row.events.at(-1)!.kind),
                    },
                    {
                      key: "scope",
                      label: "Action And Exact Scope",
                      value: row.events.at(-1)!.scopeText,
                    },
                    {
                      key: "pending",
                      label: "Pending Work",
                      value: row.events.at(-1)!.remainingWork,
                    },
                    {
                      key: "time",
                      label: "Source Event Timing",
                      value: row.events.at(-1)!.sourceTimingText,
                    },
                  ]}
                />
              </FormSection>
            )}
            <FormSection title="Request Information">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Patient",
                    value: (
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("patient.detail", {
                          patient: row.patientId,
                        })}
                      >
                        {patientDisplayName(
                          patientRepository.get(context, row.patientId)!,
                        )}
                      </WorkspaceLink>
                    ),
                  },
                  ...config.fields
                    .filter((f) => f.key !== "title")
                    .map((f) => ({
                      key: f.key,
                      label:
                        f.key === "remainingWork"
                          ? "Pending Work At Capture"
                          : f.label,
                      value: String(row[f.key as keyof R] ?? ""),
                    })),
                  ...sourceEvidenceFieldDefinitions.map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: row[f.key],
                  })),
                ]}
              />
            </FormSection>
            {followUp.length > 0 && (
              <FormSection title={sourceReviewLabels.title}>
                <ul className="grid gap-2 text-sm">
                  {followUp.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </FormSection>
            )}
          </>
        )}
        {section === "history" && (
          <SourceAccountHistory
            entries={row.events}
            label={label}
            fields={(entry) => [
              ...config.historyFields(entry),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: entry[f.key],
              })),
            ]}
          />
        )}
        {section === "activity" && (
          <FormSection title="Record Activity">
            <SourceActivityForm<A>
              key={row.publicId}
              initialValue={config.initialActivity}
              eventCount={row.events.length}
              fieldDefinitions={[
                ...config.activityFields,
                ...sourceEvidenceFieldDefinitions,
              ]}
              fieldsByActivity={config.fieldsByActivity}
              options={config.options}
              documents={[]}
              selections={[
                {
                  key: "relatedActivityId",
                  label: "Earlier Account",
                  options: [
                    { value: "", label: "No Earlier Account" },
                    ...row.events.map((e, index) => ({
                      value: e.publicId,
                      label: label(e.kind) + " · Account " + (index + 1),
                    })),
                  ],
                },
              ]}
              onSave={(input, count, key) => {
                // Domain repository validates the selected kind and exact record; options do not establish permission.
                const possible = allowed[input.kind as A["kind"]];
                if (
                  input.relatedActivityId &&
                  possible &&
                  !row.events.some(
                    (e) =>
                      e.publicId === input.relatedActivityId &&
                      possible.includes(e.kind),
                  )
                )
                  throw new Error(
                    "Select The Correct Earlier Account For This Action",
                  );
                return config.activity(row.publicId, input, count, context, key)
                  .events.length;
              }}
            />
          </FormSection>
        )}
      </PageLayout>
    );
  }
  return { List, New, Detail };
}
