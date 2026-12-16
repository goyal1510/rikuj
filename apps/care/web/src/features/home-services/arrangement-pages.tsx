"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { patientStore, patientRepository } from "../patients/local-repository";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SelectionChip } from "@rikuj/ui/chips";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  homeArrangementFields,
  homeArrangementOptions,
  type HomeArrangementView,
  type HomeArrangementInput,
} from "@rikuj/care-contracts/home-arrangement-view";
import {
  homeRequestLatestDecision,
  type HomeRequestView,
} from "@rikuj/care-contracts/home-request-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions, FormField } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  DataTable,
  DataTableText,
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
import { homeRequestStore, homeRequestsFor } from "./request-repository";
import {
  homeArrangementStore,
  homeArrangementsFor,
  homeArrangementRepository,
} from "./arrangement-repository";
const detailHref = (id: string) =>
  pageRegistry.build("home.arrangement", { arrangement: id });
const kindLabel = (kind: HomeArrangementInput["accountKind"]) =>
  homeArrangementOptions.find((row) => row.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, HomeArrangementView>();
export function HomeArrangementList() {
  const context = useLocalActionContext(),
    state = homeArrangementStore.useValue();
  patientStore.useValue();
  const [accountFilter, setAccountFilter] = useState("all");
  const allRows = homeArrangementsFor(state, context);
  const rows = allRows.filter(
    (row) =>
      accountFilter === "all" ||
      row.versions.at(-1)!.accountKind === accountFilter,
  );
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.title, {
      id: "title",
      header: "Service Arrangement",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={detailHref(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) =>
        row.versions.at(-1)!.patientName ?? row.versions.at(-1)!.partiesContext,
      {
        id: "patient",
        header: "Patient Context",
        cell: ({ getValue }) => <DataTableText value={getValue()} />,
      },
    ),
    helper.accessor((row) => kindLabel(row.versions.at(-1)!.accountKind), {
      id: "account",
      header: "Latest Source Account",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.timingContext, {
      id: "timing",
      header: "Period And Coverage",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "home.agreements",
    ["title", "patient", "account", "timing", "version"],
    ["account"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("home.agreements").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("home.arrangementNew")}>
              <ActionIcon intent="create" />
              New Service Arrangement
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Arrangements" value={allRows.length} />
        {[
          { value: "proposed", label: "Proposed Accounts" },
          { value: "agreed", label: "Agreed Accounts" },
          { value: "ended", label: "End Accounts" },
        ].map((item) => (
          <MetricCard
            key={item.value}
            label={item.label}
            value={
              allRows.filter(
                (row) => row.versions.at(-1)!.accountKind === item.value,
              ).length
            }
          />
        ))}
      </div>
      <DataTable
        onResetFilters={() => {
          setAccountFilter("all");
        }}
        activeFilterCount={Number(accountFilter !== "all")}
        filters={
          <div className="w-full sm:w-auto sm:min-w-48">
            <SelectionChip
              label="Latest Source Account"
              value={accountFilter}
              options={[
                { value: "all", label: "All Source Accounts" },
                ...homeArrangementOptions,
              ]}
              onValueChange={setAccountFilter}
            />
          </div>
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Service Arrangement",
          patient: "Patient Context",
          account: "Latest Source Account",
          timing: "Period And Coverage",
          version: "Version",
        }}
      />
    </PageLayout>
  );
}
export function HomeArrangementNew({ requestId }: { requestId?: string }) {
  const context = useLocalActionContext(),
    state = homeRequestStore.useValue();
  const [selected, setSelected] = useState(requestId ?? "");
  const request = homeRequestsFor(state, context).find(
    (row) => row.publicId === selected,
  );
  if (requestId && !request)
    return (
      <UnavailablePage title="Home-Service Request Not Found In This Workspace" />
    );
  if (request)
    return <HomeArrangementForm key={request.publicId} request={request} />;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("home.arrangementNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="home.arrangementNew" />}
      />
      <FormSection title="Home-Service Request">
        <FormSelection
          name="request"
          label="Request For Arrangement"
          value={selected}
          options={homeRequestsFor(state, context).map((row) => ({
            value: row.publicId,
            label: row.title,
          }))}
          onValueChange={setSelected}
        />
        <Button asChild variant="outline">
          <WorkspaceLink href={pageRegistry.build("home.requestNew")}>
            New Home-Service Request
          </WorkspaceLink>
        </Button>
      </FormSection>
    </PageLayout>
  );
}
function HomeArrangementForm({
  request,
  existing,
}: {
  request: HomeRequestView;
  existing?: HomeArrangementView;
}) {
  const context = useLocalActionContext(),
    router = useRouter(),
    latest = existing?.versions.at(-1);
  const [expectedVersion] = useState(latest?.version ?? 0),
    [requestCount] = useState(request.events.length);
  const [values, setValues] = useState<HomeArrangementInput>(() => ({
    requestId: request.publicId,
    requestEventCount: request.events.length,
    title: latest?.title ?? "",
    accountKind: latest?.accountKind ?? "proposed",
    partiesContext: latest?.partiesContext ?? request.patientContext,
    serviceScope: latest?.serviceScope ?? request.requestedService,
    careResponsibility: latest?.careResponsibility ?? request.receivingTeam,
    locationContext: latest?.locationContext ?? request.locationContext,
    timingContext: latest?.timingContext ?? request.timingContext,
    effectiveFrom: latest?.effectiveFrom,
    effectiveThrough: latest?.effectiveThrough,
    instructionContext:
      latest?.instructionContext ?? request.instructionContext,
    staffingContext: latest?.staffingContext ?? "",
    payerContext: latest?.payerContext ?? request.payerContext ?? "",
    commercialContext: latest?.commercialContext ?? "",
    equipmentContext: latest?.equipmentContext ?? "",
    sourceReference: latest?.sourceReference,
    sourceIssuer: latest?.sourceIssuer,
    sourceName: latest?.sourceName ?? "",
    sourceTimingText: latest?.sourceTimingText ?? "",
    evidence: latest?.evidence ?? "",
    documentIds: [],
  }));
  const [reason, setReason] = useState(""),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof HomeArrangementInput>(
    field: K,
    value: HomeArrangementInput[K],
  ) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const pageKey = existing ? "home.arrangementEdit" : "home.arrangementNew";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{ arrangement: existing?.publicId ?? "" }}
          />
        }
      />
      <WorkspaceLink
        className="text-primary hover:underline"
        href={pageRegistry.build("home.request", { request: request.publicId })}
      >
        {request.title}
      </WorkspaceLink>
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const saved = homeArrangementRepository.save(
              { ...values, requestEventCount: requestCount },
              context,
              key,
              existing
                ? { id: existing.publicId, expectedVersion, reason }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(detailHref(saved.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Save Service Arrangement"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        {!existing &&
          homeRequestLatestDecision(request)?.kind !== "acceptance_account" && (
            <ErrorState title="Record And Review The Request Acceptance Account First" />
          )}
        <FormSection title="Arrangement Account">
          <FormSelection
            name="accountKind"
            label="Source Arrangement Account"
            value={values.accountKind}
            options={homeArrangementOptions}
            onValueChange={(value) =>
              changed(
                "accountKind",
                value as HomeArrangementInput["accountKind"],
              )
            }
          />
          <ConfiguredFields
            fields={homeArrangementFields}
            values={values}
            onValueChange={(field, value) => changed(field, value)}
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) => changed(field, value)}
          />
          {existing && (
            <FormField name="reason" label="Change Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    setDirty(true);
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                existing
                  ? detailHref(existing.publicId)
                  : pageRegistry.build("home.agreements")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Service Arrangement</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function HomeArrangementDetail({
  publicId,
  edit = false,
  section = "overview",
}: {
  publicId: string;
  edit?: boolean;
  section?: "overview" | "basis" | "versions";
}) {
  const context = useLocalActionContext(),
    state = homeArrangementStore.useValue(),
    requests = homeRequestStore.useValue(),
    w = useWorkspace();
  patientStore.useValue();
  const row = homeArrangementsFor(state, context).find(
      (row) => row.publicId === publicId,
    ),
    version = row?.versions.at(-1);
  const request = row
    ? homeRequestsFor(requests, context).find(
        (request) => request.publicId === row.requestId,
      )
    : undefined;
  if (!row || !version || !request)
    return (
      <UnavailablePage title="Service Arrangement Not Found In This Workspace" />
    );
  const patient = version.patientId
    ? patientRepository.get(context, version.patientId)
    : undefined;
  if (version.patientId && !patient)
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  if (edit)
    return (
      <HomeArrangementForm
        key={row.publicId}
        request={request}
        existing={row}
      />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={version.title}
        reference={row.publicId}
        actions={
          pageRegistry.isVisible("home.arrangementEdit", w.displayContext) ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.arrangementEdit", {
                  arrangement: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Arrangement
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {pageRegistry.isVisible(
              "home.arrangementEdit",
              w.displayContext,
            ) && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.arrangementEdit", {
                    arrangement: publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Arrangement
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible(
              "home.arrangementServiceNew",
              w.displayContext,
            ) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.arrangementServiceNew", {
                    arrangement: publicId,
                  })}
                >
                  <ActionIcon intent="assign" />
                  Allocate Home Service
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.request", {
                  request: row.requestId,
                })}
              >
                <ActionIcon intent="open" />
                Open Request
              </WorkspaceLink>
            </DropdownMenuItem>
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
        <FormSection title="Arrangement Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Arrangement", value: version.title },
              {
                key: "patient",
                label: "Patient",
                value: patient
                  ? patientDisplayName(patient)
                  : "Local Patient Not Linked",
              },
              {
                key: "state",
                label: "Source Account",
                value: (
                  <StatusBadge tone="neutral">
                    {kindLabel(version.accountKind)}
                  </StatusBadge>
                ),
              },
              { key: "version", label: "Version", value: version.version },
              { key: "request", label: "Request", value: request.title },
            ]}
          />
        </FormSection>
      )}
      {request.events.length !== version.requestEventCount && (
        <ErrorState title="New Request Accounts Recorded Since This Version" />
      )}
      {section === "overview" && (
        <div className="grid gap-5">
          <FormSection title="Recorded Scope">
            <RecordFieldList
              fields={homeArrangementFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value:
                    field.mode === "date" && version[field.key]
                      ? formatCivilDate(version[field.key]!)
                      : (version[field.key] ?? "Not Recorded"),
                }))}
            />
          </FormSection>
          <FormSection title="Source Context">
            <RecordFieldList
              fields={[
                ...sourceEvidenceFieldDefinitions.map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: version[field.key] ?? "Not Recorded",
                })),
                {
                  key: "recorded",
                  label: "Recorded",
                  value:
                    formatInstant(version.recordedAt, w.facility.timezone) +
                    " · " +
                    (profiles.find(
                      (profile) => profile.id === version.recordedBy,
                    )?.name ?? "Recording Account Unavailable"),
                },
              ]}
            />
          </FormSection>
        </div>
      )}
      {section === "basis" && (
        <FormSection title="Request Decision At Capture">
          <RecordFieldList
            fields={[
              {
                key: "request",
                label: "Request At Capture",
                value: version.requestTitle,
              },
              {
                key: "decision",
                label: "Source Decision",
                value:
                  version.requestDecisionSnapshot?.kind === "acceptance_account"
                    ? "Scoped Acceptance Account"
                    : version.requestDecisionSnapshot?.kind ===
                        "decline_account"
                      ? "Decline Account"
                      : version.requestDecisionSnapshot?.kind === "withdrawal"
                        ? "Withdrawal Account"
                        : "Not Recorded",
              },
              {
                key: "scope",
                label: "Decision Scope And Limits",
                value:
                  version.requestDecisionSnapshot?.scopeText ?? "Not Recorded",
              },
              {
                key: "team",
                label: "Named Source Responsibility",
                value:
                  version.requestDecisionSnapshot?.responsibleContext ??
                  "Not Recorded",
              },
              {
                key: "instruction",
                label: "Instruction Receipt Or Review Context",
                value:
                  version.requestDecisionSnapshot?.instructionContext ??
                  "Not Recorded",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "versions" && (
        <div className="grid gap-5">
          {row.versions
            .slice()
            .reverse()
            .map((item) => (
              <FormSection key={item.version} title={`Version ${item.version}`}>
                <RecordFieldList
                  fields={[
                    {
                      key: "account",
                      label: "Source Arrangement Account",
                      value: kindLabel(item.accountKind),
                    },
                    ...homeArrangementFields.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value:
                        field.mode === "date" && item[field.key]
                          ? formatCivilDate(item[field.key]!)
                          : (item[field.key] ?? "Not Recorded"),
                    })),
                    ...sourceEvidenceFieldDefinitions.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value: item[field.key] ?? "Not Recorded",
                    })),
                    {
                      key: "reason",
                      label: "Change Reason",
                      value: item.changeReason ?? "Initial Capture",
                    },
                    {
                      key: "recorded",
                      label: "Recorded",
                      value:
                        formatInstant(item.recordedAt, w.facility.timezone) +
                        " · " +
                        (profiles.find(
                          (profile) => profile.id === item.recordedBy,
                        )?.name ?? "Recording Account Unavailable"),
                    },
                  ]}
                />
              </FormSection>
            ))}
        </div>
      )}
    </PageLayout>
  );
}
