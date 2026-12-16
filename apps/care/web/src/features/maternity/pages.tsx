"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  maternityFields,
  maternityAccountFields,
  maternityChildFields,
  maternityAccountOptions,
  maternityReview,
  currentMaternityChildren,
  type MaternityInput,
  type MaternityView,
  type MaternityAccountInput,
} from "@rikuj/care-contracts/maternity-view";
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
import {
  maternityStore,
  maternityFor,
  maternityRepository,
} from "./local-repository";
const href = (work: string) =>
  pageRegistry.build("specialty.maternityDetail", { work });
const helper = createColumnHelper<DataTableFeatures, MaternityView>();
const accountLabel = (kind: MaternityAccountInput["kind"]) =>
  maternityAccountOptions.find((o) => o.value === kind)!.label;
export function MaternityList() {
  const context = useLocalActionContext(),
    state = maternityStore.useValue();
  patientStore.useValue();
  const [contextFilter, setContextFilter] = useState("all");
  const allRows = maternityFor(state, context);
  const rows = allRows.filter(
    (row) => contextFilter === "all" || maternityReview(row).length > 0,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Care Coordination",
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
    helper.accessor("maternalName", { header: "Maternal Patient At Capture" }),
    helper.accessor("timingContext", {
      header: "Source Care Period",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor((r) => currentMaternityChildren(r).length, {
      id: "children",
      header: "Source Child Associations",
    }),
    helper.accessor((r) => maternityReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "specialty.maternity",
    ["title", "maternalName", "timingContext", "children", "review"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("specialty.maternity").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("specialty.maternityNew")}>
              <ActionIcon intent="record" />
              Record Care Context
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Care Contexts" value={allRows.length} />
        <MetricCard
          label="Current Child Associations"
          value={allRows.reduce(
            (count, row) => count + currentMaternityChildren(row).length,
            0,
          )}
        />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={
            allRows.filter((row) => maternityReview(row).length > 0).length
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
                { value: "all", label: "All Care Contexts" },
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
          title: "Care Coordination",
          maternalName: "Maternal Patient At Capture",
          timingContext: "Source Care Period",
          children: "Source Child Associations",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function MaternityNew() {
  const context = useLocalActionContext();
  patientStore.useValue();
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("specialty.maternityNew").title} />
      <SourceCaptureForm<MaternityInput>
        initialValue={{
          maternalPatientId: "",
          title: "",
          pregnancyContext: "",
          timingContext: "",
          maternalContext: "",
          childContext: "",
          pendingContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        }}
        fields={maternityFields}
        title="Source Maternal And Child Context"
        saveLabel="Save Care Context"
        cancelHref={pageRegistry.build("specialty.maternity")}
        onSave={(input, key) =>
          href(maternityRepository.record(input, context, key).publicId)
        }
      >
        {(values, change) => (
          <FormSelection
            name="maternalPatient"
            label="Maternal Patient Context"
            value={values.maternalPatientId}
            options={patientRepository.list(context).map((p) => ({
              value: p.publicId,
              label: patientDisplayName(p),
            }))}
            onValueChange={(id) => change({ ...values, maternalPatientId: id })}
          />
        )}
      </SourceCaptureForm>
    </PageLayout>
  );
}
export function MaternityDetail({
  publicId,
  section = "context",
}: {
  publicId: string;
  section?: "context" | "children" | "history" | "record";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = maternityStore.useValue();
  patientStore.useValue();
  const row = maternityFor(state, context).find((r) => r.publicId === publicId);
  if (!row)
    return (
      <UnavailablePage title="Maternal And Child Context Is Unavailable" />
    );
  const flags = maternityReview(row),
    children = row.events.filter((e) => e.kind === "child_association");
  const initial: MaternityAccountInput = {
    kind: "maternal_review",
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
            {flags.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </FormSection>
      )}
      <>
        {section === "context" && (
          <div className="grid gap-5">
            <FormSection title="Original Maternal And Child Context">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Maternal Patient At Capture",
                    value: row.maternalName,
                  },
                  ...maternityFields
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
                ]}
              />
              <div className="mt-4 flex flex-wrap gap-2">
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.detail", {
                      patient: row.maternalPatientId,
                    })}
                  >
                    {row.maternalName}
                  </WorkspaceLink>
                </Button>
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.documents", {
                      patient: row.maternalPatientId,
                    })}
                  >
                    Maternal Documents
                  </WorkspaceLink>
                </Button>
              </div>
            </FormSection>
          </div>
        )}
        {section === "children" && (
          <div className="grid gap-5">
            {children.map((child) => (
              <FormSection
                key={child.publicId}
                title={
                  child.childNameAtCapture ??
                  "Source Child Without A Local Association"
                }
              >
                {row.events.some(
                  (e) =>
                    e.kind === "child_association" &&
                    e.relatedActivityId === child.publicId,
                ) && (
                  <p className="text-sm text-muted-foreground">
                    Earlier Source Association; Later Clarification Retained
                    Separately
                  </p>
                )}
                <RecordFieldList
                  fields={[
                    {
                      key: "description",
                      label: "Source Child And Association",
                      value: child.childDescription,
                    },
                    {
                      key: "scope",
                      label: "Source Scope And Limits",
                      value: child.scopeText,
                    },
                    {
                      key: "evidence",
                      label: "Supporting Evidence",
                      value: child.evidence,
                    },
                  ]}
                />
                {child.childPatientId && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Button asChild variant="outline">
                      <WorkspaceLink
                        href={pageRegistry.build("patient.detail", {
                          patient: child.childPatientId,
                        })}
                      >
                        Current Child Record
                      </WorkspaceLink>
                    </Button>
                    <Button asChild variant="outline">
                      <WorkspaceLink
                        href={pageRegistry.build("patient.documents", {
                          patient: child.childPatientId,
                        })}
                      >
                        Child Documents
                      </WorkspaceLink>
                    </Button>
                  </div>
                )}
              </FormSection>
            ))}
            {!children.length && (
              <p className="text-sm text-muted-foreground">
                No Source Child Association Recorded
              </p>
            )}
          </div>
        )}
        {section === "history" && (
          <div className="grid gap-5">
            <SourceAccountHistory
              entries={row.events}
              label={accountLabel}
              fields={(event) => [
                ...maternityAccountFields.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: event[f.key],
                })),
                ...sourceEvidenceFieldDefinitions.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: event[f.key],
                })),
                ...(event.childDescription
                  ? [
                      {
                        key: "child",
                        label: "Source Child And Association",
                        value: event.childDescription,
                      },
                      {
                        key: "childPatient",
                        label: "Child At Association Capture",
                        value:
                          event.childNameAtCapture ??
                          "No Local Patient Association",
                      },
                    ]
                  : []),
                ...(event.childAssociationId
                  ? [
                      {
                        key: "childBasis",
                        label: "Exact Child Association Reviewed",
                        value: (() => {
                          const child = children.find(
                            (c) => c.publicId === event.childAssociationId,
                          );
                          return child
                            ? (child.childNameAtCapture ??
                                child.childDescription) +
                                " · " +
                                formatInstant(
                                  child.recordedAt,
                                  w.facility.timezone,
                                )
                            : "Child Association Unavailable";
                        })(),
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
                fieldDefinitions={maternityAccountFields}
                fieldsByActivity={{ child_association: maternityChildFields }}
                extraFields={sourceEvidenceFieldDefinitions}
                options={maternityAccountOptions}
                selections={[
                  {
                    key: "childPatientId",
                    label: "Known Child Patient",
                    kinds: ["child_association"],
                    options: [
                      {
                        value: "none",
                        label: "Source Child Without A Local Association",
                      },
                      ...patientRepository
                        .list(context)
                        .filter((p) => p.publicId !== row.maternalPatientId)
                        .map((p) => ({
                          value: p.publicId,
                          label: patientDisplayName(p),
                        })),
                    ],
                  },
                  {
                    key: "childAssociationId",
                    label: "Exact Child Association",
                    kinds: ["child_review"],
                    options: children.map((c) => ({
                      value: c.publicId,
                      label: formatRecordedLabel(
                        c.childNameAtCapture ?? c.childDescription!,
                        c.recordedAt,
                        w.facility.timezone,
                      ),
                    })),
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
                          e.kind === "child_association"
                            ? (e.childNameAtCapture ?? e.childDescription!)
                            : accountLabel(e.kind),
                          e.recordedAt,
                          w.facility.timezone,
                        ),
                      })),
                    ],
                  },
                ]}
                documents={[]}
                onSave={(input, expected, key) =>
                  maternityRepository.activity(
                    row.publicId,
                    {
                      ...input,
                      childPatientId:
                        input.childPatientId === "none"
                          ? undefined
                          : input.childPatientId,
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
      </>
    </PageLayout>
  );
}
