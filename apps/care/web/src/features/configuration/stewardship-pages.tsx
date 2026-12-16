"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  stewardshipFields,
  stewardshipPurposeOptions,
  stewardshipAccountOptions,
  stewardshipAccountFields,
  stewardshipReview,
  type StewardshipInput,
  type StewardshipView,
  type StewardshipAccountInput,
} from "@rikuj/care-contracts/stewardship-view";
import {
  sourceReviewLabels,
  sourceEvidenceFieldDefinitions,
  sourceEvidenceEntryLabel,
  sameSourceDocuments,
} from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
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
import { SourceAccountHistory } from "../local/source-account-history";
import { patientStore, patientRepository } from "../patients/local-repository";
import { documentStore } from "../documents/local-repository";
import { selectLocalSourceDocuments } from "../documents/source-selection";
import {
  stewardshipStore,
  stewardshipFor,
  stewardshipRepository,
} from "./stewardship-repository";
const href = (request: string) =>
  pageRegistry.build("admin.stewardshipDetail", { request });
const purposeLabel = (value: StewardshipView["purpose"]) =>
  stewardshipPurposeOptions.find((o) => o.value === value)!.label;
const accountLabel = (value: StewardshipAccountInput["kind"]) =>
  stewardshipAccountOptions.find((o) => o.value === value)!.label;
