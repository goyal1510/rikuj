"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { ClaimSourceLinks } from "./claim-source-links";
import {
  blankSourceFinancialObservation,
  sourceFinancialObservationFields,
} from "@rikuj/care-contracts/source-financial-observation-view";
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceActivityHistory } from "./source-activity-history";
import { SourceDocumentLinks } from "../documents/source-document-links";
import { useRouter } from "next/navigation";
import {
  fundingCaseEventOptions,
  fundingCaseProgress,
  type FundingCaseView,
  type FundingCaseInput,
  type FundingCaseEventInput,
} from "@rikuj/care-contracts/funding-case-view";
import { sourceEvidenceFieldDefinitions as sourceFields } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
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
import { fundingIntakeStore } from "./funding-intake-repository";
import {
  fundingCaseStore,
  fundingCaseRepository,
  fundingCaseReview,
} from "./funding-case-repository";
const fields = [
  { key: "purpose", label: "Work Purpose", mode: "text" },
  { key: "routeText", label: "Funding Route As Supplied", mode: "text" },
  { key: "serviceScope", label: "Care Or Service Scope", mode: "area" },
  {
    key: "coordinatingParty",
    label: "Payer Scheme Employer Or Source Context",
    mode: "text",
  },
  { key: "sourceFrom", label: "Requested Service Period From", mode: "date" },
  {
    key: "sourceThrough",
    label: "Requested Service Period Through",
    mode: "date",
  },
  {
    key: "periodContext",
    label: "Service Period Or Uncertainty",
    mode: "area",
  },
  {
    key: "coordinationContext",
    label: "Next Administrative Work And Responsible Team",
    mode: "area",
  },
] as const;
const helper = createColumnHelper<DataTableFeatures, FundingCaseView>();
export function FundingCaseList() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = fundingCaseStore.useValue(),
    patients = patientStore.useValue();
  fundingIntakeStore.useValue();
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
      { id: "patient", header: "Patient" },
    ),
    helper.accessor("purpose", {
      header: "Purpose",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.fundingcase", {
            case: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("routeText", {
      header: "Funding Route",
      enableGrouping: true,
    }),
    helper.accessor("coordinatingParty", {
      header: "Payer Or Source Context",
      enableGrouping: true,
    }),
    helper.accessor(fundingCaseProgress, {
      id: "progress",
      header: "Latest Source Activity",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => fundingCaseReview(row).length, {
      id: "review",
      header: "Source Review",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.funding",
    [
      "patient",
      "purpose",
      "routeText",
      "coordinatingParty",
      "progress",
      "review",
    ],
    ["routeText", "progress", "coordinatingParty"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.funding").title}
        actions={
          w.displayContext.capabilities.has("care.coverage.coordinate") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.fundingNew")}>
                <ActionIcon intent="create" />
                New Funding Work
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Funding Work Accounts"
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
          label="Without Source Decision"
          value={
            rows.filter((r) => !r.events.some((e) => e.kind === "decision"))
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
          `${row.purpose} · ${patientDisplayName(patientInScope(patients.patients, row.patientId, context) ?? {})}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          purpose: "Purpose",
          routeText: "Funding Route",
          coordinatingParty: "Payer Or Source Context",
          progress: "Latest Source Activity",
          review: "Source Review",
        }}
      />
    </PageLayout>
  );
}
export function FundingCaseNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue(),
    arrangements = fundingIntakeStore.useValue(),
    docs = documentStore.useValue();
  const [values, setValues] = useState<FundingCaseInput>({
    patientId: "",
    purpose: "",
    routeText: "",
    serviceScope: "",
    coordinatingParty: "",
    sourceFrom: "",
    sourceThrough: "",
    periodContext: "",
    coordinationContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof FundingCaseInput>(
    field: K,
    value: FundingCaseInput[K],
  ) => {
    setValues({
      ...values,
      [field]: value,
      ...(field === "patientId"
        ? {
            documentIds: [],
            arrangementId: undefined,
            arrangementVersion: undefined,
          }
        : {}),
    });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const arrangementChoices = arrangements.arrangements
    .filter(
      (row) => row.patientId === values.patientId && inLocalScope(row, context),
    )
    .flatMap((row) =>
      row.versions.map((version) => ({
        value: row.publicId + ":" + version.version,
        label: version.data.name + " · Version " + version.version,
        arrangementId: row.publicId,
        version: version.version,
      })),
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("finance.fundingNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="finance.fundingNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = fundingCaseRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.fundingcase", { case: row.publicId }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Funding Work"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Patient And Source Arrangement">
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
            name="arrangement"
            label="Supplied Arrangement Version"
            value={
              values.arrangementId
                ? values.arrangementId + ":" + values.arrangementVersion
                : "none"
            }
            options={[
              { value: "none", label: "Not Linked To A Local Arrangement" },
              ...arrangementChoices,
            ]}
            onValueChange={(value) => {
              const choice = arrangementChoices.find(
                (choice) => choice.value === value,
              );
              setValues({
                ...values,
                arrangementId: choice?.arrangementId,
                arrangementVersion: choice?.version,
              });
              setDirty(true);
              setError("");
              setKey(crypto.randomUUID());
            }}
          />
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormSection title="Source And Documents">
          <ConfiguredFields
            fields={sourceFields}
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
          <Button type="submit">Save Funding Work</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("finance.funding")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function FundingEvidenceForm({
  row,
  onSaved,
}: {
  row: FundingCaseView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext(),
    docs = documentStore.useValue();
  const initialValue: FundingCaseEventInput = {
    ...blankSourceFinancialObservation(),
    kind: "query",
  };
  return (
    <SourceActivityForm
      initialValue={initialValue}
      eventCount={row.events.length}
      fieldDefinitions={sourceFinancialObservationFields}
      options={fundingCaseEventOptions}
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
        const saved = fundingCaseRepository.evidence(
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
export function FundingCaseDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?:
    "overview" | "source" | "arrangement" | "claims" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = fundingCaseStore.useValue(),
    patients = patientStore.useValue(),
    router = useRouter();
  fundingIntakeStore.useValue();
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
      ? "finance.fundingcase"
      : section === "source"
        ? "finance.fundingSource"
        : section === "arrangement"
          ? "finance.fundingArrangement"
          : section === "claims"
            ? "finance.fundingClaims"
            : section === "history"
              ? "finance.fundingHistory"
              : "finance.fundingActivity";
  if (!row || !patient || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Funding Work Not Found In This Workspace" />;
  const review = fundingCaseReview(row);
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "finance.fundingActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.fundingActivity", {
                  case: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          pageRegistry.isVisible("patient.funding", w.displayContext) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.funding", {
                  patient: row.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Patient Arrangements
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Funding Work Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            { key: "purpose", label: "Work Purpose", value: row.purpose },
            {
              key: "route",
              label: "Funding Route As Supplied",
              value: row.routeText,
            },
            {
              key: "activity",
              label: "Latest Source Activity",
              value: fundingCaseProgress(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Work Scope">
            <RecordFieldList
              fields={[
                {
                  key: "party",
                  label: "Payer Scheme Employer Or Source",
                  value: row.coordinatingParty,
                },
                {
                  key: "service",
                  label: "Care Or Service Scope",
                  value: row.serviceScope,
                },
                {
                  key: "period",
                  label: "Service Period Or Uncertainty",
                  value: row.periodContext,
                },
                {
                  key: "next",
                  label: "Next Administrative Work And Team",
                  value: row.coordinationContext,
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
        <FormSection title="Original Work Scope">
          <RecordFieldList
            fields={[
              ...[...fields, ...sourceFields]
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
      {section === "arrangement" &&
        (row.arrangementSnapshot ? (
          <FormSection title="Arrangement At Capture">
            <RecordFieldList
              fields={[
                {
                  key: "name",
                  label: "Captured Arrangement",
                  value: row.arrangementSnapshot.name,
                },
                {
                  key: "version",
                  label: "Captured Version",
                  value: row.arrangementSnapshot.version,
                },
                {
                  key: "type",
                  label: "Arrangement Type As Supplied",
                  value: row.arrangementSnapshot.arrangementTypeText,
                },
                {
                  key: "policy",
                  label: "Policy Or Scheme Reference",
                  value:
                    row.arrangementSnapshot.policyReference ?? "Not Supplied",
                },
                {
                  key: "member",
                  label: "Member Or Beneficiary Reference",
                  value:
                    row.arrangementSnapshot.memberReference ?? "Not Supplied",
                },
              ]}
            />
          </FormSection>
        ) : (
          <EmptyState title="No Arrangement Version Linked" />
        ))}
      {section === "claims" && (
        <ClaimSourceLinks
          fundingCaseId={row.publicId}
          expectedPatientId={row.patientId}
          showEmpty
        />
      )}
      {section === "activity" && (
        <FormSection title="Supplied Activity">
          <FundingEvidenceForm
            row={row}
            onSaved={() =>
              router.replace(
                pageRegistry.build("finance.fundingHistory", {
                  case: publicId,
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
            options={fundingCaseEventOptions}
            timezone={w.facility.timezone}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
