"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  homeRequestFields,
  homeRequestActivityFields,
  homeRequestActivityOptions,
  homeRequestLatestDecision,
  type HomeRequestInput,
  type HomeRequestActivityInput,
  type HomeRequestView,
} from "@rikuj/care-contracts/home-request-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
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
import { patientStore, patientRepository } from "../patients/local-repository";
import {
  homeRequestStore,
  homeRequestsFor,
  homeRequestRepository,
} from "./request-repository";
import {
  homeArrangementStore,
  homeArrangementsFor,
} from "./arrangement-repository";
const href = (id: string) =>
  pageRegistry.build("home.request", { request: id });
const activityLabel = (kind: HomeRequestActivityInput["kind"]) =>
  homeRequestActivityOptions.find((option) => option.value === kind)!.label;
function decisionLabel(row: HomeRequestView) {
  const decision = homeRequestLatestDecision(row);
  return !decision
    ? "Decision Not Recorded"
    : decision.kind === "acceptance_account"
      ? "Acceptance Recorded"
      : decision.kind === "decline_account"
        ? "Decline Recorded"
        : "Withdrawal Recorded";
}
const helper = createColumnHelper<DataTableFeatures, HomeRequestView>();
export function HomeRequestList() {
  const context = useLocalActionContext(),
    state = homeRequestStore.useValue();
  patientStore.useValue();
  const [decisionFilter, setDecisionFilter] = useState("all");
  const allRows = homeRequestsFor(state, context);
  const decisions = [...new Set(allRows.map(decisionLabel))].sort();
  const rows = allRows.filter(
    (row) =>
      decisionFilter === "all" ||
      `decision:${decisionLabel(row)}` === decisionFilter,
  );
  const columns = helper.columns([
    helper.accessor((row) => row.patientName ?? row.patientContext, {
      id: "patient",
      header: "Patient Context",
    }),
    helper.accessor("title", {
      header: "Home-Service Request",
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
    helper.accessor("receivingTeam", {
      header: "Requested Team",
      enableGrouping: true,
    }),
    helper.accessor("timingContext", {
      header: "Requested Coverage",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(decisionLabel, {
      id: "decision",
      header: "Latest Source Decision",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge
          tone={
            homeRequestLatestDecision(row.original)?.kind === "decline_account"
              ? "warning"
              : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "home.intake",
    ["patient", "title", "receivingTeam", "timingContext", "decision"],
    ["receivingTeam", "decision"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("home.intake").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("home.requestNew")}>
              <ActionIcon intent="request" />
              New Home-Service Request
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
          label="Acceptance Accounts"
          value={
            allRows.filter(
              (row) =>
                homeRequestLatestDecision(row)?.kind === "acceptance_account",
            ).length
          }
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setDecisionFilter("all");
        }}
        activeFilterCount={Number(decisionFilter !== "all")}
        filters={
          <div className="w-full sm:w-auto sm:min-w-48">
            <SelectionChip
              label="Latest Source Decision"
              value={decisionFilter}
              options={[
                { value: "all", label: "All Source Decisions" },
                ...decisions.map((label) => ({
                  value: `decision:${label}`,
                  label,
                })),
              ]}
              onValueChange={setDecisionFilter}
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
          patient: "Patient Context",
          title: "Home-Service Request",
          receivingTeam: "Requested Team",
          timingContext: "Requested Coverage",
          decision: "Latest Source Decision",
        }}
      />
    </PageLayout>
  );
}
export function HomeRequestForm() {
  const context = useLocalActionContext(),
    router = useRouter();
  patientStore.useValue();
  const [values, setValues] = useState<HomeRequestInput>({
      title: "",
      patientContext: "",
      requesterContext: "",
      requestedService: "",
      locationContext: "",
      timingContext: "",
      instructionContext: "",
      receivingTeam: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: HomeRequestInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("home.requestNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="home.requestNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = homeRequestRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Home-Service Request"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Request And Patient Context">
          <FormSelection
            name="patient"
            label="Local Patient Association"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "Local Patient Not Linked" },
              ...patientRepository.list(context).map((patient) => ({
                value: patient.publicId,
                label: patientDisplayName(patient),
              })),
            ]}
            onValueChange={(id) =>
              changed({ ...values, patientId: id === "none" ? undefined : id })
            }
          />
          <ConfiguredFields
            fields={homeRequestFields}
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
            <WorkspaceLink href={pageRegistry.build("home.intake")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Home-Service Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function HomeRequestDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = homeRequestStore.useValue(),
    arrangements = homeArrangementStore.useValue(),
    w = useWorkspace();
  const row = homeRequestsFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  patientStore.useValue();
  if (!row)
    return (
      <UnavailablePage title="Home-Service Request Not Found In This Workspace" />
    );
  const patient = row.patientId
    ? patientRepository.get(context, row.patientId)
    : undefined;
  if (row.patientId && !patient)
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  const initial: HomeRequestActivityInput = {
    kind: "information_query",
    scopeText: "",
    responsibleContext: "",
    instructionContext: "",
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
          section !== "activity" &&
          pageRegistry.isVisible("home.requestActivity", w.displayContext) ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.requestActivity", {
                  request: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Request Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "activity" &&
              pageRegistry.isVisible(
                "home.requestActivity",
                w.displayContext,
              ) && (
                <DropdownMenuItem className="lg:hidden" asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("home.requestActivity", {
                      request: publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Request Account
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {pageRegistry.isVisible(
              "home.requestArrangementNew",
              w.displayContext,
            ) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.requestArrangementNew", {
                    request: publicId,
                  })}
                >
                  <ActionIcon intent="create" />
                  New Service Arrangement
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
          </>
        }
      />
      {section === "overview" && (
        <div className="grid gap-5">
          <FormSection title="Request Information">
            <RecordFieldList
              fields={[
                { key: "title", label: "Request", value: row.title },
                {
                  key: "decision",
                  label: "Source Decision",
                  value: (
                    <StatusBadge tone="neutral">
                      {decisionLabel(row)}
                    </StatusBadge>
                  ),
                },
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
          {homeArrangementsFor(arrangements, context).some(
            (item) => item.requestId === publicId,
          ) && (
            <FormSection title="Service Arrangements">
              <ul className="grid gap-2">
                {homeArrangementsFor(arrangements, context)
                  .filter((item) => item.requestId === publicId)
                  .map((item) => (
                    <li key={item.publicId}>
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("home.arrangement", {
                          arrangement: item.publicId,
                        })}
                      >
                        {item.versions.at(-1)!.title} · Version{" "}
                        {item.versions.at(-1)!.version}
                      </WorkspaceLink>
                    </li>
                  ))}
              </ul>
            </FormSection>
          )}
          {homeRequestLatestDecision(row) && (
            <FormSection title="Latest Source Decision">
              <p className="font-medium">
                {formatRecordedLabel(
                  activityLabel(homeRequestLatestDecision(row)!.kind),
                  homeRequestLatestDecision(row)!.recordedAt,
                  w.facility.timezone,
                )}
              </p>
              <p className="whitespace-pre-wrap break-words text-sm">
                {homeRequestLatestDecision(row)!.scopeText}
              </p>
              <p className="whitespace-pre-wrap break-words text-sm">
                {homeRequestLatestDecision(row)!.responsibleContext}
              </p>
            </FormSection>
          )}
          <FormSection title="Original Request">
            <RecordFieldList
              fields={[
                ...homeRequestFields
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
                recorded(row),
              ]}
            />
          </FormSection>
        </div>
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
                    ...homeRequestActivityFields.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value: event[field.key],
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
              No Request Activity Recorded
            </p>
          )}
        </div>
      )}
      {section === "activity" && (
        <FormSection title="Record Source Request Account">
          <SourceActivityForm
            initialValue={initial}
            eventCount={row.events.length}
            fieldDefinitions={homeRequestActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            options={homeRequestActivityOptions}
            selections={[
              {
                key: "relatedActivityId",
                label: "Related Earlier Request Account",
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
              homeRequestRepository.activity(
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
