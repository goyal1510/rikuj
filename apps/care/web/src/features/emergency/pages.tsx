"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import {
  emergencyFields,
  emergencyAccountFields,
  emergencyAccountOptions,
  emergencyReview,
  type EmergencyInput,
  type EmergencyView,
  type EmergencyAccountInput,
} from "@rikuj/care-contracts/emergency-view";
import {
  sourceReviewLabels,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { FormSelection } from "@rikuj/ui/form-selection";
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
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceCaptureForm } from "../local/source-capture-form";
import { SourceAccountHistory } from "../local/source-account-history";
import { patientStore, patientRepository } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { hospitalRequestLabel } from "../hospital/presentation";
import { clinicalStore } from "../clinical/local-repository";
import { inLocalScope } from "../local/action-context";
import {
  emergencyStore,
  emergencyFor,
  emergencyRepository,
} from "./local-repository";
const href = (work: string) =>
  pageRegistry.build("specialty.emergencyDetail", { work });
const helper = createColumnHelper<DataTableFeatures, EmergencyView>();
const accountLabel = (kind: EmergencyAccountInput["kind"]) =>
  emergencyAccountOptions.find((o) => o.value === kind)!.label;
export function EmergencyList() {
  const context = useLocalActionContext(),
    state = emergencyStore.useValue();
  const patients = patientStore.useValue();
  const [contextFilter, setContextFilter] = useState("all");
  const allRows = emergencyFor(state, context);
  const rows = allRows.filter(
    (row) =>
      contextFilter === "all" ||
      (contextFilter === "follow-up" && emergencyReview(row).length > 0) ||
      (contextFilter === "source-only" && !row.patientId),
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Work Context",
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
      (r) =>
        r.patientId
          ? patientDisplayName(
              patients.patients.find(
                (patient) =>
                  patient.publicId === r.patientId &&
                  patient.organizationId === r.organizationId,
              ) ?? {},
            )
          : r.subjectDescription,
      {
        id: "subject",
        header: "Patient Context",
        cell: ({ getValue }) => <DataTableText value={getValue()} />,
      },
    ),
    helper.accessor("responsibilityContext", {
      header: "Source Team Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(
      (r) =>
        r.events.at(-1)
          ? accountLabel(r.events.at(-1)!.kind)
          : "No Source Account",
      { id: "account", header: "Latest Source Account", enableGrouping: true },
    ),
    helper.accessor((r) => emergencyReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "specialty.emergency",
    ["title", "subject", "responsibilityContext", "account", "review"],
    ["account"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("specialty.emergency").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("specialty.emergencyNew")}>
              <ActionIcon intent="record" />
              Record Work Context
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Work Contexts" value={allRows.length} />
        <MetricCard
          label="Source-Only Context"
          value={allRows.filter((row) => !row.patientId).length}
        />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={
            allRows.filter((row) => emergencyReview(row).length > 0).length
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
                { value: "source-only", label: "Without Local Patient" },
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
          title: "Work Context",
          subject: "Patient Context",
          responsibilityContext: "Source Team Context",
          account: "Latest Source Account",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function EmergencyNew() {
  const context = useLocalActionContext();
  patientStore.useValue();
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("specialty.emergencyNew").title} />
      <SourceCaptureForm<EmergencyInput>
        initialValue={{
          title: "",
          subjectDescription: "",
          arrivalContext: "",
          responsibilityContext: "",
          packetContext: "",
          pendingContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        }}
        fields={emergencyFields}
        title="Source Work Context"
        saveLabel="Save Work Context"
        cancelHref={pageRegistry.build("specialty.emergency")}
        onSave={(input, key) =>
          href(emergencyRepository.record(input, context, key).publicId)
        }
      >
        {(values, change) => (
          <FormSelection
            name="patient"
            label="Known Local Patient"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "Local Association Not Established" },
              ...patientRepository.list(context).map((p) => ({
                value: p.publicId,
                label: patientDisplayName(p),
              })),
            ]}
            onValueChange={(v) =>
              change({ ...values, patientId: v === "none" ? undefined : v })
            }
          />
        )}
      </SourceCaptureForm>
    </PageLayout>
  );
}
export function EmergencyDetail({
  publicId,
  section = "context",
}: {
  publicId: string;
  section?: "context" | "history" | "record" | "related";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = emergencyStore.useValue(),
    stays = hospitalStore.useValue(),
    clinical = clinicalStore.useValue();
  patientStore.useValue();
  const row = emergencyFor(state, context).find((r) => r.publicId === publicId);
  if (!row) return <UnavailablePage title="Emergency Work Is Unavailable" />;
  const patient = row.patientId
    ? patientRepository.get(context, row.patientId)
    : undefined;
  const initial: EmergencyAccountInput = {
    kind: "arrival",
    scopeText: "",
    responsibleContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const flags = emergencyReview(row);
  const patientStays = patient
    ? stays.cases.filter(
        (r) => r.patientId === patient.publicId && inLocalScope(r, context),
      )
    : [];
  const ownConsultations = patient
    ? clinical.consultations.filter(
        (r) =>
          r.patientId === patient.publicId &&
          inLocalScope(r, context) &&
          r.clinicianId === context.actorId,
      )
    : [];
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
      <>
        {section === "context" && (
          <div className="grid gap-5">
            <FormSection title="Original Source Context">
              <RecordFieldList
                fields={[
                  {
                    key: "patient",
                    label: "Patient At Capture",
                    value:
                      row.patientName ?? "Local Association Not Established",
                  },
                  ...emergencyFields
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
                ...emergencyAccountFields.map((f) => ({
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
            <FormSection title="Record Source Event">
              <SourceActivityForm
                initialValue={initial}
                eventCount={row.events.length}
                fieldDefinitions={emergencyAccountFields}
                extraFields={sourceEvidenceFieldDefinitions}
                options={emergencyAccountOptions}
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
                  emergencyRepository.activity(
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
            <FormSection title="Known Patient Records">
              {patient ? (
                <>
                  <div className="flex flex-wrap gap-2">
                    {(
                      [
                        "patient.detail",
                        "patient.documents",
                        "patient.requests",
                      ] as const
                    )
                      .filter((key) =>
                        pageRegistry.isVisible(key, w.displayContext),
                      )
                      .map((key) => (
                        <Button key={key} asChild variant="outline">
                          <WorkspaceLink
                            href={pageRegistry.build(key, {
                              patient: patient.publicId,
                            })}
                          >
                            {pageRegistry.get(key).title}
                          </WorkspaceLink>
                        </Button>
                      ))}
                  </div>
                  <ul className="mt-4 grid gap-3 text-sm">
                    {patientStays.map((stay) => (
                      <li key={stay.publicId}>
                        <WorkspaceLink
                          className="text-primary hover:underline"
                          href={pageRegistry.build("hospital.detail", {
                            stay: stay.publicId,
                          })}
                        >
                          {patientDisplayName(patient)} ·{" "}
                          {hospitalRequestLabel(stay, w.facility.timezone)}
                        </WorkspaceLink>
                      </li>
                    ))}
                    {ownConsultations.map((c) => (
                      <li key={c.publicId}>
                        <WorkspaceLink
                          className="text-primary hover:underline"
                          href={pageRegistry.build("clinical.detail", {
                            consultation: c.publicId,
                          })}
                        >
                          Your Consultation ·{" "}
                          {formatInstant(c.startedAt, w.facility.timezone)}
                        </WorkspaceLink>
                      </li>
                    ))}
                  </ul>
                  {(patientStays.length > 0 || ownConsultations.length > 0) && (
                    <p className="mt-3 text-sm text-muted-foreground">
                      Same-Patient Records; Association With This Emergency
                      Context Not Established
                    </p>
                  )}
                </>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Local Patient Association Not Established
                </p>
              )}
            </FormSection>
          </div>
        )}
      </>
    </PageLayout>
  );
}
