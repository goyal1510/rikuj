"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { homeAllocationReview } from "./allocation-review";
import { homeRequestStore } from "./request-repository";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  homeServiceFields,
  homeServiceActivityFields,
  homeServiceActivityOptions,
  homeServiceAssignmentAccount,
  type HomeServiceInput,
  type HomeServiceView,
} from "@rikuj/care-contracts/home-service-view";
import type { HomeArrangementView } from "@rikuj/care-contracts/home-arrangement-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions, FormField } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { patientStore, patientRepository } from "../patients/local-repository";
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
import { homeEquipmentStore, homeEquipmentFor } from "./equipment-repository";
import { homeHandoverStore, homeHandoversFor } from "./handover-repository";
import { SourceActivityForm } from "../local/source-activity-form";
import {
  homeArrangementStore,
  homeArrangementsFor,
} from "./arrangement-repository";
import {
  homeServiceStore,
  homeServicesFor,
  homeServiceRepository,
  homeFieldProfiles,
} from "./service-repository";
const href = (id: string) =>
  pageRegistry.build("home.service", { service: id });
const activityLabel = (kind: string) =>
  homeServiceActivityOptions.find((option) => option.value === kind)?.label ??
  "Recorded Account";
const helper = createColumnHelper<DataTableFeatures, HomeServiceView>();
function assignmentLabel(row: HomeServiceView) {
  const account = homeServiceAssignmentAccount(row);
  return account ? activityLabel(account.kind) : "Acceptance Not Recorded";
}
export function HomeServiceList({ own = false }: { own?: boolean }) {
  const context = useLocalActionContext(),
    state = homeServiceStore.useValue();
  const key = own ? "home.field" : "home.schedule";
  patientStore.useValue();
  const [assignmentFilter, setAssignmentFilter] = useState("all");
  const allRows = homeServicesFor(state, context).filter(
    (row) => !own || row.versions.at(-1)?.assignedActorId === context.actorId,
  );
  const assignmentOptions = [...new Set(allRows.map(assignmentLabel))].sort();
  const rows = allRows.filter(
    (row) =>
      assignmentFilter === "all" ||
      `assignment:${assignmentLabel(row)}` === assignmentFilter,
  );
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.title, {
      id: "title",
      header: "Planned Service",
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
        row.versions.at(-1)!.patientName ??
        row.versions.at(-1)!.patientContext ??
        "Patient Context Not Recorded",
      {
        id: "patient",
        header: "Patient",
        cell: ({ getValue }) => <DataTableText value={getValue()} />,
      },
    ),
    helper.accessor((row) => row.versions.at(-1)!.assignedName, {
      id: "assigned",
      header: "Assigned To",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.timingContext, {
      id: "timing",
      header: "Planned Coverage",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(assignmentLabel, {
      id: "acceptance",
      header: "Assignment Account",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    key,
    ["title", "patient", "assigned", "timing", "acceptance"],
    ["assigned", "acceptance"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get(key).title}
        actions={
          !own ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("home.serviceNew")}>
                <ActionIcon intent="assign" />
                Allocate Home Service
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Planned Services" value={allRows.length} />
        <MetricCard
          label="Acceptance Not Recorded"
          value={
            allRows.filter((row) => !homeServiceAssignmentAccount(row)).length
          }
        />
        <MetricCard
          label="Acceptance Accounts"
          value={
            allRows.filter(
              (row) =>
                homeServiceAssignmentAccount(row)?.kind ===
                "assignment_accepted",
            ).length
          }
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setAssignmentFilter("all");
        }}
        activeFilterCount={Number(assignmentFilter !== "all")}
        filters={
          <div className="w-full sm:w-auto sm:min-w-48">
            <SelectionChip
              label="Assignment Account"
              value={assignmentFilter}
              options={[
                { value: "all", label: "All Assignment Accounts" },
                ...assignmentOptions.map((label) => ({
                  value: `assignment:${label}`,
                  label,
                })),
              ]}
              onValueChange={setAssignmentFilter}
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
          title: "Planned Service",
          patient: "Patient",
          assigned: "Assigned To",
          timing: "Planned Coverage",
          acceptance: "Assignment Account",
        }}
      />
    </PageLayout>
  );
}
export function HomeServiceNew({ arrangementId }: { arrangementId?: string }) {
  const context = useLocalActionContext(),
    state = homeArrangementStore.useValue(),
    [selected, setSelected] = useState(arrangementId ?? "");
  const arrangement = homeArrangementsFor(state, context).find(
    (row) => row.publicId === selected,
  );
  if (arrangementId && !arrangement)
    return <UnavailablePage title="Arrangement Not Found In This Workspace" />;
  if (arrangement)
    return (
      <HomeServiceForm key={arrangement.publicId} arrangement={arrangement} />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("home.serviceNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="home.serviceNew" />}
      />
      <FormSelection
        name="arrangement"
        label="Service Arrangement"
        value={selected}
        options={homeArrangementsFor(state, context).map((row) => ({
          value: row.publicId,
          label: row.versions.at(-1)!.title,
        }))}
        onValueChange={setSelected}
      />
    </PageLayout>
  );
}
function HomeServiceForm({
  arrangement,
  existing,
}: {
  arrangement: HomeArrangementView;
  existing?: HomeServiceView;
}) {
  const context = useLocalActionContext(),
    router = useRouter(),
    basis = arrangement.versions.at(-1)!,
    latest = existing?.versions.at(-1),
    [expected] = useState(latest?.version ?? 0);
  const [values, setValues] = useState<HomeServiceInput>(() => ({
    arrangementId: arrangement.publicId,
    arrangementVersion: basis.version,
    title: latest?.title ?? "",
    assignedActorId: latest?.assignedActorId ?? "",
    scopeText: latest?.scopeText ?? basis.serviceScope,
    locationContext: latest?.locationContext ?? basis.locationContext,
    timingContext: latest?.timingContext ?? basis.timingContext,
    plannedFromDate: latest?.plannedFromDate,
    plannedThroughDate: latest?.plannedThroughDate,
    plannedFromTime: latest?.plannedFromTime,
    plannedThroughTime: latest?.plannedThroughTime,
    instructionContext: latest?.instructionContext ?? basis.instructionContext,
    assignmentContext: latest?.assignmentContext ?? basis.staffingContext,
    sourceName: latest?.sourceName ?? "",
    sourceTimingText: latest?.sourceTimingText ?? "",
    evidence: latest?.evidence ?? "",
  }));
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof HomeServiceInput>(
    name: K,
    value: HomeServiceInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(existing ? "home.serviceEdit" : "home.serviceNew")
            .title
        }
      />
      <WorkspaceLink
        className="text-primary hover:underline"
        href={pageRegistry.build("home.arrangement", {
          arrangement: arrangement.publicId,
        })}
      >
        {basis.title} · Version {basis.version}
      </WorkspaceLink>
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = homeServiceRepository.save(
              values,
              context,
              key,
              existing
                ? { id: existing.publicId, expectedVersion: expected, reason }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Allocate Home Service"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Work Allocation">
          <FormSelection
            name="assignedActorId"
            label="Assigned Person"
            value={values.assignedActorId}
            options={[
              ...homeFieldProfiles(context).map((profile) => ({
                value: profile.id,
                label: profile.name,
              })),
              ...(values.assignedActorId &&
              !homeFieldProfiles(context).some(
                (profile) => profile.id === values.assignedActorId,
              )
                ? [
                    {
                      value: values.assignedActorId,
                      label: `${latest?.assignedName ?? "Recorded Person"} · Review Needed`,
                      disabled: true,
                    },
                  ]
                : []),
            ]}
            onValueChange={(value) => changed("assignedActorId", value)}
          />
          <ConfiguredFields
            fields={homeServiceFields}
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
                  ? href(existing.publicId)
                  : pageRegistry.build("home.schedule")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Work Allocation</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function HomeServiceDetail({
  publicId,
  edit = false,
  section = "overview",
}: {
  publicId: string;
  edit?: boolean;
  section?: "overview" | "history" | "activity" | "versions";
}) {
  const context = useLocalActionContext(),
    state = homeServiceStore.useValue(),
    handovers = homeHandoverStore.useValue(),
    equipmentSupplies = homeEquipmentStore.useValue(),
    arrangements = homeArrangementStore.useValue(),
    w = useWorkspace();
  patientStore.useValue();
  const row = homeServicesFor(state, context).find(
      (row) => row.publicId === publicId,
    ),
    version = row?.versions.at(-1);
  homeRequestStore.useValue();
  if (!row || !version)
    return <UnavailablePage title="Home Service Not Found In This Workspace" />;
  const allocationReview = homeAllocationReview(row, context);
  const patient = version.patientId
    ? patientRepository.get(context, version.patientId)
    : undefined;
  if (version.patientId && !patient)
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  const coordinator = (w.profile.capabilities as readonly string[]).includes(
      "operations",
    ),
    arrangement = homeArrangementsFor(arrangements, context).find(
      (item) => item.publicId === row.arrangementId,
    );
  if (edit) {
    if (!coordinator || !arrangement)
      return <UnavailablePage title="Allocation Editing Is Unavailable" />;
    return (
      <HomeServiceForm
        key={row.publicId}
        arrangement={arrangement}
        existing={row}
      />
    );
  }
  const options = homeServiceActivityOptions.filter((option) =>
    coordinator
      ? ["coordination", "cancellation"].includes(option.value)
      : !["coordination", "cancellation"].includes(option.value),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={version.title}
        reference={row.publicId}
        actions={
          section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.serviceActivity", {
                  service: publicId,
                })}
              >
                <ActionIcon intent="record" />

                {coordinator ? "Record Coordination" : "Record Contribution"}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.serviceActivity", {
                    service: publicId,
                  })}
                >
                  <ActionIcon intent="record" />

                  {coordinator ? "Record Coordination" : "Record Contribution"}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {coordinator && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.serviceEdit", {
                    service: publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Allocation
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible("home.handoverNew", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.handoverNew", {
                    service: publicId,
                  })}
                >
                  <ActionIcon intent="request" />
                  Request Next Handover
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {coordinator &&
              pageRegistry.isVisible(
                "home.serviceEquipmentNew",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("home.serviceEquipmentNew", {
                      service: publicId,
                    })}
                  >
                    <ActionIcon intent="request" />
                    Request Equipment Supply
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {coordinator && arrangement && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.arrangement", {
                    arrangement: row.arrangementId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Arrangement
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
      {section === "overview" && allocationReview.length > 0 && (
        <FormSection title="Allocation Review">
          <StatusBadge tone="warning">Review Needed</StatusBadge>
          <ul className="grid gap-2 text-sm">
            {allocationReview.map((reason) => (
              <li key={reason}>{reason}</li>
            ))}
          </ul>
          {coordinator && arrangement && (
            <Button variant="outline" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.arrangement", {
                  arrangement: arrangement.publicId,
                })}
              >
                Review Arrangement
              </WorkspaceLink>
            </Button>
          )}
        </FormSection>
      )}
      {section === "overview" && (
        <FormSection title="Service Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Allocated Work", value: version.title },
              {
                key: "patient",
                label: "Patient",
                value: patient
                  ? patientDisplayName(patient)
                  : (version.patientContext ?? "Local Patient Not Linked"),
              },
              {
                key: "assignee",
                label: "Assigned Person",
                value: version.assignedName,
              },
              {
                key: "state",
                label: "Assignment Account",
                value: (
                  <StatusBadge tone="neutral">
                    {assignmentLabel(row)}
                  </StatusBadge>
                ),
              },
              {
                key: "version",
                label: "Allocation Version",
                value: version.version,
              },
            ]}
          />
        </FormSection>
      )}
      {arrangement &&
        arrangement.versions.at(-1)?.version !== version.arrangementVersion && (
          <ErrorState title="A Newer Arrangement Version Is Recorded" />
        )}
      {section === "overview" &&
        homeHandoversFor(handovers, context).some(
          (item) => item.serviceId === publicId,
        ) && (
          <FormSection title="Linked Handovers">
            <ul className="grid gap-2">
              {homeHandoversFor(handovers, context)
                .filter((item) => item.serviceId === publicId)
                .map((item) => (
                  <li key={item.publicId}>
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("home.handover", {
                        handover: item.publicId,
                      })}
                    >
                      {item.title}
                    </WorkspaceLink>
                  </li>
                ))}
            </ul>
          </FormSection>
        )}
      {section === "overview" &&
        homeEquipmentFor(equipmentSupplies, context).some(
          (item) => item.serviceId === publicId,
        ) && (
          <FormSection title="Linked Equipment Supply">
            <ul className="grid gap-2">
              {homeEquipmentFor(equipmentSupplies, context)
                .filter((item) => item.serviceId === publicId)
                .map((item) => (
                  <li key={item.publicId}>
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("home.equipmentDetail", {
                        supply: item.publicId,
                      })}
                    >
                      {item.title}
                    </WorkspaceLink>
                  </li>
                ))}
            </ul>
          </FormSection>
        )}
      {section === "overview" && (
        <FormSection title="Allocation And Instruction Basis">
          <RecordFieldList
            fields={[
              ...homeServiceFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value:
                    field.mode === "date" && version[field.key]
                      ? formatCivilDate(version[field.key]!)
                      : (version[field.key] ?? "Not Recorded"),
                })),
              {
                key: "zone",
                label: "Planned Timezone",
                value: version.timeZone,
              },
              {
                key: "basis",
                label: "Arrangement At Allocation",
                value:
                  version.arrangementTitle +
                  " · Version " +
                  version.arrangementVersion,
              },
              ...sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: version[field.key],
              })),
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Service Activity Recorded
            </p>
          ) : (
            row.events
              .slice()
              .reverse()
              .map((event) => (
                <FormSection
                  key={event.publicId}
                  title={activityLabel(event.kind)}
                >
                  <RecordFieldList
                    fields={[
                      {
                        key: "version",
                        label: "Allocation Version",
                        value: event.serviceVersion,
                      },
                      ...homeServiceActivityFields.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      ...sourceEvidenceFieldDefinitions.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      {
                        key: "recorded",
                        label: "Recorded",
                        value:
                          formatInstant(event.recordedAt, w.facility.timezone) +
                          " · " +
                          (profiles.find(
                            (profile) => profile.id === event.recordedBy,
                          )?.name ?? "Recording Account Unavailable"),
                      },
                    ]}
                  />
                </FormSection>
              ))
          )}
        </div>
      )}
      {section === "activity" && (
        <FormSection
          title={
            coordinator ? "Coordination Account" : "Your Service Contribution"
          }
        >
          <HomeServiceActivityCapture row={row} options={options} />
        </FormSection>
      )}
      {section === "versions" && (
        <div className="grid gap-5">
          {row.versions
            .slice()
            .reverse()
            .map((item) => (
              <FormSection
                key={item.version}
                title={`Allocation Version ${item.version}`}
              >
                <RecordFieldList
                  fields={[
                    {
                      key: "assigned",
                      label: "Assigned Person",
                      value: item.assignedName,
                    },
                    ...homeServiceFields.map((field) => ({
                      key: field.key,
                      label: field.label,
                      value:
                        field.mode === "date" && item[field.key]
                          ? formatCivilDate(item[field.key]!)
                          : (item[field.key] ?? "Not Recorded"),
                    })),
                    {
                      key: "arrangement",
                      label: "Arrangement Basis",
                      value:
                        item.arrangementTitle +
                        " · Version " +
                        item.arrangementVersion,
                    },
                    {
                      key: "reason",
                      label: "Change Reason",
                      value: item.changeReason ?? "Initial Allocation",
                    },
                    {
                      key: "recorded",
                      label: "Recorded",
                      value:
                        formatInstant(item.recordedAt, item.timeZone) +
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

function HomeServiceActivityCapture({
  row,
  options,
}: {
  row: HomeServiceView;
  options: readonly (typeof homeServiceActivityOptions)[number][];
}) {
  const context = useLocalActionContext(),
    [expectedVersion] = useState(row.versions.at(-1)!.version);
  return (
    <SourceActivityForm
      initialValue={{
        kind:
          options.find((option) => option.value === "coordination")?.value ??
          options[0]!.value,
        scopeText: "",
        remainingContext: "",
        sourceName: "",
        sourceTimingText: "",
        evidence: "",
        documentIds: [],
      }}
      eventCount={row.events.length}
      fieldDefinitions={homeServiceActivityFields}
      options={options}
      extraFields={sourceEvidenceFieldDefinitions}
      documents={[]}
      onSave={(input, count, key) =>
        homeServiceRepository.activity(
          row.publicId,
          input,
          expectedVersion,
          count,
          context,
          key,
        ).events.length
      }
    />
  );
}
