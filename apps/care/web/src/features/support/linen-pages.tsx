"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  linenFields,
  linenActivityFields,
  linenActivityOptions,
  linenComparison,
  latestLinenReceipts,
  type LinenMovementInput,
  type LinenActivityInput,
  type LinenActivity,
  type LinenMovementView,
} from "@rikuj/care-contracts/linen-view";
import {
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormSection } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { MetricCard } from "@rikuj/ui/dashboard";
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
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { linenStore, linenFor, linenRepository } from "./linen-repository";
const href = (id: string) =>
  pageRegistry.build("support.linenMovement", { movement: id });
const quantityText = (value: string | undefined, unit: string | undefined) =>
  value === undefined
    ? "Quantity Not Recorded" + (unit ? " · " + unit : "")
    : value + " · " + (unit ?? "Unit Not Recorded");
const isQuantityObservation = (event: LinenActivity) =>
  ["receipt", "receipt_correction", "dispatch_correction"].includes(event.kind);
const historyFields = (event: LinenActivity) =>
  linenActivityFields.filter(
    (field) =>
      field.key === "scopeText" ||
      event[field.key] !== undefined ||
      (isQuantityObservation(event) &&
        ["quantity", "unitText", "quantityContext"].includes(field.key)),
  );
const helper = createColumnHelper<DataTableFeatures, LinenMovementView>();
export function LinenList() {
  const context = useLocalActionContext(),
    state = linenStore.useValue(),
    w = useWorkspace();
  const rows = linenFor(state, context);
  const columns = helper.columns([
    helper.accessor("itemDescription", {
      header: "Linen Item",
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
    helper.accessor("fromContext", {
      header: "Sending Place",
      enableGrouping: true,
    }),
    helper.accessor("toContext", {
      header: "Receiving Place",
      enableGrouping: true,
    }),
    helper.accessor((row) => linenComparison(row).label, {
      id: "comparison",
      header: "Quantity Comparison",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "Receipt Difference" ||
            getValue() === "Receipt Exceeds Dispatch"
              ? "warning"
              : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor(
      (row) =>
        row.events.length
          ? linenActivityOptions.find(
              (option) => option.value === row.events.at(-1)!.kind,
            )!.label
          : "Dispatch Reported",
      { id: "activity", header: "Latest Activity" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.linen",
    ["itemDescription", "fromContext", "toContext", "comparison", "activity"],
    ["fromContext", "toContext", "comparison"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.linen").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.linen" />}
        actions={
          pageRegistry.isVisible("support.linenNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("support.linenNew")}>
                <ActionIcon intent="record" />
                Record Dispatch
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Linen Movements" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Quantity Difference"
          value={
            rows.filter((r) => {
              const c = linenComparison(r);
              return c.difference !== undefined && c.difference !== "0";
            }).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Comparable Receipt Total"
          value={
            rows.filter((r) => linenComparison(r).received === undefined).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.itemDescription}
        view={view}
        onViewChange={onViewChange}
        labels={{
          itemDescription: "Linen Item",
          fromContext: "Sending Place",
          toContext: "Receiving Place",
          comparison: "Quantity Comparison",
          activity: "Latest Activity",
        }}
      />
    </PageLayout>
  );
}
export function LinenForm() {
  const context = useLocalActionContext(),
    router = useRouter();
  const [values, setValues] = useState<LinenMovementInput>({
    itemDescription: "",
    fromContext: "",
    toContext: "",
    conditionContext: "",
    quantityContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof LinenMovementInput>(
    name: K,
    value: LinenMovementInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.linenNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.linenNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = linenRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Linen Dispatch"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Dispatch Context">
          <ConfiguredFields
            fields={linenFields}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("support.linen")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Dispatch</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function LinenDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "dispatch" | "receipts" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = linenStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const row = linenFor(state, context).find((r) => r.publicId === publicId);
  const pageKey =
    section === "dispatch"
      ? "support.linenDispatch"
      : section === "receipts"
        ? "support.linenReceipts"
        : section === "history"
          ? "support.linenHistory"
          : section === "activity"
            ? "support.linenActivity"
            : "support.linenMovement";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Linen Movement Not Found In This Workspace" />
    );
  const compared = linenComparison(row),
    receipts = latestLinenReceipts(row),
    dispatch = [...row.events]
      .reverse()
      .find((e) => e.kind === "dispatch_correction"),
    quality = [...row.events]
      .reverse()
      .find((e) => e.kind === "quality_report");
  const observationLabel = (id: string) =>
    id === "original"
      ? "Original Dispatch Quantity"
      : (sourceEvidenceEntryLabel(
          row.events,
          id,
          (e) =>
            [
              linenActivityOptions.find((o) => o.value === e.kind)?.label,
              e.portionReference,
            ]
              .filter(Boolean)
              .join(" · "),
          w.facility.timezone,
        ) ?? "Earlier Quantity Observation Unavailable");
  const initialActivity: LinenActivityInput = {
    kind: "receipt",
    scopeText: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible("support.linenActivity", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.linenActivity", {
                  movement: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Movement Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Movement Information">
            <RecordFieldList
              fields={[
                {
                  key: "item",
                  label: "Linen Item",
                  value: row.itemDescription,
                },
                {
                  key: "comparison",
                  label: "Quantity Comparison",
                  value: (
                    <StatusBadge
                      tone={
                        compared.difference !== undefined &&
                        compared.difference !== "0"
                          ? "warning"
                          : "neutral"
                      }
                    >
                      {compared.label}
                    </StatusBadge>
                  ),
                },
                {
                  key: "from",
                  label: "Original Sending Place",
                  value: row.fromContext,
                },
                {
                  key: "to",
                  label: "Original Receiving Place",
                  value: row.toContext,
                },
              ]}
            />
          </FormSection>
          <FormSection title="Current Source Quantity Comparison">
            <RecordFieldList
              fields={[
                {
                  key: "dispatch",
                  label: "Dispatch Basis",
                  value: quantityText(compared.dispatch, compared.unit),
                },
                {
                  key: "receipt",
                  label: "Comparable Receipt Total",
                  value:
                    compared.received === undefined
                      ? "Not Established"
                      : quantityText(compared.received, compared.unit),
                },
                {
                  key: "difference",
                  label: "Quantity Difference",
                  value:
                    compared.difference === undefined
                      ? "Not Established"
                      : quantityText(compared.difference, compared.unit),
                },
                {
                  key: "basis",
                  label: "Dispatch Source",
                  value: dispatch
                    ? observationLabel(dispatch.publicId)
                    : "Original Dispatch Report",
                },
                ...(compared.reason
                  ? [
                      {
                        key: "reason",
                        label: "Comparison Basis",
                        value: compared.reason,
                      },
                    ]
                  : []),
              ]}
            />
          </FormSection>
          {quality && (
            <FormSection title="Reported Quality Concern">
              <p className="whitespace-pre-wrap text-sm">{quality.scopeText}</p>
            </FormSection>
          )}
        </>
      )}
      {section === "dispatch" && (
        <FormSection title="Original Dispatch">
          <RecordFieldList
            fields={[
              ...linenFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key] ?? "Not Recorded",
              })),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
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
        </FormSection>
      )}
      {section === "receipts" && (
        <SourceAccountHistory
          entries={receipts}
          label={(kind) =>
            linenActivityOptions.find((o) => o.value === kind)?.label ??
            "Receipt Account"
          }
          fields={(e) => [
            {
              key: "entry",
              label: "Recorded Entry",
              value: String(row.events.indexOf(e) + 1),
            },
            ...historyFields(e).map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key] ?? "Not Recorded",
            })),
            ...sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key],
            })),
          ]}
        />
      )}
      {section === "history" && (
        <SourceAccountHistory
          entries={row.events}
          label={(kind) =>
            linenActivityOptions.find((o) => o.value === kind)?.label ??
            "Source Activity"
          }
          fields={(e) => [
            {
              key: "entry",
              label: "Recorded Entry",
              value: String(row.events.indexOf(e) + 1),
            },
            ...historyFields(e).map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key] ?? "Not Recorded",
            })),
            ...(e.previousEventId
              ? [
                  {
                    key: "prior",
                    label: "Corrected Observation",
                    value: observationLabel(e.previousEventId),
                  },
                ]
              : []),
            ...(isQuantityObservation(e)
              ? [
                  {
                    key: "basis",
                    label: "Quantity Observation",
                    value:
                      receipts.some((r) => r.publicId === e.publicId) ||
                      dispatch?.publicId === e.publicId
                        ? "Current Source Basis"
                        : "Earlier Source Basis",
                  },
                ]
              : []),
            ...sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key],
            })),
          ]}
        />
      )}
      {section === "activity" && (
        <FormSection title="Record Movement Activity">
          <SourceActivityForm
            initialValue={initialActivity}
            eventCount={row.events.length}
            fieldDefinitions={linenActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            selections={[
              {
                key: "previousEventId",
                label: "Quantity Observation Being Corrected",
                options: [
                  { value: "", label: "Not A Correction" },
                  { value: "original", label: "Original Dispatch Quantity" },
                  ...row.events
                    .filter((e) => isQuantityObservation(e))
                    .map((e) => ({
                      value: e.publicId,
                      label: observationLabel(e.publicId),
                    })),
                ],
              },
            ]}
            options={linenActivityOptions}
            documents={[]}
            onSave={(input, expected, key) => {
              const saved = linenRepository.activity(
                publicId,
                input,
                expected,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("support.linenHistory", {
                  movement: publicId,
                }),
              );
              return saved.events.length;
            }}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
