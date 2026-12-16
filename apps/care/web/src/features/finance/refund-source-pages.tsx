"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { collectionOutcomeLabels } from "@rikuj/care-contracts/collection-view";
import { useRouter } from "next/navigation";
import {
  refundRequestKindOptions,
  refundSourceEventOptions,
  refundSourceEventFields,
  refundSourceProgress,
  type RefundSourceInput,
  type RefundSourceView,
  type RefundSourceEventInput,
} from "@rikuj/care-contracts/refund-source-view";
import { sourceEvidenceFieldDefinitions as sourceFields } from "@rikuj/care-contracts/source-evidence-view";
import { sourceMoneyFieldDefinitions as moneyFields } from "@rikuj/care-contracts/source-money-view";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { sourceMoneyText } from "@rikuj/care-contracts/source-money-view";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { documentStore } from "../documents/local-repository";
import { SourceDocumentLinks } from "../documents/source-document-links";
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceActivityHistory } from "./source-activity-history";
import { collectionStore } from "./collection-repository";
import {
  refundSourceStore,
  refundSourceRepository,
  refundSourceReview,
} from "./refund-source-repository";
const requestFields = [
  {
    key: "associationContext",
    label: "Patient And Original Collection Association",
    mode: "area",
  },
  { key: "requestedByContext", label: "Requested By", mode: "text" },
  {
    key: "recipientContext",
    label: "Requested Recipient Or Uncertainty",
    mode: "area",
  },
  {
    key: "reason",
    label: "Request Reason And Unverified Details",
    mode: "area",
  },
  ...moneyFields,
  { key: "sourceReference", label: "Source Request Reference", mode: "text" },
  { key: "referenceIssuer", label: "Reference Issuer", mode: "text" },
  ...sourceFields,
] as const;
const helper = createColumnHelper<DataTableFeatures, RefundSourceView>();
export function RefundSourceList() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = refundSourceStore.useValue(),
    patients = patientStore.useValue();
  collectionStore.useValue();
  const rows = patientRecordsInScope(
    state.rows,
    patients.patients,
    context,
    true,
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        row.patientId
          ? patientDisplayName(
              patientInScope(patients.patients, row.patientId, context) ?? {},
            )
          : "Not Associated",
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.refund", {
              refund: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("requestKind", {
      header: "Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        refundRequestKindOptions.find((option) => option.value === getValue())
          ?.label,
    }),
    helper.accessor(sourceMoneyText, {
      id: "amount",
      header: "Requested As Supplied",
      sortFn: (a, b) =>
        (a.original.currency ?? "").localeCompare(b.original.currency ?? "") ||
        compareOptionalDecimalAmounts(a.original.amount, b.original.amount),
    }),
    helper.accessor("recipientContext", { header: "Requested Recipient" }),
    helper.accessor(
      (row) =>
        row.collectionSnapshot
          ? `${row.collectionSnapshot.reportedAmount} ${row.collectionSnapshot.currency} · ${row.collectionSnapshot.payerContext}`
          : "Not Linked",
      { id: "sourceCollection", header: "Original Collection" },
    ),
    helper.accessor(refundSourceProgress, {
      id: "progress",
      header: "Latest Source Activity",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => refundSourceReview(row).length, {
      id: "review",
      header: "Source Review",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.refunds",
    [
      "patient",
      "requestKind",
      "amount",
      "recipientContext",
      "sourceCollection",
      "progress",
      "review",
    ],
    ["requestKind", "progress"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.refunds").title}
        actions={
          w.displayContext.capabilities.has("care.refund.request") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.refundNew")}>
                <ActionIcon intent="record" />
                Record Credit Or Refund Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Credit And Refund Requests"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Supplied Decisions"
          value={
            rows.filter((r) => r.events.some((e) => e.kind === "decision"))
              .length
          }
          labelRows={2}
        />
        <MetricCard
          label="With Payout Reports"
          value={
            rows.filter((r) => r.events.some((e) => e.kind === "payout")).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${refundRequestKindOptions.find((o) => o.value === row.requestKind)?.label ?? "Request"} · ${row.requestedByContext} · ${row.reason}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          requestKind: "Type",
          amount: "Requested As Supplied",
          recipientContext: "Requested Recipient",
          sourceCollection: "Original Collection",
          progress: "Latest Source Activity",
          review: "Source Review",
        }}
      />
    </PageLayout>
  );
}
export function RefundSourceNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue(),
    collections = collectionStore.useValue(),
    docs = documentStore.useValue();
  const [values, setValues] = useState<RefundSourceInput>({
    patientId: undefined,
    collectionId: undefined,
    requestKind: "refund",
    associationContext: "",
    requestedByContext: "",
    recipientContext: "",
    reason: "",
    amount: "",
    currency: "",
    amountContext: "",
    sourceReference: "",
    referenceIssuer: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof RefundSourceInput>(
    field: K,
    value: RefundSourceInput[K],
  ) => {
    setValues({
      ...values,
      [field]: value,
      ...(field === "patientId"
        ? { documentIds: [], collectionId: undefined }
        : {}),
    });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("finance.refundNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="finance.refundNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = refundSourceRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.refund", { refund: row.publicId }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Request And Source Association">
          <FormSelection
            name="patient"
            label="Patient"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "Not Associated With A Local Patient" },
              ...patients.patients
                .filter(
                  (patient) =>
                    patient.organizationId === context.organizationId &&
                    patient.facilityIds.includes(context.facilityId),
                )
                .map((patient) => ({
                  value: patient.publicId,
                  label: patientDisplayName(patient),
                })),
            ]}
            onValueChange={(value) =>
              change("patientId", value === "none" ? undefined : value)
            }
          />
          <FormSelection
            name="collection"
            label="Original Collection"
            value={values.collectionId ?? "none"}
            options={[
              { value: "none", label: "Not Linked To A Local Collection" },
              ...collections.collections
                .filter(
                  (row) =>
                    inLocalScope(row, context) &&
                    (!row.patientId || row.patientId === values.patientId),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: "Reported " + row.reportedAmount + " " + row.currency,
                })),
            ]}
            onValueChange={(value) =>
              change("collectionId", value === "none" ? undefined : value)
            }
          />
          <FormSelection
            name="request-kind"
            label="Request Type"
            value={values.requestKind}
            options={refundRequestKindOptions}
            onValueChange={(value) =>
              change("requestKind", value as RefundSourceInput["requestKind"])
            }
          />
          <ConfiguredFields
            fields={requestFields}
            values={values}
            onValueChange={change}
          />
          <FormMultiSelection
            name="documents"
            label="Selected Local Documents"
            values={values.documentIds}
            options={docs.documents
              .filter(
                (doc) =>
                  doc.patientId === values.patientId &&
                  inLocalScope(doc, context),
              )
              .map((doc) => ({
                value: doc.publicId,
                label: doc.name,
              }))}
            onValuesChange={(value) => change("documentIds", value)}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Supplied Request</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("finance.refunds")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function RefundEvidenceForm({
  row,
  onSaved,
}: {
  row: RefundSourceView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext(),
    docs = documentStore.useValue();
  const initialValue: RefundSourceEventInput = {
    kind: "decision",
    scopeText: "",
    amount: "",
    currency: "",
    amountContext: "",
    sourceReference: "",
    referenceIssuer: "",
    recipientContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <SourceActivityForm
      initialValue={initialValue}
      eventCount={row.events.length}
      fieldDefinitions={refundSourceEventFields}
      options={refundSourceEventOptions}
      documents={docs.documents
        .filter(
          (doc) =>
            doc.patientId === row.patientId && inLocalScope(doc, context),
        )
        .map((doc) => ({
          value: doc.publicId,
          label: doc.name,
        }))}
      onSave={(input, basis, key) => {
        const saved = refundSourceRepository.evidence(
          row.publicId,
          basis,
          input,
          context,
          key,
        );
        onSaved();
        return saved.events.length;
      }}
    />
  );
}
export function RefundSourceDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "source" | "collection" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = refundSourceStore.useValue(),
    patients = patientStore.useValue(),
    collections = collectionStore.useValue(),
    router = useRouter();
  const row = state.rows.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = patients.patients.find(
    (p) =>
      p.publicId === row?.patientId &&
      p.organizationId === context.organizationId &&
      p.facilityIds.includes(context.facilityId),
  );
  const pageKey =
    section === "overview"
      ? "finance.refund"
      : section === "source"
        ? "finance.refundOriginal"
        : section === "collection"
          ? "finance.refundCollection"
          : section === "history"
            ? "finance.refundHistory"
            : "finance.refundActivity";
  if (
    !row ||
    (row.patientId && !patient) ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Credit Or Refund Request Not Found In This Workspace" />
    );
  const review = refundSourceReview(row);
  const currentCollection = collections.collections.find(
    (r) =>
      r.publicId === row.collectionId &&
      inLocalScope(r, context) &&
      (!r.patientId || r.patientId === row.patientId),
  );
  const amount = sourceMoneyText;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible("finance.refundActivity", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.refundActivity", {
                  refund: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {patient &&
              pageRegistry.isVisible("patient.account", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("patient.account", {
                      patient: patient.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Patient Account
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {currentCollection &&
              pageRegistry.isVisible(
                "finance.collection",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.collection", {
                      collection: currentCollection.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Open Original Collection
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Request Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patient ? patientDisplayName(patient) : "Not Associated",
            },
            {
              key: "kind",
              label: "Requested Action",
              value: refundRequestKindOptions.find(
                (o) => o.value === row.requestKind,
              )?.label,
            },
            {
              key: "amount",
              label: "Requested Amount As Supplied",
              value: amount(row),
            },
            {
              key: "activity",
              label: "Latest Source Activity",
              value: refundSourceProgress(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Request Scope">
            <RecordFieldList
              fields={[
                {
                  key: "reason",
                  label: "Reason And Unverified Details",
                  value: row.reason,
                },
                {
                  key: "recipient",
                  label: "Requested Recipient Or Uncertainty",
                  value: row.recipientContext,
                },
                {
                  key: "association",
                  label: "Patient And Collection Association",
                  value: row.associationContext,
                },
                {
                  key: "requested",
                  label: "Requested By",
                  value: row.requestedByContext,
                },
              ]}
            />
          </FormSection>
          {review.length > 0 && (
            <FormSection title="Source Review">
              <ul className="grid gap-2 text-sm">
                {review.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </FormSection>
          )}
        </>
      )}
      {section === "source" && (
        <FormSection title="Original Supplied Request">
          <RecordFieldList
            fields={[
              ...requestFields
                .filter((f) => row[f.key])
                .map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: row[f.key],
                })),
              {
                key: "recorded",
                label: "Recorded",
                value: `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === row.recordedBy)?.name ?? "Recording Account Unavailable"}`,
              },
            ]}
          />
          <SourceDocumentLinks documents={row.documents} />
        </FormSection>
      )}
      {section === "collection" &&
        (row.collectionSnapshot ? (
          <FormSection title="Collection Evidence At Capture">
            <RecordFieldList
              fields={[
                {
                  key: "amount",
                  label: "Original Reported Collection",
                  value: `${row.collectionSnapshot.reportedAmount} ${row.collectionSnapshot.currency}`,
                },
                {
                  key: "payer",
                  label: "Payer At Capture",
                  value: row.collectionSnapshot.payerContext,
                },
                {
                  key: "recipient",
                  label: "Intended Recipient At Capture",
                  value: row.collectionSnapshot.recipientContext,
                },
                {
                  key: "receipt",
                  label: "Receipt Source Outcome At Capture",
                  value: row.collectionSnapshot.latestSourceEvidence
                    ? (collectionOutcomeLabels[
                        row.collectionSnapshot.latestSourceEvidence
                          .outcome as keyof typeof collectionOutcomeLabels
                      ] ?? "Source Outcome Not Established")
                    : "Not Recorded",
                },
                {
                  key: "evidenced",
                  label: "Evidenced Amount At Capture",
                  value: row.collectionSnapshot.latestSourceEvidence
                    ? amount(row.collectionSnapshot.latestSourceEvidence)
                    : "Not Supplied",
                },
              ]}
            />
          </FormSection>
        ) : (
          <EmptyState title="No Original Collection Linked" />
        ))}
      {section === "activity" && (
        <FormSection title="Supplied Decision Credit Or Payout">
          <RefundEvidenceForm
            row={row}
            onSaved={() =>
              router.replace(
                pageRegistry.build("finance.refundHistory", {
                  refund: publicId,
                }),
              )
            }
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Source Activity History">
          <SourceActivityHistory
            events={row.events}
            options={refundSourceEventOptions}
            timezone={w.facility.timezone}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