const helper = createColumnHelper<DataTableFeatures, StewardshipView>();
export function StewardshipList() {
  const context = useLocalActionContext(),
    state = stewardshipStore.useValue();
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Review Request",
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
    helper.accessor((r) => purposeLabel(r.purpose), {
      id: "purpose",
      header: "Purpose",
      enableGrouping: true,
    }),
    helper.accessor((r) => r.patientName ?? "Source Cohort Or Copy", {
      id: "subject",
      header: "Record Context",
    }),
    helper.accessor("custodianContext", { header: "Source Custodian" }),
    helper.accessor((r) => stewardshipReview(r).length, {
      id: "review",
      header: sourceReviewLabels.title,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "admin.stewardship",
    ["title", "purpose", "subject", "custodianContext", "review"],
    ["purpose"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("admin.stewardship").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("admin.stewardshipNew")}>
              <ActionIcon intent="review" />
              New Review Request
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Stewardship Reviews"
          value={stewardshipFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label={sourceReviewLabels.withFlags}
          value={
            stewardshipFor(state, context).filter(
              (row) => stewardshipReview(row).length > 0,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={stewardshipFor(state, context)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Review Request",
          purpose: "Purpose",
          subject: "Record Context",
          custodianContext: "Source Custodian",
          review: sourceReviewLabels.title,
        }}
      />
    </PageLayout>
  );
}
export function StewardshipNew() {
  const context = useLocalActionContext(),
    router = useRouter();
  patientStore.useValue();
  const sourceDocuments = documentStore.useValue();
  const [values, setValues] = useState<StewardshipInput>({
      purpose: "preservation_review",
      title: "",
      selectionContext: "",
      custodianContext: "",
      policyContext: "",
      periodContext: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
      documents: [],
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    change = (next: StewardshipInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  const documents = sourceDocuments.documents.filter(
    (d) =>
      d.organizationId === context.organizationId &&
      d.facilityId === context.facilityId &&
      d.patientId === values.patientId,
  );
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("admin.stewardshipNew").title} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = stewardshipRepository.record(values, context, key);
            clear();
            router.push(href(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Stewardship Review"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Review Scope">
          <FormSelection
            name="purpose"
            label="Review Purpose"
            value={values.purpose}
            options={stewardshipPurposeOptions}
            onValueChange={(v) =>
              change({ ...values, purpose: v as StewardshipInput["purpose"] })
            }
          />
          <FormSelection
            name="patientId"
            label="Patient Context"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "Source Cohort Or Copy" },
              ...patientRepository.list(context).map((p) => ({
                value: p.publicId,
                label: patientDisplayName(p),
              })),
            ]}
            onValueChange={(v) =>
              change({
                ...values,
                patientId: v === "none" ? undefined : v,
                documents: [],
              })
            }
          />
          {values.patientId && (
            <FormMultiSelection
              name="documents"
              label="Known Documents"
              values={values.documents.map((d) => d.publicId)}
              options={documents.map((d) => ({
                value: d.publicId,
                label: d.name + " · " + d.purpose,
              }))}
              onValuesChange={(ids) => {
                try {
                  change({
                    ...values,
                    documents: selectLocalSourceDocuments(
                      [...ids],
                      values.patientId!,
                      context,
                    ),
                  });
                } catch (e) {
                  setError(
                    validationMessage(e, "Unable To Select Source Documents"),
                  );
                }
              }}
            />
          )}
          <ConfiguredFields
            fields={stewardshipFields.filter(
              (f) =>
                (f.key !== "recipientContext" ||
                  values.purpose === "export_review") &&
                (f.key !== "environmentContext" ||
                  values.purpose === "recovery_review"),
            )}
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
          <Button type="submit">Save Review Request</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("admin.stewardship")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function StewardshipDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "selection" | "documents" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = stewardshipStore.useValue();
  documentStore.useValue();
  const row = stewardshipFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  if (!row)
    return <UnavailablePage title="Stewardship Review Is Unavailable" />;
  let changed = false;
  try {
    changed = Boolean(
      row.patientId &&
      !sameSourceDocuments(
        row.documents,
        selectLocalSourceDocuments(
          row.documents.map((d) => d.publicId),
          row.patientId,
          context,
        ),
      ),
    );
  } catch {
    changed = true;
  }
  const recorded = (value: { recordedAt: string; recordedBy: string }) => ({
    key: "recorded",
    label: "Recorded",
    value:
      formatInstant(value.recordedAt, w.facility.timezone) +
      " · " +
      (profiles.find((p) => p.id === value.recordedBy)?.name ??
        "Recording Account Unavailable"),
  });
  const initial: StewardshipAccountInput = {
    kind: "review",
    scopeText: "",
    responsibleContext: "",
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
                href={pageRegistry.build("admin.stewardshipActivity", {
                  request: publicId,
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
            pageKey="admin.stewardshipDetail"
            parameters={{ request: row.publicId }}
          />
        }
      />
      {(section === "overview" || section === "documents") && changed && (
        <p className="text-sm text-amber-800">
          Current Source Metadata Changed Or Is Unavailable; Original Selection
          Retained
        </p>
      )}
      {section === "overview" && (
        <FormSection title="Review Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Review Request", value: row.title },
              {
                key: "purpose",
                label: "Review Purpose",
                value: purposeLabel(row.purpose),
              },
              {
                key: "context",
                label: "Record Context At Selection",
                value: row.patientName ?? "Source Cohort Or Copy",
              },
              {
                key: "custodian",
                label: "Source Custodian",
                value: row.custodianContext,
              },
              {
                key: "documents",
                label: "Selected Document Copies",
                value: row.documents.length,
              },
              recorded(row),
            ]}
          />
        </FormSection>
      )}
      {section === "overview" &&
        (stewardshipReview(row).length > 0 || !row.events.length) && (
          <FormSection title={sourceReviewLabels.title}>
            <ul className="grid gap-2 text-sm">
              {stewardshipReview(row).map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
            {!row.events.length && (
              <p className="text-sm text-muted-foreground">
                No Source Account Recorded
              </p>
            )}
          </FormSection>
        )}
      {section === "selection" && (
        <>
          <FormSection title="Original Selection And Context">
            <RecordFieldList
              fields={[
                {
                  key: "purpose",
                  label: "Review Purpose",
                  value: purposeLabel(row.purpose),
                },
                {
                  key: "patient",
                  label: "Patient Context",
                  value: row.patientName ?? "Source Cohort Or Copy",
                },
                ...stewardshipFields
                  .filter((f) => row[f.key])
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: row[f.key],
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
      {section === "documents" && (
        <FormSection title="Documents At Selection">
          {!row.documents.length && (
            <p className="text-sm text-muted-foreground">
              No Individual Document Selected
            </p>
          )}
          {row.documents.map((d) => (
            <div className="grid gap-2" key={d.publicId}>
              <h3 className="font-medium">{d.name}</h3>
              <RecordFieldList
                fields={[
                  {
                    key: "purpose",
                    label: "Selected Purpose",
                    value: d.purpose,
                  },
                  {
                    key: "hash",
                    label: "Selected Source Fingerprint",
                    value: d.hash,
                  },
                ]}
              />
            </div>
          ))}
        </FormSection>
      )}
      {section === "history" && (
        <>
          <SourceAccountHistory
            entries={row.events}
            label={accountLabel}
            fields={(event) => [
              ...stewardshipAccountFields.map((f) => ({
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
          <FormSection title="Record Custodian Source Account">
            <SourceActivityForm
              initialValue={initial}
              eventCount={row.events.length}
              fieldDefinitions={stewardshipAccountFields}
              extraFields={sourceEvidenceFieldDefinitions}
              options={stewardshipAccountOptions}
              selections={[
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
                const count = stewardshipRepository.activity(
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
                  pageRegistry.build("admin.stewardshipHistory", {
                    request: publicId,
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
