"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { sourceDocumentChoices } from "../documents/source-selection";
import { SourceDocumentLinks } from "../documents/source-document-links";
import { sourceEvidenceFieldDefinitions as sourceFields } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { useRouter } from "next/navigation";
import {
  referralKindOptions,
  referralEventOptions,
  referralResponseOptions,
  referralProgress,
  type ReferralInput,
  type ReferralView,
  type ReferralEventInput,
} from "@rikuj/care-contracts/referral-view";
import {
  patientDisplayName,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { documentStore } from "../documents/local-repository";
import {
  referralStore,
  referralRepository,
  referralReview,
} from "./referral-repository";
const fields = [
  { key: "senderContext", label: "Sending Person Or Service", mode: "text" },
  {
    key: "destinationContext",
    label: "Intended Receiving Service And Location",
    mode: "text",
  },
  { key: "requestedService", label: "Requested Work", mode: "text" },
  { key: "reason", label: "Reason", mode: "area" },
  {
    key: "decisionContext",
    label: "Source Clinical Decision And Limits",
    mode: "area",
  },
  {
    key: "coordinationContext",
    label: "Coordination Scope And Open Work",
    mode: "area",
  },
  { key: "reference", label: "Source Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
] as const;
const helper = createColumnHelper<DataTableFeatures, ReferralView>();
export function ReferralList() {
  const context = useLocalActionContext(),
    rows = referralStore.useValue(),
    patients = patientStore.useValue(),
    w = useWorkspace();
  const [progressFilter, setProgressFilter] = useState("all");
  const allRows = patientRecordsInScope(rows.rows, patients.patients, context);
  const progressOptions = [...new Set(allRows.map(referralProgress))].sort();
  const filtered = allRows.filter(
    (row) =>
      progressFilter === "all" ||
      `progress:${referralProgress(row)}` === progressFilter,
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId,
          ) ?? {},
        ),
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("records.referral", {
              referral: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("kind", {
      header: "Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        referralKindOptions.find((option) => option.value === getValue())
          ?.label,
    }),
    helper.accessor("destinationContext", {
      header: "Intended Destination",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor("requestedService", {
      header: "Requested Work",
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    helper.accessor(referralProgress, {
      id: "progress",
      header: "Recorded Progress",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => referralReview(row).length, {
      id: "open",
      header: "Open Context",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "records.referrals",
    [
      "patient",
      "kind",
      "destinationContext",
      "requestedService",
      "progress",
      "open",
    ],
    ["kind", "progress"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("records.referrals").title}
        actions={
          w.displayContext.capabilities.has("care.referral.request") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("records.referralNew")}>
                <ActionIcon intent="record" />
                Record Referral Or Transfer
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Requests" value={allRows.length} />
        <MetricCard
          label="With Open Context"
          value={allRows.filter((row) => referralReview(row).length > 0).length}
        />
        <MetricCard
          label="Responsibility Accounts"
          value={
            allRows.filter((row) =>
              row.events.some((event) => event.kind === "handoff"),
            ).length
          }
        />
      </div>
      <DataTable
        activeFilterCount={Number(progressFilter !== "all")}
        onResetFilters={() => setProgressFilter("all")}
        filters={
          <div className="max-w-sm">
            <SelectionChip
              label="Recorded Progress"
              value={progressFilter}
              options={[
                { value: "all", label: "All Recorded Progress" },
                ...progressOptions.map((label) => ({
                  value: `progress:${label}`,
                  label,
                })),
              ]}
              onValueChange={setProgressFilter}
            />
          </div>
        }
        columns={columns}
        data={filtered}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${patientDisplayName(patients.patients.find((patient) => patient.publicId === row.patientId && patient.organizationId === row.organizationId) ?? {})} · ${row.requestedService} · ${row.destinationContext}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          kind: "Type",
          destinationContext: "Intended Destination",
          requestedService: "Requested Work",
          progress: "Recorded Progress",
          open: "Open Context",
        }}
      />
    </PageLayout>
  );
}
export function ReferralNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue(),
    docs = documentStore.useValue();
  const [values, setValues] = useState<ReferralInput>({
    patientId: "",
    kind: "referral",
    senderContext: "",
    destinationContext: "",
    requestedService: "",
    reason: "",
    decisionContext: "",
    coordinationContext: "",
    reference: "",
    referenceIssuer: "",
    documentIds: [],
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof ReferralInput>(
    field: K,
    value: ReferralInput[K],
  ) => {
    setValues({
      ...values,
      [field]: value,
      ...(field === "patientId" ? { documentIds: [] } : {}),
    });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("records.referralNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="records.referralNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = referralRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("records.referral", {
                referral: row.publicId,
              }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Referral"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Referral Or Transfer Context">
          <FormSelection
            name="patient"
            label="Patient"
            value={values.patientId}
            options={patients.patients
              .filter(
                (patient) =>
                  patient.organizationId === context.organizationId &&
                  patient.facilityIds.includes(context.facilityId),
              )
              .map((patient) => ({
                value: patient.publicId,
                label: patientDisplayName(patient),
              }))}
            onValueChange={(value) => change("patientId", value)}
          />
          <FormSelection
            name="kind"
            label="Type"
            value={values.kind}
            options={referralKindOptions}
            onValueChange={(value) =>
              change("kind", value as ReferralInput["kind"])
            }
          />
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormSection title="Source And Selected Documents">
          <ConfiguredFields
            fields={sourceFields}
            values={values}
            onValueChange={change}
          />
          <FormMultiSelection
            name="documents"
            label="Selected Local Documents"
            values={values.documentIds}
            options={sourceDocumentChoices(
              docs.documents,
              values.patientId,
              context,
            )}
            onValuesChange={(value) => change("documentIds", value)}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Source Request</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("records.referrals")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function ReferralEvidenceForm({ row }: { row: ReferralView }) {
  const context = useLocalActionContext(),
    docs = documentStore.useValue();
  const [values, setValues] = useState<ReferralEventInput>({
    kind: "response",
    response: "uncertain",
    factContext: "",
    documentIds: [],
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [basis, setBasis] = useState(row.events.length),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof ReferralEventInput>(
    field: K,
    value: ReferralEventInput[K],
  ) => {
    setValues({
      ...values,
      [field]: value,
      ...(field === "kind"
        ? {
            response: value === "response" ? ("uncertain" as const) : undefined,
          }
        : {}),
    });
    setDirty(true);
    setSaved(false);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          const next = referralRepository.evidence(
            row.publicId,
            basis,
            values,
            context,
            key,
          );
          setBasis(next.events.length);
          setValues({
            kind: "response",
            response: "uncertain",
            factContext: "",
            documentIds: [],
            sourceName: "",
            sourceTimingText: "",
            evidence: "",
          });
          clear();
          setDirty(false);
          setError("");
          setSaved(true);
          setKey(crypto.randomUUID());
        } catch (e) {
          setError(validationMessage(e, "Unable To Save Evidence"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSelection
        name="event-kind"
        label="Source Event"
        value={values.kind}
        options={referralEventOptions}
        onValueChange={(value) =>
          change("kind", value as ReferralEventInput["kind"])
        }
      />
      {values.kind === "response" && (
        <FormSelection
          name="response"
          label="Source Response"
          value={values.response ?? "uncertain"}
          options={referralResponseOptions}
          onValueChange={(value) =>
            change("response", value as ReferralEventInput["response"])
          }
        />
      )}
      <ConfiguredFields
        fields={[
          {
            key: "factContext",
            label: "What Happened, By Whom And What Remains Open",
            mode: "area",
          },
          ...sourceFields,
        ]}
        values={values}
        onValueChange={change}
      />
      <FormMultiSelection
        name="documents"
        label="Additional Local Documents"
        values={values.documentIds}
        options={sourceDocumentChoices(docs.documents, row.patientId, context)}
        onValuesChange={(value) => change("documentIds", value)}
      />
      {saved && (
        <p role="status" className="text-sm text-primary">
          Source Evidence Saved
        </p>
      )}
      <FormActions>
        <Button type="submit">Save Source Evidence</Button>
        {error && <ReloadRecordButton onDiscard={() => clear()} />}
      </FormActions>
    </form>
  );
}
export function ReferralDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = referralStore.useValue(),
    patients = patientStore.useValue();
  const row = state.rows.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  if (!row)
    return <UnavailablePage title="Referral Not Found In This Workspace" />;
  const patient = patients.patients.find(
    (patient) =>
      patient.publicId === row.patientId &&
      patient.organizationId === row.organizationId &&
      patient.facilityIds.includes(context.facilityId),
  );
  if (!patient)
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  const review = referralReview(row),
    actor = (id: string) =>
      profiles.find((profile) => profile.id === id)?.name ??
      "Recording Account Unavailable";
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={patientDisplayName(patient)}
        actions={
          w.displayContext.capabilities.has("care.referral.record_response") &&
          section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("records.referralActivity", {
                  referral: row.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Evidence
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {w.displayContext.capabilities.has(
              "care.referral.record_response",
            ) &&
              section !== "activity" && (
                <DropdownMenuItem className="lg:hidden" asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("records.referralActivity", {
                      referral: row.publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Source Evidence
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {w.displayContext.capabilities.has("care.transport.arrange") && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.transportFromReferral", {
                    referral: row.publicId,
                  })}
                >
                  <ActionIcon intent="request" />
                  Request Transport
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.detail", {
                  patient: row.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Open Patient
              </WorkspaceLink>
            </DropdownMenuItem>
          </>
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Referral Information">
            <RecordFieldList
              fields={[
                {
                  key: "patient",
                  label: "Patient",
                  value: patientDisplayName(patient),
                },
                {
                  key: "type",
                  label: "Type",
                  value: referralKindOptions.find((o) => o.value === row.kind)
                    ?.label,
                },
                {
                  key: "progress",
                  label: "Recorded Progress",
                  value: (
                    <StatusBadge tone="neutral">
                      {referralProgress(row)}
                    </StatusBadge>
                  ),
                },
                {
                  key: "work",
                  label: "Requested Work",
                  value: row.requestedService,
                },
                {
                  key: "sender",
                  label: "Sending Person Or Service",
                  value: row.senderContext,
                },
                {
                  key: "receiver",
                  label: "Intended Receiving Service And Location",
                  value: row.destinationContext,
                },
              ]}
            />
            {review.length > 0 && (
              <ul className="grid gap-1 text-sm text-muted-foreground">
                {review.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            )}
          </FormSection>
          <FormSection title="Original Source Context">
            <dl className="grid gap-4 sm:grid-cols-2">
              {[...fields, ...sourceFields]
                .filter(
                  (field) =>
                    row[field.key] &&
                    ![
                      "senderContext",
                      "destinationContext",
                      "requestedService",
                    ].includes(field.key),
                )
                .map((field) => (
                  <div key={field.key}>
                    <dt className="text-sm text-muted-foreground">
                      {field.label}
                    </dt>
                    <dd className="whitespace-pre-wrap break-words">
                      {row[field.key]}
                    </dd>
                  </div>
                ))}
            </dl>
            <SourceDocumentLinks
              documents={row.documents}
              emptyText="No Local Document Selected"
            />
            <p className="text-sm text-muted-foreground">
              Recorded {formatInstant(row.recordedAt, w.facility.timezone)} ·{" "}
              {actor(row.recordedBy)}
            </p>
          </FormSection>
        </>
      )}
      {section === "activity" && (
        <FormSection title="Record Supplied Evidence">
          {w.displayContext.capabilities.has(
            "care.referral.record_response",
          ) ? (
            <ReferralEvidenceForm row={row} />
          ) : (
            <p>Source Evidence Is Not Available For This User</p>
          )}
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Source Event History">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Receiving Or Movement Evidence Recorded
            </p>
          ) : (
            row.events.map((event) => (
              <div
                key={event.publicId}
                className="grid gap-3 border-b pb-5 last:border-0"
              >
                <div className="font-medium">
                  {
                    referralEventOptions.find(
                      (option) => option.value === event.kind,
                    )?.label
                  }{" "}
                </div>
                {event.response && (
                  <StatusBadge
                    tone={event.response === "accepted" ? "success" : "neutral"}
                  >
                    {
                      referralResponseOptions.find(
                        (option) => option.value === event.response,
                      )?.label
                    }
                  </StatusBadge>
                )}
                <p className="whitespace-pre-wrap break-words">
                  {event.factContext}
                </p>
                <p className="text-sm">
                  {event.sourceName} · {event.sourceTimingText}
                </p>
                <p className="whitespace-pre-wrap break-words text-sm">
                  {event.evidence}
                </p>
                <SourceDocumentLinks
                  documents={event.documents}
                  emptyText="No Local Document Selected"
                />
                <p className="text-sm text-muted-foreground">
                  Recorded{" "}
                  {formatInstant(event.recordedAt, w.facility.timezone)} ·{" "}
                  {actor(event.recordedBy)}
                </p>
              </div>
            ))
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
