"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { patientStore } from "../patients/local-repository";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  homeHandoverFields,
  homeHandoverActivityFields,
  homeHandoverActivityOptions,
  homeHandoverLabel,
  homeHandoverPending,
  type HomeHandoverInput,
  type HomeHandoverView,
} from "@rikuj/care-contracts/home-handover-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant } from "@rikuj/values/instant";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  DataTable,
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
import { homeServiceStore, homeServicesFor } from "./service-repository";
import {
  homeHandoverStore,
  homeHandoversFor,
  homeHandoverRepository,
  homeHandoverReceivers,
} from "./handover-repository";
const href = (id: string) =>
  pageRegistry.build("home.handover", { handover: id });
const helper = createColumnHelper<DataTableFeatures, HomeHandoverView>();
export function HomeHandoverList() {
  const context = useLocalActionContext(),
    state = homeHandoverStore.useValue();
  const [queueScope, setQueueScope] = useState("pending");
  patientStore.useValue();
  homeServiceStore.useValue();
  const allRows = homeHandoversFor(state, context);
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Pending Handover",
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
        row.patientName ?? row.patientContext ?? "Patient Context Not Recorded",
      { id: "patient", header: "Patient Context" },
    ),
    helper.accessor("senderName", { header: "Sender" }),
    helper.accessor("receiverName", {
      header: "Requested Receiver",
      enableGrouping: true,
    }),
    helper.accessor(homeHandoverLabel, {
      id: "response",
      header: "Receiver Account",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "home.pending",
    ["title", "patient", "senderName", "receiverName", "response"],
    ["receiverName", "response"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("home.pending").title} />

      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Handovers" value={allRows.length} />
        <MetricCard
          label="Pending Accounts"
          value={allRows.filter(homeHandoverPending).length}
        />
        <MetricCard
          label="Completion Accounts"
          value={allRows.filter((row) => !homeHandoverPending(row)).length}
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setQueueScope("pending");
        }}
        activeFilterCount={Number(queueScope !== "pending")}
        filters={
          <div className="max-w-xs">
            <FormSelection
              name="queueScope"
              label="Work Scope"
              value={queueScope}
              options={[
                { value: "pending", label: "Pending Work" },
                { value: "all", label: "All Handovers" },
              ]}
              onValueChange={setQueueScope}
            />
          </div>
        }
        columns={columns}
        data={allRows.filter(
          (row) => queueScope === "all" || homeHandoverPending(row),
        )}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Pending Handover",
          patient: "Patient Context",
          senderName: "Sender",
          receiverName: "Requested Receiver",
          response: "Receiver Account",
        }}
      />
    </PageLayout>
  );
}
export function HomeHandoverNew({ serviceId }: { serviceId: string }) {
  const context = useLocalActionContext(),
    state = homeServiceStore.useValue(),
    router = useRouter();
  const row = homeServicesFor(state, context).find(
      (row) => row.publicId === serviceId,
    ),
    version = row?.versions.at(-1);
  if (!row || !version)
    return <UnavailablePage title="Home Service Not Found In This Workspace" />;
  return (
    <HandoverForm
      key={row.publicId}
      initial={{
        serviceId: row.publicId,
        serviceVersion: version.version,
        serviceEventCount: row.events.length,
        receiverActorId: "",
        title: "",
        scopeText: "",
        remainingContext: "",
        sourceName: "",
        sourceTimingText: "",
        evidence: "",
      }}
      serviceTitle={version.title}
      onSaved={(id) => router.replace(href(id))}
    />
  );
}
function HandoverForm({
  initial,
  serviceTitle,
  onSaved,
}: {
  initial: HomeHandoverInput;
  serviceTitle: string;
  onSaved: (id: string) => void;
}) {
  const context = useLocalActionContext(),
    [values, setValues] = useState(initial),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof HomeHandoverInput>(
    field: K,
    value: HomeHandoverInput[K],
  ) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("home.handoverNew").title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="home.handoverNew"
            parameters={{ service: initial.serviceId }}
          />
        }
      />
      <WorkspaceLink
        className="text-primary hover:underline"
        href={pageRegistry.build("home.service", {
          service: initial.serviceId,
        })}
      >
        {serviceTitle} · Allocation Version {initial.serviceVersion}
      </WorkspaceLink>
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const saved = homeHandoverRepository.record(values, context, key);
            clear();
            setDirty(false);
            onSaved(saved.publicId);
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Handover"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Next Responsibility">
          <FormSelection
            name="receiverActorId"
            label="Requested Receiver"
            value={values.receiverActorId}
            options={homeHandoverReceivers(context)
              .filter((profile) => profile.id !== context.actorId)
              .map((profile) => ({ value: profile.id, label: profile.name }))}
            onValueChange={(value) => changed("receiverActorId", value)}
          />
          <ConfiguredFields
            fields={homeHandoverFields}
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
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("home.service", {
                service: initial.serviceId,
              })}
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Handover Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function HomeHandoverDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = homeHandoverStore.useValue(),
    services = homeServiceStore.useValue(),
    w = useWorkspace();
  const row = homeHandoversFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row)
    return <UnavailablePage title="Handover Not Found In This Workspace" />;
  const service = homeServicesFor(services, context).find(
      (item) => item.publicId === row.serviceId,
    ),
    isParticipant = [row.recordedBy, row.receiverActorId].includes(
      context.actorId,
    );
  const options = homeHandoverActivityOptions.filter(
    (option) =>
      option.value === "clarification" ||
      (context.actorId === row.recordedBy
        ? option.value === "withdrawal"
        : context.actorId === row.receiverActorId &&
          option.value !== "withdrawal"),
  );
  if (section === "activity" && !isParticipant)
    return (
      <UnavailablePage title="Response Capture Is Not Available For This User" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={row.title}
        reference={row.publicId}
        actions={
          isParticipant && section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("home.handoverActivity", {
                  handover: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Response
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {isParticipant && section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.handoverActivity", {
                    handover: publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Response
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {service && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("home.service", {
                    service: row.serviceId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Service
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <FormSection title="Handover Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Handover", value: row.title },
              {
                key: "state",
                label: "Response",
                value: (
                  <StatusBadge tone="neutral">
                    {homeHandoverLabel(row)}
                  </StatusBadge>
                ),
              },
              { key: "sender", label: "Sender", value: row.senderName },
              {
                key: "receiver",
                label: "Requested Receiver",
                value: row.receiverName,
              },
              {
                key: "patient",
                label: "Patient At Capture",
                value: row.patientName ?? row.patientContext ?? "Not Recorded",
              },
            ]}
          />
        </FormSection>
      )}
      {service && service.versions.at(-1)?.version !== row.serviceVersion && (
        <ErrorState title="A Newer Service Allocation Is Recorded" />
      )}
      {row.events.some((event) => event.kind === "withdrawal") && (
        <ErrorState title="Sender Withdrawal Account Recorded — Review Accepted Responsibility" />
      )}
      {section === "overview" && (
        <FormSection title="Original Handover">
          <RecordFieldList
            fields={[
              ...homeHandoverFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
              {
                key: "service",
                label: "Service At Capture",
                value:
                  row.serviceTitle +
                  " · Allocation Version " +
                  row.serviceVersion,
              },
              {
                key: "scope",
                label: "Allocated Scope At Capture",
                value: row.serviceScopeSnapshot,
              },
              {
                key: "instruction",
                label: "Instruction Context At Capture",
                value: row.instructionSnapshot,
              },
              ...sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: row[field.key],
              })),
              {
                key: "recorded",
                label: "Recorded",
                value: formatInstant(row.recordedAt, w.facility.timezone),
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Receiver Response Recorded
            </p>
          ) : (
            row.events
              .slice()
              .reverse()
              .map((event) => (
                <FormSection
                  key={event.publicId}
                  title={
                    homeHandoverActivityOptions.find(
                      (option) => option.value === event.kind,
                    )!.label
                  }
                >
                  <RecordFieldList
                    fields={[
                      ...homeHandoverActivityFields.map((field) => ({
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
      {section === "activity" && isParticipant && (
        <FormSection title="Your Handover Response">
          <SourceActivityForm
            initialValue={{
              kind: options[0]!.value,
              scopeText: "",
              remainingContext: "",
              sourceName: "",
              sourceTimingText: "",
              evidence: "",
              documentIds: [],
            }}
            eventCount={row.events.length}
            fieldDefinitions={homeHandoverActivityFields}
            options={options}
            extraFields={sourceEvidenceFieldDefinitions}
            documents={[]}
            onSave={(input, count, key) =>
              homeHandoverRepository.activity(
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
