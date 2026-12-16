"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  settlementFields,
  settlementEventFields,
  settlementEventOptions,
  settlementReviewFields,
  settlementReviewOptions,
  settlementComparison,
  type SettlementInput,
  type SettlementEventInput,
  type SettlementReviewInput,
  type SettlementView,
} from "@rikuj/care-contracts/settlement-view";
import { collectionOutcomeLabels } from "@rikuj/care-contracts/collection-view";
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
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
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
import { collectionStore } from "./collection-repository";
import {
  settlementStore,
  settlementRepository,
  settlementReviewNotes,
} from "./settlement-repository";
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceActivityHistory } from "./source-activity-history";
const helper = createColumnHelper<DataTableFeatures, SettlementView>();
const money = (value: string | undefined, currency: string) =>
  value === undefined ? "Not Supplied" : value + " " + currency;
function reviewLabel(row: SettlementView) {
  const review = row.reviews.at(-1);
  return review
    ? settlementReviewOptions.find(
        (option) => option.value === review.conclusion,
      )!.label
    : "Not Reviewed";
}
export function SettlementList({
  reconciliation = false,
}: {
  reconciliation?: boolean;
}) {
  const context = useLocalActionContext(),
    state = settlementStore.useValue();
  collectionStore.useValue();
  const w = useWorkspace(),
    rows = state.rows.filter((r) => inLocalScope(r, context));
  const columns = helper.columns([
    helper.accessor("sourceBatchReference", {
      header: "Source Reference",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.settlementDetail", {
            settlement: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("providerContext", {
      header: "Provider Or Custodian",
      enableGrouping: true,
    }),
    helper.accessor((row) => money(row.grossAmount, row.currency), {
      id: "gross",
      header: "Reported Gross",
      sortFn: (a, b) =>
        a.original.currency.localeCompare(b.original.currency) ||
        compareOptionalDecimalAmounts(
          a.original.grossAmount,
          b.original.grossAmount,
        ),
    }),
    helper.accessor((row) => money(row.feeAmount, row.currency), {
      id: "fees",
      header: "Reported Fees",
      sortFn: (a, b) =>
        a.original.currency.localeCompare(b.original.currency) ||
        compareOptionalDecimalAmounts(
          a.original.feeAmount,
          b.original.feeAmount,
        ),
    }),
    helper.accessor((row) => money(row.netAmount, row.currency), {
      id: "net",
      header: "Reported Net",
      sortFn: (a, b) =>
        a.original.currency.localeCompare(b.original.currency) ||
        compareOptionalDecimalAmounts(
          a.original.netAmount,
          b.original.netAmount,
        ),
    }),
    helper.accessor(
      (row) => {
        const diff = settlementComparison(row).netDifference;
        return diff === undefined
          ? "Not Established"
          : diff + " " + row.currency;
      },
      {
        id: "difference",
        header: "Reported Bank Less Net",
        sortFn: (a, b) =>
          a.original.currency.localeCompare(b.original.currency) ||
          compareOptionalDecimalAmounts(
            settlementComparison(a.original).netDifference,
            settlementComparison(b.original).netDifference,
          ),
      },
    ),
    helper.accessor(reviewLabel, {
      id: "review",
      header: "Latest Comparison Review",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => settlementReviewNotes(row).length, {
      id: "open",
      header: "Review Flags",
    }),
  ]);
  const key = reconciliation ? "finance.reconciliation" : "finance.settlement",
    { view, onViewChange } = useScopedTableView(
      key,
      [
        "sourceBatchReference",
        "providerContext",
        "gross",
        "fees",
        "net",
        "difference",
        "review",
        "open",
      ],
      ["review", "providerContext"],
    );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get(key).title}
        actions={
          pageRegistry.isVisible("finance.settlementNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.settlementNew")}>
                <ActionIcon intent="record" />
                Record Settlement Source
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Settlement Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Without Comparison Review"
          value={rows.filter((r) => r.reviews.length === 0).length}
          labelRows={2}
        />
        <MetricCard
          label="With Reversal Reports"
          value={
            rows.filter((r) => r.events.some((e) => e.kind === "bank_reversal"))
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
          `${row.sourceBatchReference} · ${row.providerContext} · ${row.currency}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          sourceBatchReference: "Source Reference",
          providerContext: "Provider Or Custodian",
          gross: "Reported Gross",
          fees: "Reported Fees",
          net: "Reported Net",
          difference: "Reported Bank Less Net",
          review: "Latest Comparison Review",
          open: "Review Flags",
        }}
      />
    </PageLayout>
  );
}
const initial: SettlementInput = {
  sourceBatchReference: "",
  referenceIssuer: "",
  providerContext: "",
  accountContext: "",
  periodContext: "",
  currency: "",
  grossAmount: "",
  feeAmount: "",
  netAmount: "",
  amountContext: "",
  associationBasis: "",
  collectionIds: [],
  sourceName: "",
  sourceTimingText: "",
  evidence: "",
};
export function SettlementNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    collections = collectionStore.useValue();
  const [values, setValues] = useState(initial),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof SettlementInput>(
    field: K,
    value: SettlementInput[K],
  ) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("finance.settlementNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="finance.settlementNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = settlementRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.settlementDetail", {
                settlement: row.publicId,
              }),
            );
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Settlement Source"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Batch Or Custody Source">
          <FormMultiSelection
            name="collections"
            label="Related Collection Reports"
            values={values.collectionIds}
            options={collections.collections
              .filter((row) => inLocalScope(row, context))
              .map((row) => ({
                value: row.publicId,
                label: "Reported " + row.reportedAmount + " " + row.currency,
              }))}
            onValuesChange={(value) => change("collectionIds", value)}
          />
          <ConfiguredFields
            fields={settlementFields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Settlement Source</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("finance.settlement")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
const initialEvent: SettlementEventInput = {
  kind: "bank_credit",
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
const initialReview: SettlementReviewInput = {
  conclusion: "unresolved",
  basisText: "",
  openWork: "",
  sourceName: "",
  sourceTimingText: "",
  evidence: "",
};
function ComparisonReviewForm({
  row,
  onSaved,
}: {
  row: SettlementView;
  onSaved?: () => void;
}) {
  const context = useLocalActionContext(),
    [values, setValues] = useState(initialReview),
    [basis, setBasis] = useState<{ events: number; reviews: number } | null>(
      null,
    ),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof SettlementReviewInput>(
    field: K,
    value: SettlementReviewInput[K],
  ) => {
    if (!dirty)
      setBasis({ events: row.events.length, reviews: row.reviews.length });
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setSaved(false);
    setKey(crypto.randomUUID());
  };
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          const saved = settlementRepository.review(
            row.publicId,
            basis?.events ?? row.events.length,
            basis?.reviews ?? row.reviews.length,
            values,
            context,
            key,
          );
          setBasis({
            events: saved.events.length,
            reviews: saved.reviews.length,
          });
          setValues(initialReview);
          clear();
          setDirty(false);
          setError("");
          setSaved(true);
          setKey(crypto.randomUUID());
          onSaved?.();
        } catch (e) {
          setError(validationMessage(e, "Unable To Save Comparison Review"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSelection
        name="conclusion"
        label="Comparison Review"
        value={values.conclusion}
        options={settlementReviewOptions}
        onValueChange={(value) =>
          change("conclusion", value as SettlementReviewInput["conclusion"])
        }
      />
      <ConfiguredFields
        fields={settlementReviewFields}
        values={values}
        onValueChange={change}
      />
      {saved && (
        <p role="status" className="text-sm text-primary">
          Comparison Review Saved
        </p>
      )}
      <FormActions>
        <Button type="submit">Save Comparison Review</Button>
        {error && <ReloadRecordButton onDiscard={() => clear()} />}
      </FormActions>
    </form>
  );
}
export function SettlementDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?:
    "overview" | "source" | "collections" | "history" | "activity" | "review";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = settlementStore.useValue(),
    router = useRouter();
  const collections = collectionStore.useValue();
  const pageKey =
    section === "overview"
      ? "finance.settlementDetail"
      : section === "source"
        ? "finance.settlementSource"
        : section === "collections"
          ? "finance.settlementCollections"
          : section === "history"
            ? "finance.settlementHistory"
            : section === "activity"
              ? "finance.settlementActivity"
              : "finance.settlementReview";
  const row = state.rows.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Settlement Not Found In This Workspace" />;
  const comparison = settlementComparison(row),
    notes = settlementReviewNotes(row);
  const history = () =>
    router.replace(
      pageRegistry.build("finance.settlementHistory", { settlement: publicId }),
    );
  const recording = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  const action =
    section === "overview"
      ? "finance.settlementReview"
      : "finance.settlementActivity";
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          !["activity", "review"].includes(section) &&
          pageRegistry.isVisible(action, w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build(action, { settlement: publicId })}
              >
                <ActionIcon intent="record" />

                {pageRegistry.get(action).title}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "review" &&
              action !== "finance.settlementReview" &&
              pageRegistry.isVisible(
                "finance.settlementReview",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.settlementReview", {
                      settlement: publicId,
                    })}
                  >
                    <ActionIcon intent="review" />
                    Record Comparison Review
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {section !== "activity" &&
              action !== "finance.settlementActivity" &&
              pageRegistry.isVisible(
                "finance.settlementActivity",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.settlementActivity", {
                      settlement: publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Bank Or Custody Evidence
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Settlement Information">
        <RecordFieldList
          fields={[
            {
              key: "reference",
              label: "Batch Or Custody Source",
              value: `${row.sourceBatchReference} · ${row.referenceIssuer}`,
            },
            {
              key: "provider",
              label: "Provider Or Cash Custodian",
              value: row.providerContext,
            },
            {
              key: "account",
              label: "Receiving Entity And Account",
              value: row.accountContext,
            },
            {
              key: "review",
              label: "Latest Comparison Review",
              value: reviewLabel(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Source Comparison">
            <RecordFieldList
              fields={[
                {
                  key: "gross",
                  label: "Reported Gross",
                  value: money(row.grossAmount, row.currency),
                },
                {
                  key: "fees",
                  label: "Reported Fees",
                  value: money(row.feeAmount, row.currency),
                },
                {
                  key: "net",
                  label: "Reported Net",
                  value: money(row.netAmount, row.currency),
                },
                {
                  key: "difference",
                  label: "Gross Less Fees",
                  value:
                    comparison.grossLessFees === undefined
                      ? "Not Established"
                      : money(comparison.grossLessFees, row.currency),
                },
                {
                  key: "receipts",
                  label: "Captured Collection Receipt Total",
                  value:
                    comparison.linkedReceiptTotal === undefined
                      ? "Not Established"
                      : money(comparison.linkedReceiptTotal, row.currency),
                },
                {
                  key: "bank",
                  label: "Reported Bank Less Net",
                  value:
                    comparison.netDifference === undefined
                      ? "Not Established"
                      : money(comparison.netDifference, row.currency),
                },
              ]}
            />
          </FormSection>
          <FormSection title="Evidence Review">
            {notes.length ? (
              <ul className="grid gap-2 text-sm">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm">No Current Source Comparison Warning</p>
            )}
          </FormSection>
        </>
      )}
      {section === "source" && (
        <FormSection title="Original Batch Source">
          <RecordFieldList
            fields={[
              ...settlementFields
                .filter((field) => row[field.key])
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
              { key: "recorded", label: "Recorded", value: recording(row) },
            ]}
          />
        </FormSection>
      )}
      {section === "collections" && (
        <FormSection title="Collection Context At Capture">
          {row.collectionSnapshots.length ? (
            row.collectionSnapshots.map((item) => {
              const current = collections.collections.find(
                (r) => r.publicId === item.publicId && inLocalScope(r, context),
              );
              return (
                <div
                  key={item.publicId}
                  className="mb-5 grid gap-3 border-b pb-5 last:mb-0 last:border-0 last:pb-0"
                >
                  {current &&
                  pageRegistry.isVisible(
                    "finance.collection",
                    w.displayContext,
                  ) ? (
                    <WorkspaceLink
                      className="font-medium text-primary hover:underline"
                      href={pageRegistry.build("finance.collection", {
                        collection: item.publicId,
                      })}
                    >
                      {current.purposeText}
                    </WorkspaceLink>
                  ) : (
                    <p className="font-medium">
                      Captured Collection · Live Account Unavailable
                    </p>
                  )}
                  <RecordFieldList
                    fields={[
                      {
                        key: "amount",
                        label: "Original Report At Capture",
                        value: money(item.reportedAmount, item.currency),
                      },
                      {
                        key: "outcome",
                        label: "Receipt Source At Capture",
                        value: item.receiptOutcome
                          ? (collectionOutcomeLabels[
                              item.receiptOutcome as keyof typeof collectionOutcomeLabels
                            ] ?? "Not Established")
                          : "Not Established",
                      },
                      {
                        key: "receipt",
                        label: "Receipt Amount At Capture",
                        value: money(
                          item.receiptAmount,
                          item.receiptCurrency ?? "Currency Not Supplied",
                        ),
                      },
                      {
                        key: "evidence",
                        label: "Receipt Evidence At Capture",
                        value: item.latestEvidenceId
                          ? "Source Evidence Recorded"
                          : "No Source Evidence Recorded",
                      },
                    ]}
                  />
                </div>
              );
            })
          ) : (
            <EmptyState title="No Local Collection Linked" />
          )}
        </FormSection>
      )}
      {section === "activity" && (
        <FormSection title="Bank Or Custody Evidence">
          <SourceActivityForm
            initialValue={initialEvent}
            eventCount={row.events.length}
            fieldDefinitions={settlementEventFields}
            options={settlementEventOptions}
            documents={[]}
            onSave={(input, basis, key) => {
              const saved = settlementRepository.evidence(
                row.publicId,
                basis,
                input,
                context,
                key,
              );
              history();
              return saved.events.length;
            }}
          />
        </FormSection>
      )}
      {section === "review" && (
        <FormSection title="Attributable Source Comparison">
          <ComparisonReviewForm row={row} onSaved={history} />
        </FormSection>
      )}
      {section === "history" && (
        <>
          <FormSection title="Bank And Custody History">
            <SourceActivityHistory
              events={row.events}
              options={settlementEventOptions}
              timezone={w.facility.timezone}
            />
          </FormSection>
          <FormSection title="Comparison Reviews">
            {row.reviews.length ? (
              row.reviews.map((review) => (
                <div
                  key={review.publicId}
                  className="mb-5 grid gap-3 border-b pb-5 last:mb-0 last:border-0 last:pb-0"
                >
                  <p className="font-medium">
                    {settlementReviewOptions.find(
                      (o) => o.value === review.conclusion,
                    )?.label ?? "Source Comparison Review"}
                  </p>
                  <RecordFieldList
                    fields={[
                      {
                        key: "basis",
                        label: "Source Comparison Basis",
                        value: review.basisText,
                      },
                      {
                        key: "open",
                        label: "Remaining Work Or Explanation Limits",
                        value: review.openWork,
                      },
                      {
                        key: "source",
                        label: "Review Source",
                        value: review.sourceName,
                      },
                      {
                        key: "timing",
                        label: "Source Timing",
                        value: review.sourceTimingText,
                      },
                      {
                        key: "evidence",
                        label: "Supporting Evidence",
                        value: review.evidence,
                      },
                      {
                        key: "recorded",
                        label: "Recorded",
                        value: recording(review),
                      },
                    ]}
                  />
                  <div className="grid gap-2 text-sm">
                    <p className="font-medium">
                      Bank And Custody Evidence At Review
                    </p>
                    {review.basedOnEventIds.length ? (
                      review.basedOnEventIds.map((id) => {
                        const event = row.events.find((e) => e.publicId === id);
                        return (
                          <p key={id}>
                            {event
                              ? `${settlementEventOptions.find((o) => o.value === event.kind)?.label ?? "Source Activity"} · ${event.sourceName} · ${event.sourceTimingText}`
                              : "Earlier Source Evidence Not Currently Available"}
                          </p>
                        );
                      })
                    ) : (
                      <p>None Recorded At Review</p>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <EmptyState title="No Comparison Review Recorded" />
            )}
          </FormSection>
        </>
      )}
    </PageLayout>
  );
}
