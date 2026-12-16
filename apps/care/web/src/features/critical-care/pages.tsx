"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  criticalCareFields,
  criticalCareAccountFields,
  criticalCareAccountOptions,
  criticalCareReview,
  type CriticalCareInput,
  type CriticalCareView,
  type CriticalCareAccountInput,
} from "@rikuj/care-contracts/critical-care-view";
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
import { hospitalStore } from "../hospital/local-repository";
import { hospitalRequestLabel } from "../hospital/presentation";
import { inLocalScope } from "../local/action-context";
import {
  criticalCareStore,
  criticalCareFor,
  criticalCareRepository,
  criticalStaySnapshot,
  sameCriticalStaySnapshot,
} from "./local-repository";
const href = (work: string) =>
  pageRegistry.build("specialty.criticalDetail", { work });
const helper = createColumnHelper<DataTableFeatures, CriticalCareView>();
const accountLabel = (kind: CriticalCareAccountInput["kind"]) =>
  criticalCareAccountOptions.find((o) => o.value === kind)!.label;
export function CriticalCareList() {
  const context = useLocalActionContext(),
    state = criticalCareStore.useValue();
  const patients = patientStore.useValue();
  const [contextFilter, setContextFilter] = useState("all");
  const allRows = criticalCareFor(state, context);
  const rows = allRows.filter(
    (row) =>
      contextFilter === "all" ||
      (contextFilter === "follow-up" && criticalCareReview(row).length > 0),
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
    helper.accessor("unitContext", {
      header: "Source Unit Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(
      (r) =>
        r.stayBasis.currentLocation
          ? r.stayBasis.currentLocation.ward +
            " · " +
            r.stayBasis.currentLocation.label
          : "No Current Bed At Capture",
      { id: "location", header: "Stay Location At Capture" },
    ),
    helper.accessor((r) => criticalCareReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "specialty.critical",
    ["title", "patientName", "unitContext", "location", "review"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("specialty.critical").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("specialty.criticalNew")}>
              <ActionIcon intent="record" />
              Record Care Context
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Work Contexts" value={allRows.length} />
        <MetricCard
          label="Patient Records"
          value={new Set(allRows.map((row) => row.patientId)).size}
        />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={
            allRows.filter((row) => criticalCareReview(row).length > 0).length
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
                { value: "all", label: "All Contexts" },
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
          patientName: "Patient",
          unitContext: "Source Unit Context",
          location: "Stay Location At Capture",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function CriticalCareNew() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    stays = hospitalStore.useValue();
  patientStore.useValue();
  const options = stays.cases.filter(
    (s) =>
      inLocalScope(s, context) && patientRepository.get(context, s.patientId),
  );
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("specialty.criticalNew").title} />
      <SourceCaptureForm<CriticalCareInput>
        initialValue={{
          stayId: "",
          title: "",
          unitContext: "",
          teamContext: "",
          careContext: "",
          pendingContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        }}
        fields={criticalCareFields}
        title="Source Care Context"
        saveLabel="Save Care Context"
        cancelHref={pageRegistry.build("specialty.critical")}
        onSave={(input, key) =>
          href(criticalCareRepository.record(input, context, key).publicId)
        }
      >
        {(values, change) => (
          <>
            <FormSelection
              name="stay"
              label="Exact Existing Stay"
              value={values.stayId}
              options={options.map((s) => ({
                value: s.publicId,
                label:
                  patientDisplayName(
                    patientRepository.get(context, s.patientId)!,
                  ) +
                  " · " +
                  hospitalRequestLabel(s, w.facility.timezone),
              }))}
              onValueChange={(id) =>
                change({
                  ...values,
                  stayId: id,
                  stayBasis: criticalStaySnapshot(id, context),
                })
              }
            />
            {values.stayBasis && (
              <>
                <RecordFieldList
                  fields={[
                    {
                      key: "bed",
                      label: "Stay Location At Selection",
                      value: values.stayBasis.currentLocation
                        ? values.stayBasis.currentLocation.ward +
                          " · " +
                          values.stayBasis.currentLocation.label
                        : "No Current Bed",
                    },
                    {
                      key: "admission",
                      label: "Admission At Selection",
                      value: values.stayBasis.admissionAt
                        ? formatInstant(
                            values.stayBasis.admissionAt,
                            w.facility.timezone,
                          )
                        : "Not Recorded",
                    },
                  ]}
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    change({
                      ...values,
                      stayBasis: criticalStaySnapshot(values.stayId, context),
                    })
                  }
                >
                  Refresh Selected Stay Basis
                </Button>
              </>
            )}
          </>
        )}
      </SourceCaptureForm>
    </PageLayout>
  );
}
export function CriticalCareDetail({
  publicId,
  section = "context",
}: {
  publicId: string;
  section?: "context" | "history" | "record" | "stay";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = criticalCareStore.useValue();
  hospitalStore.useValue();
  const row = criticalCareFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  if (!row)
    return <UnavailablePage title="Critical Care Context Is Unavailable" />;
  let changed = false;
  try {
    changed = !sameCriticalStaySnapshot(
      row.stayBasis,
      criticalStaySnapshot(row.stayId, context),
    );
  } catch {
    changed = true;
  }
  const flags = criticalCareReview(row),
    initial: CriticalCareAccountInput = {
      kind: "request",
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
      {changed && (
        <p className="text-sm text-amber-800">
          Current Stay Context Changed Or Is Unavailable; Original Basis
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
            <FormSection title="Original Stay And Source Context">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Patient At Capture",
                    value: row.patientName,
                  },
                  {
                    key: "location",
                    label: "Stay Location At Capture",
                    value: row.stayBasis.currentLocation
                      ? row.stayBasis.currentLocation.ward +
                        " · " +
                        row.stayBasis.currentLocation.label
                      : "No Current Bed At Capture",
                  },
                  {
                    key: "admission",
                    label: "Admission At Capture",
                    value: row.stayBasis.admissionAt
                      ? formatInstant(
                          row.stayBasis.admissionAt,
                          w.facility.timezone,
                        )
                      : "Not Recorded",
                  },
                  {
                    key: "departure",
                    label: "Hospital Departure At Capture",
                    value: row.stayBasis.departureAt
                      ? formatInstant(
                          row.stayBasis.departureAt,
                          w.facility.timezone,
                        )
                      : "Not Recorded",
                  },
                  ...criticalCareFields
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
            </FormSection>
          </div>
        )}
        {section === "history" && (
          <div className="grid gap-5">
            <SourceAccountHistory
              entries={row.events}
              label={accountLabel}
              fields={(event) => [
                ...criticalCareAccountFields.map((f) => ({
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
          </div>
        )}
        {section === "record" && (
          <div className="grid gap-5">
            <FormSection title="Record Source Account">
              <SourceActivityForm
                initialValue={initial}
                eventCount={row.events.length}
                fieldDefinitions={criticalCareAccountFields}
                extraFields={sourceEvidenceFieldDefinitions}
                options={criticalCareAccountOptions}
                selections={[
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
                  criticalCareRepository.activity(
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
        {section === "stay" && (
          <div className="grid gap-5">
            <FormSection title="Current Source Record Links">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "hospital.detail",
                    "hospital.care",
                    "hospital.medicines",
                    "hospital.discharge",
                  ] as const
                )
                  .filter((key) =>
                    pageRegistry.isVisible(key, w.displayContext),
                  )
                  .map((key) => (
                    <Button key={key} asChild variant="outline">
                      <WorkspaceLink
                        href={pageRegistry.build(key, { stay: row.stayId })}
                      >
                        {key === "hospital.detail"
                          ? "Stay Overview"
                          : pageRegistry.get(key).title}
                      </WorkspaceLink>
                    </Button>
                  ))}
                <Button asChild variant="outline">
                  <WorkspaceLink
                    href={pageRegistry.build("patient.documents", {
                      patient: row.patientId,
                    })}
                  >
                    Patient Documents
                  </WorkspaceLink>
                </Button>
              </div>
            </FormSection>
          </div>
        )}
      </>
    </PageLayout>
  );
}
