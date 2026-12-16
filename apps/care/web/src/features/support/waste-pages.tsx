"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  wasteFields,
  wasteMeasurementFields,
  wasteActivityFields,
  wasteActivityOptions,
  wasteReceiptScopeOptions,
  wasteConsignmentAssociationOptions,
  wasteEvidenceSummary,
  wasteComparison,
  wasteComparisonLabel,
  type WasteHandoverInput,
  type WasteActivityInput,
  type WasteHandoverView,
} from "@rikuj/care-contracts/waste-view";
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
import { wasteStore, wasteFor, wasteRepository } from "./waste-repository";
const href = (id: string) =>
  pageRegistry.build("support.wasteHandover", { handover: id });
const quantityText = (value: string | undefined, unit: string | undefined) =>
  value === undefined
    ? "Not Recorded"
    : value + " · " + (unit ?? "Unit Not Recorded");
const reasonLabels = {
  basis_quantity_missing: "Handover Quantity Not Recorded",
  basis_unit_missing: "Handover Unit Not Recorded",
  no_observations: "Destination Receipt Not Recorded",
  quantity_missing: "Destination Quantity Not Recorded",
  unit_missing: "Destination Unit Not Recorded",
  unit_mismatch: "Different Source Units",
  precision: "Quantity Precision Needs Review",
} as const;
const helper = createColumnHelper<DataTableFeatures, WasteHandoverView>();
export function WasteList() {
  const context = useLocalActionContext(),
    state = wasteStore.useValue(),
    w = useWorkspace();
  const rows = wasteFor(state, context);
  const columns = helper.columns([
    helper.accessor("collectionReference", {
      header: "Collection Reference",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    helper.accessor("collectionPoint", {
      header: "Collection Point",
      enableGrouping: true,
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
    helper.accessor("operatorContext", {
      header: "Collecting Organisation",
      enableGrouping: true,
    }),
    helper.accessor((row) => wasteEvidenceSummary(row, "treatment_evidence"), {
      id: "treatment",
      header: "Treatment Evidence Association",
      enableGrouping: true,
    }),
    helper.accessor((row) => wasteComparisonLabel(wasteComparison(row).count), {
      id: "count",
      header: "Container Count Comparison",
    }),
    helper.accessor((row) => wasteComparisonLabel(wasteComparison(row).mass), {
      id: "mass",
      header: "Mass Comparison",
    }),
    helper.accessor((row) => wasteEvidenceSummary(row, "onward_evidence"), {
      id: "onward",
      header: "Onward Evidence Association",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        row.events.length
          ? wasteActivityOptions.find(
              (option) => option.value === row.events.at(-1)!.kind,
            )!.label
          : "Handover Reported",
      { id: "activity", header: "Latest Source Activity" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.waste",
    [
      "collectionReference",
      "collectionPoint",
      "operatorContext",
      "treatment",
      "count",
      "mass",
      "onward",
      "activity",
    ],
    ["collectionPoint", "operatorContext", "treatment", "onward"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.waste").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.waste" />}
        actions={
          pageRegistry.isVisible("support.wasteNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("support.wasteNew")}>
                <ActionIcon intent="record" />
                Record Handover
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Waste Handovers" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Quantity Difference"
          value={
            rows.filter((r) => {
              const c = wasteComparison(r);
              return [c.count, c.mass].some(
                (x) => x.direction !== undefined && x.direction !== 0,
              );
            }).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Destination Receipt"
          value={
            rows.filter(
              (r) =>
                !r.events.some(
                  (e) =>
                    e.kind === "destination_receipt" ||
                    e.kind === "receipt_update",
                ),
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.collectionPoint} · ${row.collectionReference ?? row.categoryContext}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          collectionReference: "Collection Reference",
          collectionPoint: "Collection Point",
          operatorContext: "Collecting Organisation",
          treatment: "Treatment Evidence Association",
          onward: "Onward Evidence Association",
          count: "Container Count Comparison",
          mass: "Mass Comparison",
          activity: "Latest Source Activity",
        }}
      />
    </PageLayout>
  );
}
export function WasteForm() {
  const context = useLocalActionContext(),
    router = useRouter();
  const [values, setValues] = useState<WasteHandoverInput>({
    categoryContext: "",
    collectionPoint: "",
    operatorContext: "",
    destinationContext: "",
    generatingPeriodContext: "",
    measurementContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof WasteHandoverInput>(
    name: K,
    value: WasteHandoverInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.wasteNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.wasteNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = wasteRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Waste Handover"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Handover Context">
          <ConfiguredFields
            fields={wasteFields}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
        </FormSection>
        <FormSection title="Reported Counts And Mass">
          <ConfiguredFields
            fields={wasteMeasurementFields}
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
            <WorkspaceLink href={pageRegistry.build("support.waste")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Handover</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function WasteDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "original" | "comparison" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = wasteStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const row = wasteFor(state, context).find((r) => r.publicId === publicId);
  const pageKey =
    section === "original"
      ? "support.wasteOriginal"
      : section === "comparison"
        ? "support.wasteComparison"
        : section === "history"
          ? "support.wasteHistory"
          : section === "activity"
            ? "support.wasteActivity"
            : "support.wasteHandover";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Waste Handover Not Found In This Workspace" />
    );
  const compared = wasteComparison(row),
    initialActivity: WasteActivityInput = {
      kind: "collection_ack",
      scopeText: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
      documentIds: [],
    };
  const observationLabel = (id: string) =>
    id === "original"
      ? "Original Handover Quantities"
      : (sourceEvidenceEntryLabel(
          row.events,
          id,
          (e) =>
            wasteActivityOptions.find((o) => o.value === e.kind)?.label ??
            "Source Account",
          w.facility.timezone,
        ) ?? "Earlier Quantity Observation Unavailable");
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible("support.wasteActivity", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.wasteActivity", {
                  handover: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Custody Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Handover Information">
            <RecordFieldList
              fields={[
                {
                  key: "collection",
                  label: "Collection Point",
                  value: row.collectionPoint,
                },
                {
                  key: "operator",
                  label: "Collecting Organisation",
                  value: row.operatorContext,
                },
                {
                  key: "destination",
                  label: "Original Reported Receiving Facility",
                  value: row.destinationContext,
                },
                {
                  key: "activity",
                  label: "Latest Source Activity",
                  value: row.events.length
                    ? (wasteActivityOptions.find(
                        (o) => o.value === row.events.at(-1)!.kind,
                      )?.label ?? "Source Activity")
                    : "Handover Reported",
                },
              ]}
            />
          </FormSection>
          <FormSection title="Treatment And Onward Evidence">
            <RecordFieldList
              fields={[
                {
                  key: "treatment",
                  label: "Treatment Evidence",
                  value: wasteEvidenceSummary(row, "treatment_evidence"),
                },
                {
                  key: "onward",
                  label: "Onward Disposal Evidence",
                  value: wasteEvidenceSummary(row, "onward_evidence"),
                },
              ]}
            />
          </FormSection>
        </>
      )}
      {section === "comparison" && (
        <>
          <div className="grid gap-5 md:grid-cols-2">
            {(["count", "mass"] as const).map((kind) => {
              const result = compared[kind];
              return (
                <FormSection
                  key={kind}
                  title={
                    kind === "count"
                      ? "Container Count Comparison"
                      : "Mass Comparison"
                  }
                >
                  <StatusBadge
                    tone={
                      result.direction && result.direction !== 0
                        ? "warning"
                        : "neutral"
                    }
                  >
                    {wasteComparisonLabel(result)}
                  </StatusBadge>
                  <RecordFieldList
                    fields={[
                      {
                        key: "handover",
                        label: "Handover Source",
                        value: quantityText(result.basisQuantity, result.unit),
                      },
                      {
                        key: "receipt",
                        label: "Comparable Destination Receipt",
                        value:
                          result.total === undefined
                            ? "Not Established"
                            : quantityText(result.total, result.unit),
                      },
                      {
                        key: "difference",
                        label: "Source Quantity Difference",
                        value:
                          result.difference === undefined
                            ? "Not Established"
                            : quantityText(result.difference, result.unit),
                      },
                      ...(result.scopeReason || result.reason
                        ? [
                            {
                              key: "reason",
                              label: "Comparison Basis",
                              value:
                                result.scopeReason ??
                                reasonLabels[result.reason!],
                            },
                          ]
                        : []),
                    ]}
                  />
                </FormSection>
              );
            })}
          </div>
        </>
      )}
      {section === "original" && (
        <FormSection title="Original Handover">
          <RecordFieldList
            fields={[
              ...wasteFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key] ?? "Not Recorded",
              })),
              ...wasteMeasurementFields.map((f) => ({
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
      {section === "history" && (
        <SourceAccountHistory
          entries={row.events}
          label={(kind) =>
            wasteActivityOptions.find((o) => o.value === kind)?.label ??
            "Source Activity"
          }
          fields={(e) => [
            {
              key: "entry",
              label: "Recorded Entry",
              value: String(row.events.indexOf(e) + 1),
            },
            ...wasteActivityFields
              .filter((f) => f.key === "scopeText" || e[f.key] !== undefined)
              .map((f) => ({
                key: f.key,
                label: f.label,
                value: e[f.key] ?? "Not Recorded",
              })),
            ...wasteMeasurementFields
              .filter((f) => e[f.key] !== undefined)
              .map((f) => ({
                key: f.key,
                label: f.label,
                value: e[f.key] ?? "Not Recorded",
              })),
            ...(e.receiptScope
              ? [
                  {
                    key: "receiptScope",
                    label: "Receipt Scope",
                    value:
                      wasteReceiptScopeOptions.find(
                        (o) => o.value === e.receiptScope,
                      )?.label ?? "Not Established",
                  },
                ]
              : []),
            ...(e.consignmentAssociation
              ? [
                  {
                    key: "association",
                    label: "Operator Evidence Consignment Association",
                    value:
                      wasteConsignmentAssociationOptions.find(
                        (o) => o.value === e.consignmentAssociation,
                      )?.label ?? "Not Established",
                  },
                ]
              : []),
            ...(e.previousEventId
              ? [
                  {
                    key: "previous",
                    label: "Earlier Quantity Observation",
                    value: observationLabel(e.previousEventId),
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
        <FormSection title="Record Custody Or Evidence Activity">
          <SourceActivityForm
            initialValue={initialActivity}
            eventCount={row.events.length}
            fieldDefinitions={[
              ...wasteActivityFields,
              ...wasteMeasurementFields,
            ]}
            extraFields={sourceEvidenceFieldDefinitions}
            selections={[
              {
                key: "consignmentAssociation",
                label: "Operator Evidence Consignment Association",
                options: wasteConsignmentAssociationOptions,
              },
              {
                key: "receiptScope",
                label: "Destination Receipt Scope",
                options: wasteReceiptScopeOptions,
              },
              {
                key: "previousEventId",
                label: "Earlier Quantity Observation",
                options: [
                  { value: "", label: "Not An Update" },
                  { value: "original", label: "Original Handover Quantities" },
                  ...row.events
                    .filter((e) =>
                      [
                        "destination_receipt",
                        "receipt_update",
                        "handover_update",
                      ].includes(e.kind),
                    )
                    .map((e) => ({
                      value: e.publicId,
                      label: observationLabel(e.publicId),
                    })),
                ],
              },
            ]}
            options={wasteActivityOptions}
            documents={[]}
            onSave={(input, expected, key) => {
              const saved = wasteRepository.activity(
                publicId,
                input,
                expected,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("support.wasteHistory", {
                  handover: publicId,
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
