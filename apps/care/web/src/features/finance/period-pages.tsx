"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  periodReviewFields,
  periodAccountFields,
  periodAccountOptions,
  periodPositionComparison,
  type PeriodReviewInput,
  type PeriodAccountInput,
  type PeriodReviewView,
  type PeriodReviewVersion,
} from "@rikuj/care-contracts/period-review-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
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
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { inLocalScope } from "../local/action-context";
import { settlementStore } from "./settlement-repository";
import {
  periodReviewStore,
  periodReviewsFor,
  periodSources,
  periodReviewRepository,
} from "./period-repository";
const path = (id: string) =>
  pageRegistry.build("finance.period", { period: id });
const accountLabel = (kind: PeriodAccountInput["kind"]) =>
  periodAccountOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, PeriodReviewView>();
function comparisonLabel(value: PeriodReviewVersion) {
  const result = periodPositionComparison(value);
  return result.kind === "unknown"
    ? "Source Positions Incomplete"
    : result.kind === "precision"
      ? "Outside Supported Calculation Precision"
      : "Source Position Difference: " +
        result.difference +
        " " +
        value.currency;
}
export function PeriodReviewList() {
  const context = useLocalActionContext(),
    state = periodReviewStore.useValue();
  const w = useWorkspace(),
    rows = periodReviewsFor(state, context).filter(
      (r) => r.versions.length > 0,
    );
  const comparisons = rows.map((r) =>
    periodPositionComparison(r.versions.at(-1)!),
  );
  const columns = helper.columns([
    helper.accessor((r) => r.versions.at(-1)!.title, {
      id: "title",
      header: "Period Review",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={path(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((r) => r.versions.at(-1)!.entityAccountContext, {
      id: "scope",
      header: "Entity And Account",
      enableGrouping: true,
    }),
    helper.accessor((r) => r.versions.at(-1)!.periodContext, {
      id: "period",
      header: "Source Period",
    }),
    helper.accessor((r) => r.versions.at(-1)!.currency, {
      id: "currency",
      header: "Currency",
      enableGrouping: true,
    }),
    helper.accessor((r) => comparisonLabel(r.versions.at(-1)!), {
      id: "comparison",
      header: "Source Position Comparison",
    }),
    helper.accessor(
      (r) => {
        const event = r.events
          .filter((e) => e.snapshotVersion === r.versions.at(-1)!.version)
          .at(-1);
        return event
          ? accountLabel(event.kind)
          : "Not Recorded For This Snapshot";
      },
      { id: "account", header: "Latest Source Account", enableGrouping: true },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.periodList",
    ["title", "scope", "period", "currency", "comparison", "account"],
    ["currency", "account", "scope"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.periodList").title}
        actions={
          pageRegistry.isVisible("finance.periodNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.periodNew")}>
                <ActionIcon intent="review" />
                New Period Review
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Period Review Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Uncalculated Positions"
          value={comparisons.filter((r) => r.kind !== "comparable").length}
          labelRows={2}
        />
        <MetricCard
          label="With Position Difference"
          value={
            comparisons.filter(
              (r) =>
                r.kind === "comparable" &&
                compareDecimalAmounts(r.difference, "0") !== 0,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.versions.at(-1)!.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Period Review",
          scope: "Entity And Account",
          period: "Source Period",
          currency: "Currency",
          comparison: "Source Position Comparison",
          account: "Latest Source Account",
        }}
      />
    </PageLayout>
  );
}
export function PeriodReviewEditor({ publicId }: { publicId?: string }) {
  const context = useLocalActionContext(),
    state = periodReviewStore.useValue();
  settlementStore.useValue();
  const row = publicId
    ? periodReviewsFor(state, context).find((r) => r.publicId === publicId)
    : undefined;
  if (publicId && !row)
    return <UnavailablePage title="Period Review Is Unavailable" />;
  return <PeriodForm key={publicId ?? "new"} current={row} />;
}
function PeriodForm({ current }: { current?: PeriodReviewView }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    source = settlementStore.useValue(),
    latest = current?.versions.at(-1);
  const [values, setValues] = useState<PeriodReviewInput>(() =>
    latest
      ? { ...latest, changeReason: "" }
      : {
          title: "",
          entityAccountContext: "",
          periodContext: "",
          currency: "INR",
          positionBasis: "",
          unresolvedContext: "",
          settlementIds: [],
          expectedSourceStamp: "[]",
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
    change = (next: PeriodReviewInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(current ? "finance.periodEdit" : "finance.periodNew")
            .title
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const {
              title,
              entityAccountContext,
              periodContext,
              fromDate,
              throughDate,
              currency,
              openingPosition,
              netMovement,
              closingPosition,
              positionBasis,
              unresolvedContext,
              changeReason,
              settlementIds,
              expectedSourceStamp,
              sourceName,
              sourceTimingText,
              evidence,
            } = values;
            const row = periodReviewRepository.record(
              {
                title,
                entityAccountContext,
                periodContext,
                fromDate,
                throughDate,
                currency,
                openingPosition,
                netMovement,
                closingPosition,
                positionBasis,
                unresolvedContext,
                changeReason,
                settlementIds,
                expectedSourceStamp,
                sourceName,
                sourceTimingText,
                evidence,
              },
              context,
              key,
              current
                ? { id: current.publicId, expectedVersion: version }
                : undefined,
            );
            clear();
            router.push(path(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Period Review"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Source Position Snapshot">
          <ConfiguredFields
            fields={periodReviewFields.filter(
              (f) => current || f.key !== "changeReason",
            )}
            values={Object.fromEntries(
              periodReviewFields.map((f) => [f.key, values[f.key] ?? ""]),
            )}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Supporting Settlement Sources">
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              try {
                const sources = periodSources(values.settlementIds, context);
                change({ ...values, expectedSourceStamp: sources.stamp });
              } catch (e) {
                setError(
                  validationMessage(e, "Unable To Refresh Source Basis"),
                );
              }
            }}
          >
            Refresh Selected Source Basis
          </Button>
          <FormMultiSelection
            name="settlementIds"
            label="Scoped Settlement Sources"
            values={values.settlementIds}
            options={source.rows
              .filter((r) => inLocalScope(r, context))
              .map((r) => ({
                value: r.publicId,
                label:
                  r.sourceBatchReference +
                  " — " +
                  r.providerContext +
                  " · " +
                  r.currency,
              }))}
            onValuesChange={(ids) => {
              try {
                const selected = periodSources(ids, context);
                change({
                  ...values,
                  settlementIds: ids,
                  expectedSourceStamp: selected.stamp,
                });
              } catch (e) {
                setError(validationMessage(e, "Unable To Select Sources"));
              }
            }}
          />
        </FormSection>
        <FormSection title="Source Attribution">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Review Snapshot</Button>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                current
                  ? path(current.publicId)
                  : pageRegistry.build("finance.periodList")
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
function PositionSnapshot({ value }: { value: PeriodReviewVersion }) {
  const w = useWorkspace(),
    result = periodPositionComparison(value);
  return (
    <FormSection title={"Review Snapshot " + value.version}>
      <RecordFieldList
        fields={[
          ...periodReviewFields
            .filter((f) => f.key !== "title")
            .map((f) => ({
              key: f.key,
              label: f.label,
              value: value[f.key] ?? "Not Supplied",
            })),
          ...sourceEvidenceFieldDefinitions.map((f) => ({
            key: f.key,
            label: f.label,
            value: value[f.key],
          })),
          {
            key: "recorded",
            label: "Recorded",
            value:
              formatInstant(value.recordedAt, w.facility.timezone) +
              " · " +
              (profiles.find((p) => p.id === value.recordedBy)?.name ??
                "Recording Account Unavailable"),
          },
        ]}
      />
      <RecordFieldList
        fields={[
          {
            key: "comparison",
            label: "Exact Source Position Comparison",
            value: comparisonLabel(value),
          },
          ...(result.kind === "comparable"
            ? [
                {
                  key: "expected",
                  label: "Opening Plus Net Movement",
                  value: result.expectedClosing + " " + value.currency,
                },
              ]
            : []),
        ]}
      />
      {value.settlementSnapshots.length > 0 && (
        <ul className="grid gap-3 text-sm">
          {value.settlementSnapshots.map((source) => (
            <li key={source.publicId}>
              <WorkspaceLink
                className="text-primary hover:underline"
                href={pageRegistry.build("finance.settlementDetail", {
                  settlement: source.publicId,
                })}
              >
                {source.sourceBatchReference} — Current Source History
              </WorkspaceLink>
              <p className="mt-1 text-muted-foreground">
                Captured Basis: {source.events.length} Source Accounts ·{" "}
                {source.reviews.length} Review Accounts · {source.currency}
              </p>
            </li>
          ))}
        </ul>
      )}
    </FormSection>
  );
}
export function PeriodReviewDetail({
  publicId,
  section = "snapshot",
}: {
  publicId: string;
  section?: "snapshot" | "accounts" | "capture" | "versions";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = periodReviewStore.useValue(),
    router = useRouter();
  const pageKey =
    section === "snapshot"
      ? "finance.period"
      : section === "accounts"
        ? "finance.periodAccounts"
        : section === "versions"
          ? "finance.periodHistory"
          : "finance.periodAccountNew";
  settlementStore.useValue();
  const row = periodReviewsFor(state, context).find(
      (r) => r.publicId === publicId,
    ),
    latest = row?.versions.at(-1);
  if (!row || !latest || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Period Review Not Found In This Workspace" />
    );
  let changed = false;
  try {
    changed =
      periodSources(latest.settlementIds, context).stamp !==
      latest.expectedSourceStamp;
  } catch {
    changed = true;
  }

  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={row.publicId}
        actions={
          section !== "capture" &&
          pageRegistry.isVisible(
            "finance.periodAccountNew",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.periodAccountNew", {
                  period: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          pageRegistry.isVisible("finance.periodEdit", w.displayContext) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.periodEdit", {
                  period: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Snapshot
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Period Information">
        <RecordFieldList
          fields={[
            { key: "title", label: "Period Review", value: latest.title },
            {
              key: "scope",
              label: "Entity And Account",
              value: latest.entityAccountContext,
            },
            {
              key: "version",
              label: "Current Snapshot",
              value: latest.version,
            },
            {
              key: "comparison",
              label: "Source Position Comparison",
              value: comparisonLabel(latest),
            },
          ]}
        />
      </FormSection>
      {changed && (
        <p className="text-sm text-amber-800">
          Supporting Settlement Sources Changed Since This Snapshot
        </p>
      )}
      {section === "snapshot" && (
        <>
          <PositionSnapshot value={latest} />
        </>
      )}
      {section === "accounts" && (
        <div className="grid gap-5">
          {row.events.length ? (
            [...row.events].reverse().map((event) => (
              <FormSection
                key={event.publicId}
                title={accountLabel(event.kind)}
              >
                <RecordFieldList
                  fields={[
                    {
                      key: "basis",
                      label: "Exact Snapshot Basis",
                      value: "Review Snapshot " + event.snapshotVersion,
                    },
                    ...periodAccountFields.map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: event[f.key],
                    })),
                    ...sourceEvidenceFieldDefinitions.map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: event[f.key],
                    })),
                    {
                      key: "recorded",
                      label: "Recorded",
                      value:
                        formatInstant(event.recordedAt, w.facility.timezone) +
                        " · " +
                        (profiles.find((p) => p.id === event.recordedBy)
                          ?.name ?? "Recording Account Unavailable"),
                    },
                  ]}
                />
              </FormSection>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Source Review Account Recorded
            </p>
          )}
        </div>
      )}
      {section === "capture" && (
        <PeriodAccountCapture
          key={row.publicId}
          row={row}
          onSaved={() =>
            router.replace(
              pageRegistry.build("finance.periodAccounts", {
                period: publicId,
              }),
            )
          }
        />
      )}
      {section === "versions" && (
        <div className="grid gap-5">
          {[...row.versions].reverse().map((value) => (
            <PositionSnapshot key={value.version} value={value} />
          ))}
        </div>
      )}
    </PageLayout>
  );
}

function PeriodAccountCapture({
  row,
  onSaved,
}: {
  row: PeriodReviewView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext();
  const [version] = useState(row.versions.at(-1)!.version);
  const initial: PeriodAccountInput = {
    kind: "review",
    scopeText: "",
    responsibleContext: "",
    remainingWork: "",
    authorityContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <FormSection title={"Record Source Account For Snapshot " + version}>
      <SourceActivityForm
        initialValue={initial}
        eventCount={row.events.length}
        fieldDefinitions={periodAccountFields}
        extraFields={sourceEvidenceFieldDefinitions}
        options={periodAccountOptions}
        documents={[]}
        onSave={(input, expected, key) => {
          const saved = periodReviewRepository.activity(
            row.publicId,
            input,
            version,
            expected,
            context,
            key,
          );
          onSaved();
          return saved.events.length;
        }}
      />
    </FormSection>
  );
}
