"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  transportFields,
  transportActivityFields,
  transportActivityOptions,
  transportReview,
  type TransportInput,
  type TransportActivityInput,
  type TransportView,
} from "@rikuj/care-contracts/transport-view";
import type { ReferralView } from "@rikuj/care-contracts/referral-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { inLocalScope } from "../local/action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { referralStore } from "./referral-repository";
import {
  transportStore,
  transportFor,
  transportRepository,
} from "./transport-repository";
const href = (id: string) =>
  pageRegistry.build("records.transportTrip", { trip: id });
const activityLabel = (kind: TransportActivityInput["kind"]) =>
  transportActivityOptions.find((option) => option.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, TransportView>();
export function TransportList() {
  const context = useLocalActionContext(),
    state = transportStore.useValue();
  patientStore.useValue();
  const [activityFilter, setActivityFilter] = useState("all");
  const allRows = transportFor(state, context);
  const currentActivity = (row: TransportView) =>
    row.events.at(-1)
      ? activityLabel(row.events.at(-1)!.kind)
      : "Request Recorded";
  const activities = [...new Set(allRows.map(currentActivity))].sort();
  const rows = allRows.filter(
    (row) =>
      activityFilter === "all" ||
      `activity:${currentActivity(row)}` === activityFilter,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Transport Request",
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
    helper.accessor((row) => row.patientName ?? row.recipientContext, {
      id: "patient",
      header: "Patient Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("originContext", {
      header: "Sending Place",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
      enableGrouping: true,
    }),
    helper.accessor("destinationContext", {
      header: "Intended Destination",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
      enableGrouping: true,
    }),
    helper.accessor("requestedOperator", {
      header: "Requested Transport Team",
    }),
    helper.accessor(
      (row) =>
        row.events.at(-1)
          ? activityLabel(row.events.at(-1)!.kind)
          : "Request Recorded",
      {
        id: "activity",
        header: "Latest Recorded Activity",
        enableGrouping: true,
      },
    ),
    helper.accessor((row) => transportReview(row).length, {
      id: "review",
      header: "Evidence Review Items",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "records.transport",
    [
      "title",
      "patient",
      "originContext",
      "destinationContext",
      "requestedOperator",
      "activity",
      "review",
    ],
    ["originContext", "destinationContext", "activity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("records.transport").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("records.transportNew")}>
              <ActionIcon intent="request" />
              New Transport Request
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Requests" value={allRows.length} />
        <MetricCard
          label="Source-Only Context"
          value={allRows.filter((row) => !row.patientId).length}
        />
        <MetricCard
          label="With Review Items"
          value={
            allRows.filter((row) => transportReview(row).length > 0).length
          }
        />
      </div>
      <DataTable
        activeFilterCount={Number(activityFilter !== "all")}
        onResetFilters={() => setActivityFilter("all")}
        filters={
          <div className="max-w-sm">
            <SelectionChip
              label="Latest Recorded Activity"
              value={activityFilter}
              options={[
                { value: "all", label: "All Activities" },
                ...activities.map((label) => ({
                  value: `activity:${label}`,
                  label,
                })),
              ]}
              onValueChange={setActivityFilter}
            />
          </div>
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Transport Request",
          patient: "Patient Context",
          originContext: "Sending Place",
          destinationContext: "Intended Destination",
          requestedOperator: "Requested Transport Team",
          activity: "Latest Recorded Activity",
          review: "Evidence Review Items",
        }}
      />
    </PageLayout>
  );
}
export function TransportFromReferral({ referralId }: { referralId: string }) {
  const context = useLocalActionContext(),
    state = referralStore.useValue();
  const row = state.rows.find(
    (row) => row.publicId === referralId && inLocalScope(row, context),
  );
  return row ? (
    <TransportForm key={row.publicId} referral={row} />
  ) : (
    <UnavailablePage title="Referral Not Found In This Workspace" />
  );
}
export function TransportForm({ referral }: { referral?: ReferralView }) {
  const context = useLocalActionContext(),
    router = useRouter();
  patientStore.useValue();
  const referrals = referralStore.useValue();
  const [values, setValues] = useState<TransportInput>({
      title: "",
      patientId: referral?.patientId,
      referralId: referral?.publicId,
      recipientContext: "",
      originContext: "",
      destinationContext: referral?.destinationContext ?? "",
      journeyContext: "",
      assistanceContext: "",
      requestedOperator: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: TransportInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  const pageKey = referral
    ? "records.transportFromReferral"
    : "records.transportNew";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{ referral: referral?.publicId ?? "" }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = transportRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Transport Request"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Patient And Referral Association">
          {referral ? (
            <WorkspaceLink
              className="font-medium text-primary hover:underline"
              href={pageRegistry.build("records.referral", {
                referral: referral.publicId,
              })}
            >
              {" "}
              {patientRepository.get(context, referral.patientId)
                ?.recordedName ?? referral.patientId}
            </WorkspaceLink>
          ) : (
            <>
              <FormSelection
                name="patient"
                label="Patient Association"
                value={values.patientId ?? "none"}
                options={[
                  { value: "none", label: "Local Patient Not Linked" },
                  ...patientRepository.list(context).map((patient) => ({
                    value: patient.publicId,
                    label: patientDisplayName(patient),
                  })),
                ]}
                onValueChange={(id) =>
                  changed({
                    ...values,
                    patientId: id === "none" ? undefined : id,
                    referralId: undefined,
                  })
                }
              />
              <FormSelection
                name="referral"
                label="Referral Or Transfer Association"
                value={values.referralId ?? "none"}
                options={[
                  { value: "none", label: "Referral Not Linked" },
                  ...referrals.rows
                    .filter(
                      (row) =>
                        row.patientId === values.patientId &&
                        inLocalScope(row, context),
                    )
                    .map((row) => ({
                      value: row.publicId,
                      label: row.requestedService,
                    })),
                ]}
                onValueChange={(id) =>
                  changed({
                    ...values,
                    referralId: id === "none" ? undefined : id,
                  })
                }
              />
            </>
          )}
        </FormSection>
        <FormSection title="Journey Request">
          <ConfiguredFields
            fields={transportFields}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("records.transport")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Transport Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function TransportDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = transportStore.useValue(),
    w = useWorkspace();
  const row = transportFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  patientStore.useValue();
  const referrals = referralStore.useValue();
  if (!row)
    return (
      <UnavailablePage title="Transport Request Not Found In This Workspace" />
    );
  const patient = row.patientId
    ? patientRepository.get(context, row.patientId)
    : undefined;
  if (row.patientId && !patient)
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  const referral = referrals.rows.find(
    (r) =>
      r.publicId === row.referralId &&
      r.patientId === row.patientId &&
      inLocalScope(r, context),
  );
  const initial: TransportActivityInput = {
    kind: "operator_acceptance",
    scopeText: "",
    responsibleContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const recorded = (item: { recordedAt: string; recordedBy: string }) => ({
    key: "recorded",
    label: "Recorded",
    value:
      formatInstant(item.recordedAt, w.facility.timezone) +
      " · " +
      (profiles.find((profile) => profile.id === item.recordedBy)?.name ??
        "Account Reference Unavailable"),
  });
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={row.title}
        actions={
          section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("records.transportActivity", {
                  trip: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Journey Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.transportActivity", {
                    trip: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Journey Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {patient && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("patient.detail", {
                    patient: patient.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Patient
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {referral && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.referral", {
                    referral: referral.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Referral
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <FormSection title="Transport Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Transport Request", value: row.title },
              {
                key: "patient",
                label: "Patient",
                value: patient
                  ? patientDisplayName(patient)
                  : "Local Patient Not Linked",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "overview" && transportReview(row).length > 0 && (
        <FormSection title="Journey Evidence Review">
          <ul className="grid gap-2 text-sm">
            {transportReview(row).map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      {section === "overview" && (
        <FormSection title="Original Journey Request">
          <RecordFieldList
            fields={[
              ...transportFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key] ?? "Not Recorded",
                })),
              ...sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: row[field.key],
              })),
              ...(row.referralSnapshot
                ? [
                    {
                      key: "referral-destination",
                      label: "Referral Destination At Capture",
                      value: row.referralSnapshot.destinationContext,
                    },
                    {
                      key: "referral-service",
                      label: "Referral Service At Capture",
                      value: row.referralSnapshot.requestedService,
                    },
                  ]
                : []),
              recorded(row),
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length ? (
            [...row.events].reverse().map((event) => (
              <FormSection
                key={event.publicId}
                title={activityLabel(event.kind)}
              >
                {event.relatedActivityId && (
                  <p className="text-sm">
                    Related Account:{" "}
                    {(() => {
                      const source = row.events.find(
                        (item) => item.publicId === event.relatedActivityId,
                      );
                      return source
                        ? formatRecordedLabel(
                            activityLabel(source.kind),
                            source.recordedAt,
                            w.facility.timezone,
                          )
                        : "Earlier Account Unavailable";
                    })()}
                  </p>
                )}
                <RecordFieldList
                  fields={[
                    ...transportActivityFields.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value: event[field.key] ?? "Not Recorded",
                    })),
                    ...sourceEvidenceFieldDefinitions.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value: event[field.key],
                    })),
                    recorded(event),
                  ]}
                />
              </FormSection>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Journey Activity Recorded
            </p>
          )}
        </div>
      )}
      {section === "activity" && (
        <FormSection title="Record Journey Account">
          <SourceActivityForm
            initialValue={initial}
            eventCount={row.events.length}
            fieldDefinitions={transportActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            options={transportActivityOptions}
            selections={[
              {
                key: "relatedActivityId",
                label: "Related Earlier Journey Account",
                options: [
                  { value: "none", label: "Earlier Account Not Linked" },
                  ...row.events.map((event) => ({
                    value: event.publicId,
                    label: formatRecordedLabel(
                      activityLabel(event.kind),
                      event.recordedAt,
                      w.facility.timezone,
                    ),
                  })),
                ],
              },
            ]}
            documents={[]}
            onSave={(input, expected, key) =>
              transportRepository.activity(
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
      )}
    </PageLayout>
  );
}
