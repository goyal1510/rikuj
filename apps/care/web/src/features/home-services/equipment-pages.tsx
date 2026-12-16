"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { SelectionChip } from "@rikuj/ui/chips";
import { MetricCard } from "@rikuj/ui/dashboard";
import { patientStore } from "../patients/local-repository";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  homeEquipmentFields,
  homeEquipmentActivityFields,
  homeEquipmentActivityOptions,
  homeEquipmentGaps,
  type HomeEquipmentInput,
  type HomeEquipmentActivityInput,
  type HomeEquipmentView,
} from "@rikuj/care-contracts/home-equipment-view";
import { equipmentAvailability } from "@rikuj/care-contracts/equipment-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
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
import { SourceActivityForm } from "../local/source-activity-form";
import { equipmentStore, equipmentFor } from "../support/equipment-repository";
import { homeServiceStore, homeServicesFor } from "./service-repository";
import {
  homeEquipmentStore,
  homeEquipmentFor,
  homeEquipmentRepository,
} from "./equipment-repository";
const href = (id: string) =>
  pageRegistry.build("home.equipmentDetail", { supply: id });
const label = (kind: string) =>
  homeEquipmentActivityOptions.find((option) => option.value === kind)?.label ??
  "Source Account";
const helper = createColumnHelper<DataTableFeatures, HomeEquipmentView>();
export function HomeEquipmentList() {
  const context = useLocalActionContext(),
    state = homeEquipmentStore.useValue(),
    w = useWorkspace();
  homeServiceStore.useValue();
  patientStore.useValue();
  const [accountFilter, setAccountFilter] = useState("all");
  const allRows = homeEquipmentFor(state, context);
  const currentAccount = (row: HomeEquipmentView) =>
    row.events.at(-1)
      ? label(row.events.at(-1)!.kind)
      : "No Custody Account Recorded";
  const accounts = [...new Set(allRows.map(currentAccount))].sort();
  const rows = allRows.filter(
    (row) =>
      accountFilter === "all" ||
      `account:${currentAccount(row)}` === accountFilter,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Equipment Supply",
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
      id: "recipient",
      header: "Recipient",
    }),
    helper.accessor((row) => row.unitSnapshot?.name ?? row.equipmentContext, {
      id: "equipment",
      header: "Equipment Context",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(
      (row) =>
        row.events.at(-1)
          ? label(row.events.at(-1)!.kind)
          : "No Custody Account Recorded",
      { id: "latest", header: "Latest Source Account", enableGrouping: true },
    ),
    helper.accessor((row) => homeEquipmentGaps(row).length, {
      id: "gaps",
      header: "Missing Linked Accounts",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "home.equipment",
    ["title", "recipient", "equipment", "latest", "gaps"],
    ["latest"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("home.equipment").title}
        actions={
          (w.profile.capabilities as readonly string[]).includes(
            "operations",
          ) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("home.equipmentNew")}>
                <ActionIcon intent="request" />
                New Equipment Supply Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Supply Requests" value={allRows.length} />
        <MetricCard
          label="Physical Units Linked"
          value={allRows.filter((row) => Boolean(row.unitSnapshot)).length}
        />
        <MetricCard
          label="With Missing Accounts"
          value={
            allRows.filter((row) => homeEquipmentGaps(row).length > 0).length
          }
        />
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
                ...accounts.map((label) => ({
                  value: `account:${label}`,
                  label,
                })),
              ]}
              onValueChange={setAccountFilter}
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
          title: "Equipment Supply",
          recipient: "Recipient",
          equipment: "Equipment Context",
          latest: "Latest Source Account",
          gaps: "Missing Linked Accounts",
        }}
      />
    </PageLayout>
  );
}
export function HomeEquipmentNew({ serviceId }: { serviceId?: string }) {
  const context = useLocalActionContext(),
    state = homeServiceStore.useValue(),
    units = equipmentStore.useValue(),
    router = useRouter();
  const service = serviceId
      ? homeServicesFor(state, context).find(
          (row) => row.publicId === serviceId,
        )
      : undefined,
    basis = service?.versions.at(-1);
  const [values, setValues] = useState<HomeEquipmentInput>(() => ({
    title: "",
    recipientContext: basis?.patientName ?? basis?.patientContext ?? "",
    equipmentContext: "",
    locationContext: basis?.locationContext ?? "",
    scopeText: "",
    commercialContext: "",
    serviceId,
    serviceVersion: basis?.version,
    serviceEventCount: service?.events.length,
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  }));
  const [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const change = (next: HomeEquipmentInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const selectedUnit = equipmentFor(units, context).find(
    (row) => row.publicId === values.equipmentId,
  );
  if (serviceId && !service)
    return <UnavailablePage title="Home Service Not Found In This Workspace" />;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("home.equipmentNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="home.equipmentNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = homeEquipmentRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Equipment Request"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Supply And Recipient Context">
          <FormSelection
            name="serviceId"
            label="Home-Service Association"
            disabled={Boolean(serviceId)}
            value={values.serviceId ?? "none"}
            options={[
              { value: "none", label: "Home Service Not Linked" },
              ...homeServicesFor(state, context).map((row) => ({
                value: row.publicId,
                label: row.versions.at(-1)!.title,
              })),
            ]}
            onValueChange={(id) => {
              const selected = homeServicesFor(state, context).find(
                (row) => row.publicId === id,
              );
              change({
                ...values,
                serviceId: selected?.publicId,
                serviceVersion: selected?.versions.at(-1)?.version,
                serviceEventCount: selected?.events.length,
              });
            }}
          />
          <FormSelection
            name="equipmentId"
            label="Known Equipment Unit"
            value={values.equipmentId ?? "none"}
            options={[
              { value: "none", label: "Unit Not Linked Or Not Established" },
              ...equipmentFor(units, context).map((row) => ({
                value: row.publicId,
                label:
                  row.name +
                  (row.assetReference ? " · " + row.assetReference : ""),
              })),
            ]}
            onValueChange={(id) => {
              const unit = equipmentFor(units, context).find(
                (row) => row.publicId === id,
              );
              change({
                ...values,
                equipmentId: unit?.publicId,
                equipmentEventCount: unit?.events.length,
              });
            }}
          />
          {selectedUnit && (
            <RecordFieldList
              fields={[
                {
                  key: "availability",
                  label: "Unit Availability Account",
                  value: equipmentAvailability(selectedUnit),
                },
              ]}
            />
          )}
          <ConfiguredFields
            fields={homeEquipmentFields}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("home.equipment")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Equipment Supply Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function HomeEquipmentDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = homeEquipmentStore.useValue(),
    services = homeServiceStore.useValue(),
    units = equipmentStore.useValue(),
    w = useWorkspace();
  const row = homeEquipmentFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row)
    return (
      <UnavailablePage title="Home Equipment Record Not Found In This Workspace" />
    );
  const unit = row.equipmentId
      ? equipmentFor(units, context).find(
          (item) => item.publicId === row.equipmentId,
        )
      : undefined,
    service = row.serviceId
      ? homeServicesFor(services, context).find(
          (item) => item.publicId === row.serviceId,
        )
      : undefined;
  const recorded = (time: string, actor: string) =>
    formatInstant(time, w.facility.timezone) +
    " · " +
    (profiles.find((profile) => profile.id === actor)?.name ??
      "Recording Account Unavailable");
  return (
    <PageLayout width="standard">
      <PageHeader
        title={row.title}
        reference={row.publicId}
        actions={
          section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.equipmentActivity", {
                  supply: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Custody Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.equipmentActivity", {
                    supply: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Custody Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {service && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.service", {
                    service: service.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Service
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {unit &&
              (w.profile.capabilities as readonly string[]).includes(
                "operations",
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("support.equipmentUnit", {
                      unit: unit.publicId,
                    })}
                  >
                    <ActionIcon intent="history" />
                    Equipment History
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      {section === "overview" && (
        <FormSection title="Equipment Supply Information">
          <RecordFieldList
            fields={[
              {
                key: "title",
                label: "Equipment Supply Request",
                value: row.title,
              },
              {
                key: "service",
                label: "Service At Capture",
                value: row.serviceTitle ?? "Service Not Linked",
              },
              ...(row.patientName
                ? [
                    {
                      key: "patient",
                      label: "Patient At Capture",
                      value: row.patientName,
                    },
                  ]
                : []),
            ]}
          />
        </FormSection>
      )}
      {unit && unit.events.length !== row.equipmentEventCount && (
        <ErrorState title="New Equipment Accounts Recorded Since Capture" />
      )}
      {service && service.versions.at(-1)?.version !== row.serviceVersion && (
        <ErrorState title="A Newer Service Allocation Is Recorded" />
      )}
      {homeEquipmentGaps(row).map((gap) => (
        <ErrorState key={gap.activityId} title={gap.message} />
      ))}
      {section === "overview" && (
        <div className="grid gap-5">
          <FormSection title="Original Request">
            <RecordFieldList
              fields={[
                ...homeEquipmentFields
                  .filter((field) => field.key !== "title")
                  .map((field) => ({
                    key: field.key,
                    label: field.label,
                    value: row[field.key],
                  })),
                ...sourceEvidenceFieldDefinitions.map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recorded(row.recordedAt, row.recordedBy),
                },
              ]}
            />
          </FormSection>
          {row.unitSnapshot && (
            <FormSection title="Equipment At Capture">
              <RecordFieldList
                fields={[
                  { key: "unit", label: "Unit", value: row.unitSnapshot.name },
                  {
                    key: "identity",
                    label: "Identity And Uncertainty",
                    value: row.unitSnapshot.identityContext,
                  },
                  {
                    key: "reference",
                    label: "Source Asset Reference And Issuer",
                    value: row.unitSnapshot.assetReference
                      ? row.unitSnapshot.assetReference +
                        " · " +
                        row.unitSnapshot.assetIssuer
                      : "Not Recorded",
                  },
                  {
                    key: "availability",
                    label: "Availability Account At Capture",
                    value: row.unitSnapshot.availability,
                  },
                ]}
              />
            </FormSection>
          )}
        </div>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Custody Account Recorded
            </p>
          ) : (
            row.events
              .slice()
              .reverse()
              .map((event) => (
                <FormSection key={event.publicId} title={label(event.kind)}>
                  <RecordFieldList
                    fields={[
                      ...homeEquipmentActivityFields.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      {
                        key: "related",
                        label: "Related Earlier Account",
                        value: (() => {
                          const related = row.events.find(
                            (item) => item.publicId === event.relatedActivityId,
                          );
                          return related
                            ? formatRecordedLabel(
                                label(related.kind),
                                related.recordedAt,
                                w.facility.timezone,
                              )
                            : "Not Linked";
                        })(),
                      },
                      ...sourceEvidenceFieldDefinitions.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      {
                        key: "recorded",
                        label: "Recorded",
                        value: recorded(event.recordedAt, event.recordedBy),
                      },
                    ]}
                  />
                </FormSection>
              ))
          )}
        </div>
      )}
      {section === "activity" && (
        <FormSection title="Source Movement Or Action">
          <SourceActivityForm<HomeEquipmentActivityInput>
            initialValue={{
              kind: "dispatch" as const,
              scopeText: "",
              unitContext: "",
              custodyContext: "",
              sourceName: "",
              sourceTimingText: "",
              evidence: "",
              documentIds: [],
            }}
            eventCount={row.events.length}
            fieldDefinitions={homeEquipmentActivityFields}
            options={homeEquipmentActivityOptions}
            extraFields={sourceEvidenceFieldDefinitions}
            documents={[]}
            selections={[
              {
                key: "relatedActivityId",
                label: "Related Earlier Account",
                options: [
                  { value: "", label: "Earlier Account Not Linked" },
                  ...row.events.map((event) => ({
                    value: event.publicId,
                    label: formatRecordedLabel(
                      label(event.kind),
                      event.recordedAt,
                      w.facility.timezone,
                    ),
                  })),
                ],
              },
            ]}
            onSave={(input, count, key) =>
              homeEquipmentRepository.activity(
                row.publicId,
                input,
                count,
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
