"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  connectionFields,
  deliveryCaseFields,
  deliveryAccountFields,
  deliveryAccountOptions,
  deliveryOutcomeOptions,
  deliverySourceOutcome,
  deliveryReview,
  type ConnectionInput,
  type ConnectionView,
  type ConnectionVersion,
  type DeliveryCaseInput,
  type DeliveryAccountInput,
  type DeliveryCaseView,
} from "@rikuj/care-contracts/connection-view";
import {
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { SourceAccountHistory } from "../local/source-account-history";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import {
  connectionStore,
  deliveryCaseStore,
  connectionsFor,
  deliveryCasesFor,
  connectionRepository,
  deliveryCaseRepository,
} from "./connection-repository";
const connectionPath = (id: string) =>
  pageRegistry.build("admin.connectionDetail", { connection: id });
const exceptionPath = (id: string) =>
  pageRegistry.build("admin.deliveryException", { exception: id });
const accountLabel = (kind: DeliveryAccountInput["kind"]) =>
  deliveryAccountOptions.find((o) => o.value === kind)!.label;
const outcomeLabel = (kind: DeliveryAccountInput["outcome"]) =>
  deliveryOutcomeOptions.find((o) => o.value === kind)!.label;
const connectionColumns = createColumnHelper<
  DataTableFeatures,
  ConnectionView
>();
const exceptionColumns = createColumnHelper<
  DataTableFeatures,
  DeliveryCaseView
>();
export function ConnectionList() {
  const context = useLocalActionContext(),
    state = connectionStore.useValue();
  const columns = connectionColumns.columns([
    connectionColumns.accessor((r) => r.versions.at(-1)!.name, {
      id: "name",
      header: "Connection",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={connectionPath(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    connectionColumns.accessor((r) => r.versions.at(-1)!.providerContext, {
      id: "provider",
      header: "Provider And Purpose",
    }),
    connectionColumns.accessor((r) => r.versions.at(-1)!.accountContext, {
      id: "account",
      header: "Owning Account Context",
    }),
    connectionColumns.accessor((r) => r.versions.at(-1)!.version, {
      id: "version",
      header: "Metadata Version",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "admin.integrations",
    ["name", "provider", "account", "version"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("admin.integrations").title}
        actions={
          <>
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("admin.deliveryExceptions")}
              >
                <ActionIcon intent="open" />
                Delivery Exceptions
              </WorkspaceLink>
            </Button>
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("admin.connectionNew")}>
                <ActionIcon intent="create" />
                New Connection Metadata
              </WorkspaceLink>
            </Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Connection Metadata Records"
          value={connectionsFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Revised Metadata"
          value={
            connectionsFor(state, context).filter(
              (row) => row.versions.length > 1,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={connectionsFor(state, context)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.versions.at(-1)!.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Connection",
          provider: "Provider And Purpose",
          account: "Owning Account Context",
          version: "Metadata Version",
        }}
      />
    </PageLayout>
  );
}
export function ConnectionEditor({ publicId }: { publicId?: string }) {
  const context = useLocalActionContext(),
    state = connectionStore.useValue(),
    row = publicId
      ? connectionsFor(state, context).find((r) => r.publicId === publicId)
      : undefined;
  if (publicId && !row)
    return <UnavailablePage title="Connection Metadata Is Unavailable" />;
  return <ConnectionForm key={publicId ?? "new"} current={row} />;
}
function ConnectionForm({ current }: { current?: ConnectionView }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    latest = current?.versions.at(-1);
  const [values, setValues] = useState<ConnectionInput>(() =>
    latest
      ? {
          name: latest.name,
          providerContext: latest.providerContext,
          origin: latest.origin,
          accountContext: latest.accountContext,
          scopeText: latest.scopeText,
          readinessContext: latest.readinessContext,
          sourceName: latest.sourceName,
          sourceTimingText: latest.sourceTimingText,
          evidence: latest.evidence,
          changeReason: "",
        }
      : {
          name: "",
          providerContext: "",
          accountContext: "",
          scopeText: "",
          readinessContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        },
  );
  const [version] = useState(latest?.version ?? 0),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    change = (next: ConnectionInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(
            current ? "admin.connectionEdit" : "admin.connectionNew",
          ).title
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = connectionRepository.save(
              values,
              context,
              key,
              current
                ? { id: current.publicId, expectedVersion: version }
                : undefined,
            );
            clear();
            router.push(connectionPath(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Save Connection Metadata"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Connection Metadata">
          <ConfiguredFields
            fields={connectionFields.filter(
              (f) => current || f.key !== "changeReason",
            )}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Configuration Account">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Metadata Version</Button>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                current
                  ? connectionPath(current.publicId)
                  : pageRegistry.build("admin.integrations")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function ConnectionDetail({
  publicId,
  section = "overview",
  version,
}: {
  publicId: string;
  section?: "overview" | "exceptions" | "history";
  version?: number;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = connectionStore.useValue(),
    exceptions = deliveryCaseStore.useValue();
  const row = connectionsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  if (!row || !selected)
    return (
      <UnavailablePage title="Connection Metadata Version Not Found In This Workspace" />
    );
  const recorded = (v: ConnectionVersion) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  const linked = deliveryCasesFor(exceptions, context).filter(
    (e) =>
      e.connectionId === publicId &&
      (version === undefined || e.connectionVersion === version),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={selected.name}
        reference={publicId}
        actions={
          version === undefined ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("admin.connectionEdit", {
                  connection: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Metadata
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {version !== undefined && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={connectionPath(publicId)}>
              Current Metadata
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {(section === "overview" || version !== undefined) && (
        <>
          <FormSection title="Connection Metadata Information">
            <RecordFieldList
              fields={[
                ...connectionFields
                  .filter(
                    (f) => f.key !== "changeReason" || selected.changeReason,
                  )
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: selected[f.key] ?? "Not Supplied",
                  })),
                {
                  key: "version",
                  label: "Metadata Version",
                  value: selected.version,
                },
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recorded(selected),
                },
              ]}
            />
          </FormSection>
          <FormSection title="Source Evidence">
            <RecordFieldList
              fields={sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: selected[f.key],
              }))}
            />
          </FormSection>
        </>
      )}
      {(section === "exceptions" || version !== undefined) && (
        <FormSection title="Delivery Exception Work">
          {linked.length ? (
            <ul className="grid gap-3">
              {linked.map((e) => (
                <li key={e.publicId}>
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={exceptionPath(e.publicId)}
                  >
                    {e.title} · Metadata Version {e.connectionVersion}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Delivery Exception Recorded
            </p>
          )}
          {version === undefined && (
            <div>
              <Button asChild variant="outline">
                <WorkspaceLink
                  href={pageRegistry.build("admin.deliveryExceptionNew", {
                    connection: publicId,
                  })}
                >
                  Record Delivery Exception
                </WorkspaceLink>
              </Button>
            </div>
          )}
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Metadata Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("admin.connectionVersion", {
                    connection: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: v.name,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
export function DeliveryExceptionList() {
  const context = useLocalActionContext(),
    state = deliveryCaseStore.useValue();
  const columns = exceptionColumns.columns([
    exceptionColumns.accessor("title", {
      header: "Delivery Exception",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={exceptionPath(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    exceptionColumns.accessor((r) => r.connectionSnapshot.name, {
      id: "connection",
      header: "Connection At Capture",
      enableGrouping: true,
    }),
    exceptionColumns.accessor("sourceReference", {
      header: "Source Request Reference",
    }),
    exceptionColumns.accessor((r) => outcomeLabel(deliverySourceOutcome(r)), {
      id: "outcome",
      header: "Latest Recorded Source Outcome",
      enableGrouping: true,
    }),
    exceptionColumns.accessor("nextOwner", {
      header: "Next Responsible Function",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "admin.deliveryExceptions",
    ["title", "connection", "sourceReference", "outcome", "nextOwner"],
    ["connection", "outcome", "nextOwner"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("admin.deliveryExceptions").title} />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Delivery Exceptions"
          value={deliveryCasesFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Exceptions With Review Items"
          value={
            deliveryCasesFor(state, context).filter(
              (row) => deliveryReview(row).length > 0,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={deliveryCasesFor(state, context)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Delivery Exception",
          connection: "Connection At Capture",
          sourceReference: "Source Request Reference",
          outcome: "Latest Recorded Source Outcome",
          nextOwner: "Next Responsible Function",
        }}
      />
    </PageLayout>
  );
}
export function DeliveryExceptionNew({
  connectionId,
}: {
  connectionId: string;
}) {
  const context = useLocalActionContext(),
    state = connectionStore.useValue(),
    row = connectionsFor(state, context).find(
      (r) => r.publicId === connectionId,
    );
  if (!row)
    return <UnavailablePage title="Connection Metadata Is Unavailable" />;
  return <ExceptionForm key={row.publicId} connection={row} />;
}
function ExceptionForm({ connection }: { connection: ConnectionView }) {
  const context = useLocalActionContext(),
    router = useRouter();
  const [values, setValues] = useState<DeliveryCaseInput>({
      connectionId: connection.publicId,
      connectionVersion: connection.versions.at(-1)!.version,
      title: "",
      intendedEffect: "",
      exceptionContext: "",
      nextOwner: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    change = (next: DeliveryCaseInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("admin.deliveryExceptionNew").title}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = deliveryCaseRepository.record(values, context, key);
            clear();
            router.push(exceptionPath(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Delivery Exception"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection
          title={
            connection.versions.find(
              (v) => v.version === values.connectionVersion,
            )?.name ?? "Source Connection"
          }
        >
          <p className="text-sm">Metadata Version {values.connectionVersion}</p>
          <ConfiguredFields
            fields={deliveryCaseFields}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Exception Account">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Delivery Exception</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={connectionPath(connection.publicId)}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function DeliveryExceptionDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "original" | "metadata" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = deliveryCaseStore.useValue(),
    connections = connectionStore.useValue(),
    row = deliveryCasesFor(state, context).find((r) => r.publicId === publicId);
  if (!row)
    return (
      <UnavailablePage title="Delivery Exception Not Found In This Workspace" />
    );
  const current = connectionsFor(connections, context)
    .find((c) => c.publicId === row.connectionId)
    ?.versions.at(-1);
  const recorded = (value: { recordedAt: string; recordedBy: string }) => ({
    key: "recorded",
    label: "Recorded",
    value:
      formatInstant(value.recordedAt, w.facility.timezone) +
      " · " +
      (profiles.find((p) => p.id === value.recordedBy)?.name ??
        "Recording Account Unavailable"),
  });
  const initial: DeliveryAccountInput = {
    kind: "confirmation",
    outcome: "unknown",
    scopeText: "",
    recipientContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        actions={
          section !== "activity" ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("admin.deliveryExceptionActivity", {
                  exception: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        title={row.title}
        reference={row.publicId}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="admin.deliveryException"
            parameters={{ exception: row.publicId }}
          />
        }
      />
      {(section === "overview" || section === "metadata") && (
        <>
          <WorkspaceLink
            className="text-sm text-primary hover:underline"
            href={pageRegistry.build("admin.connectionVersion", {
              connection: row.connectionId,
              version: String(row.connectionVersion),
            })}
          >
            {row.connectionSnapshot.name} · Captured Metadata Version{" "}
            {row.connectionVersion}
          </WorkspaceLink>
          {current?.version !== row.connectionVersion && (
            <p className="text-sm text-amber-800">
              {current
                ? "Connection Metadata Changed; Original Exchange Basis Retained"
                : "Current Connection Metadata Unavailable"}
            </p>
          )}
        </>
      )}
      {section === "metadata" && (
        <FormSection title="Metadata At Exception Capture">
          <RecordFieldList
            fields={[
              ...connectionFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: row.connectionSnapshot[f.key] ?? "Not Supplied",
              })),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: row.connectionSnapshot[f.key],
              })),
              recorded(row.connectionSnapshot),
            ]}
          />
        </FormSection>
      )}
      {section === "overview" && (
        <FormSection title="Outcome Review">
          <RecordFieldList
            fields={[
              {
                key: "outcome",
                label: "Latest Recorded Source Outcome",
                value: outcomeLabel(deliverySourceOutcome(row)),
              },
            ]}
          />
          <ul className="grid gap-2 text-sm">
            {deliveryReview(row).map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      {section === "original" && (
        <>
          <FormSection title="Original Source Exception">
            <RecordFieldList
              fields={[
                ...deliveryCaseFields
                  .filter((f) => f.key !== "title")
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: row[f.key] ?? "Not Supplied",
                  })),
                ...sourceEvidenceFieldDefinitions.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: row[f.key],
                })),
                recorded(row),
              ]}
            />
          </FormSection>
        </>
      )}
      {section === "history" && (
        <>
          <SourceAccountHistory
            entries={row.events}
            label={(kind) => accountLabel(kind)}
            fields={(event) => [
              {
                key: "outcome",
                label: "Reported Source Outcome",
                value: outcomeLabel(event.outcome),
              },
              ...deliveryAccountFields.map((f) => ({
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
        </>
      )}
      {section === "activity" && (
        <>
          <FormSection title="Record Delivery Source Account">
            <SourceActivityForm
              initialValue={initial}
              eventCount={row.events.length}
              fieldDefinitions={deliveryAccountFields}
              extraFields={sourceEvidenceFieldDefinitions}
              options={deliveryAccountOptions}
              selections={[
                {
                  key: "outcome",
                  label: "Reported Source Outcome",
                  options: deliveryOutcomeOptions,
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
                      label: sourceEvidenceEntryLabel(
                        row.events,
                        e.publicId,
                        (item) => accountLabel(item.kind),
                        w.facility.timezone,
                      )!,
                    })),
                  ],
                },
              ]}
              documents={[]}
              onSave={(input, expected, key) => {
                const count = deliveryCaseRepository.activity(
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
                ).events.length;
                router.replace(
                  pageRegistry.build("admin.deliveryExceptionHistory", {
                    exception: publicId,
                  }),
                );
                return count;
              }}
            />
          </FormSection>
        </>
      )}
    </PageLayout>
  );
}
