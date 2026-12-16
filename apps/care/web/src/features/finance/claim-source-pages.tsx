"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  claimSourceEventOptions,
  claimSourceProgress,
  type ClaimSourceInput,
  type ClaimSourceView,
  type ClaimSourceEventInput,
} from "@rikuj/care-contracts/claim-source-view";
import {
  blankSourceFinancialObservation,
  sourceFinancialObservationFields,
} from "@rikuj/care-contracts/source-financial-observation-view";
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
import { allowedClaimSourceActivities } from "../../config/claim-source-activity";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { sourceMoneyText } from "@rikuj/care-contracts/source-money-view";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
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
import { fundingCaseStore } from "./funding-case-repository";
import {
  claimSourceStore,
  claimSourceRepository,
  claimSourceReview,
} from "./claim-source-repository";
const partyFields = [
  { key: "claimRouteText", label: "Claim Route As Supplied", mode: "text" },
  {
    key: "payerContext",
    label: "Payer Or Administrator As Supplied",
    mode: "text",
  },
  { key: "claimantContext", label: "Claim Made By", mode: "area" },
  {
    key: "recipientContext",
    label: "Intended Payment Recipient Or Uncertainty",
    mode: "area",
  },
] as const;
const claimFields = sourceFinancialObservationFields.map((field) => ({
  ...field,
  label:
    field.key === "sourceReference"
      ? "Source Claim Reference"
      : field.key === "referenceIssuer"
        ? "Claim Reference Issuer"
        : field.key === "amount"
          ? "Amount Claimed As Supplied"
          : field.key === "amountContext"
            ? "Claimed Amount Meaning And Limits"
            : field.label,
}));
const helper = createColumnHelper<DataTableFeatures, ClaimSourceView>();
export function ClaimSourceList() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = claimSourceStore.useValue(),
    patients = patientStore.useValue();
  const rows = patientRecordsInScope(
    state.rows,
    patients.patients,
    context,
    false,
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patientInScope(patients.patients, row.patientId, context) ?? {},
        ),
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.claim", {
              claim: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("sourceReference", { header: "Source Claim Reference" }),
    helper.accessor("claimRouteText", {
      header: "Claim Route",
      enableGrouping: true,
    }),
    helper.accessor("payerContext", {
      header: "Payer Or Administrator",
      enableGrouping: true,
    }),
    helper.accessor(sourceMoneyText, {
      id: "amount",
      header: "Claimed As Supplied",
      sortFn: (a, b) =>
        (a.original.currency ?? "").localeCompare(b.original.currency ?? "") ||
        compareOptionalDecimalAmounts(a.original.amount, b.original.amount),
    }),
    helper.accessor(claimSourceProgress, {
      id: "progress",
      header: "Latest Source Activity",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => claimSourceReview(row).length, {
      id: "review",
      header: "Source Review",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.claims",
    [
      "patient",
      "sourceReference",
      "claimRouteText",
      "payerContext",
      "amount",
      "progress",
      "review",
    ],
    ["claimRouteText", "progress", "payerContext"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.claims").title}
        actions={
          w.displayContext.capabilities.has("care.claim.open") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.claimNew")}>
                <ActionIcon intent="record" />
                Record Supplied Claim
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Claim Source Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Supplied Queries"
          value={
            rows.filter((r) => r.events.some((e) => e.kind === "query")).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Acknowledgement"
          value={
            rows.filter((r) => !r.events.some((e) => e.kind === "receipt"))
              .length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.sourceReference} · ${row.payerContext} · ${row.claimRouteText}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          sourceReference: "Source Claim Reference",
          claimRouteText: "Claim Route",
          payerContext: "Payer Or Administrator",
          amount: "Claimed As Supplied",
          progress: "Latest Source Activity",
          review: "Source Review",
        }}
      />
    </PageLayout>
  );
}
export function ClaimSourceNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue(),
    funding = fundingCaseStore.useValue(),
    docs = documentStore.useValue();
  const [values, setValues] = useState<ClaimSourceInput>({
    ...blankSourceFinancialObservation(),
    patientId: "",
    sourceReference: "",
    referenceIssuer: "",
    claimRouteText: "",
    payerContext: "",
    claimantContext: "",
    recipientContext: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof ClaimSourceInput>(
    field: K,
    value: ClaimSourceInput[K],
  ) => {
    setValues({
      ...values,
      [field]: value,
      ...(field === "patientId"
        ? { documentIds: [], fundingCaseId: undefined }
        : {}),
    });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("finance.claimNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="finance.claimNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = claimSourceRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.claim", { claim: row.publicId }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Supplied Claim"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Patient And Claim Parties">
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
            name="funding-work"
            label="Related Funding Work"
            value={values.fundingCaseId ?? "none"}
            options={[
              { value: "none", label: "Not Linked To Local Funding Work" },
              ...funding.rows
                .filter(
                  (row) =>
                    row.patientId === values.patientId &&
                    inLocalScope(row, context),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: row.purpose,
                })),
            ]}
            onValueChange={(value) =>
              change("fundingCaseId", value === "none" ? undefined : value)
            }
          />
          <ConfiguredFields
            fields={partyFields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormSection title="Claim Source Scope And Evidence">
          <ConfiguredFields
            fields={claimFields}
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
          <Button type="submit">Save Supplied Claim</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("finance.claims")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function ClaimEvidenceForm({
  row,
  onSaved,
}: {
  row: ClaimSourceView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext(),
    docs = documentStore.useValue(),
    w = useWorkspace();
  const options = allowedClaimSourceActivities(w.displayContext.capabilities);
  const initialValue: ClaimSourceEventInput = {
    ...blankSourceFinancialObservation(),
    kind: options[0]?.value ?? "receipt",
    recipientContext: "",
  };
  return (
    <SourceActivityForm
      initialValue={initialValue}
      eventCount={row.events.length}
      fieldDefinitions={sourceFinancialObservationFields}
      options={options}
      fieldsByActivity={{
        payout: [
          {
            key: "recipientContext",
            label: "Source Payout Recipient Or Uncertainty",
            mode: "area",
          },
        ],
      }}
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
        if (!options.some((o) => o.value === input.kind))
          throw new Error("Source Activity Is Not Available For This User");
        const saved = claimSourceRepository.evidence(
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
export function ClaimSourceDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "source" | "funding" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = claimSourceStore.useValue(),
    patients = patientStore.useValue(),
    funding = fundingCaseStore.useValue(),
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
      ? "finance.claim"
      : section === "source"
        ? "finance.claimOriginal"
        : section === "funding"
          ? "finance.claimFunding"
          : section === "history"
            ? "finance.claimHistory"
            : "finance.claimActivity";
  if (!row || !patient || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Claim Not Found In This Workspace" />;
  const review = claimSourceReview(row);
  const liveFunding = funding.rows.find(
    (r) =>
      r.publicId === row.fundingCaseId &&
      r.patientId === row.patientId &&
      inLocalScope(r, context),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible("finance.claimActivity", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.claimActivity", {
                  claim: publicId,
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
            {pageRegistry.isVisible("patient.account", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("patient.account", {
                    patient: row.patientId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Patient Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {liveFunding &&
              pageRegistry.isVisible(
                "finance.fundingcase",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.fundingcase", {
                      case: liveFunding.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Open Related Funding Work
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Claim Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            {
              key: "source",
              label: "Supplied Claim Reference And Issuer",
              value: `${row.sourceReference} · ${row.referenceIssuer}`,
            },
            {
              key: "payer",
              label: "Payer Or Administrator",
              value: row.payerContext,
            },
            {
              key: "activity",
              label: "Latest Source Activity",
              value: claimSourceProgress(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Claim Scope">
            <RecordFieldList
              fields={[
                {
                  key: "route",
                  label: "Claim Route As Supplied",
                  value: row.claimRouteText,
                },
                {
                  key: "claimant",
                  label: "Claim Made By",
                  value: row.claimantContext,
                },
                {
                  key: "recipient",
                  label: "Intended Payment Recipient Or Uncertainty",
                  value: row.recipientContext,
                },
                {
                  key: "scope",
                  label: "Source Claim Scope",
                  value: row.scopeText,
                },
                {
                  key: "amount",
                  label: "Amount Claimed As Supplied",
                  value: sourceMoneyText(row),
                },
                {
                  key: "meaning",
                  label: "Claimed Amount Meaning And Limits",
                  value: row.amountContext ?? "Not Supplied",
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
        <FormSection title="Original Claim Source">
          <RecordFieldList
            fields={[
              ...[...partyFields, ...claimFields]
                .filter((f) => row[f.key])
                .map((f) => ({
                  key: f.key,
                  label: f.label,
                  value:
                    f.mode === "date"
                      ? formatCivilDate(row[f.key] as string)
                      : row[f.key],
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
      {section === "funding" &&
        (row.fundingSnapshot ? (
          <FormSection title="Funding Scope At Capture">
            <RecordFieldList
              fields={[
                {
                  key: "purpose",
                  label: "Captured Work Purpose",
                  value: row.fundingSnapshot.purpose,
                },
                {
                  key: "service",
                  label: "Captured Service Scope",
                  value: row.fundingSnapshot.serviceScope,
                },
                {
                  key: "references",
                  label: "Captured Source Activity References",
                  value: row.fundingSnapshot.eventIds.length,
                },
              ]}
            />
            {liveFunding &&
              pageRegistry.isVisible(
                "finance.fundingcase",
                w.displayContext,
              ) && (
                <WorkspaceLink
                  className="mt-4 inline-block text-sm text-primary hover:underline"
                  href={pageRegistry.build("finance.fundingHistory", {
                    case: liveFunding.publicId,
                  })}
                >
                  Open Current Funding History
                </WorkspaceLink>
              )}
          </FormSection>
        ) : (
          <EmptyState title="No Funding Work Linked" />
        ))}
      {section === "activity" && (
        <FormSection title="Supplied Claim Activity">
          <ClaimEvidenceForm
            row={row}
            onSaved={() =>
              router.replace(
                pageRegistry.build("finance.claimHistory", { claim: publicId }),
              )
            }
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Source Activity History">
          <SourceActivityHistory
            events={row.events}
            options={claimSourceEventOptions}
            timezone={w.facility.timezone}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
