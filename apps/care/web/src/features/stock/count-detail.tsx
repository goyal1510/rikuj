"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import {
  stockCountFields,
  stockMovementLabel,
  type StockCountView,
} from "@rikuj/care-contracts/stock-view";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { pageRegistry } from "../../config/navigation";
import { stockStore } from "./local-repository";
import { stockCountStore, countDifference } from "./count-repository";
export function StockCountDetail({
  publicId,
  section = "count",
}: {
  publicId: string;
  section?: "count" | "history";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = stockCountStore.useValue(),
    stock = stockStore.useValue();
  const row = state.counts.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const pageKey =
    section === "count" ? "stock.countDetail" : "stock.countHistory";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Stock Count Not Available In This Workspace" />
    );
  const holding = stock.holdings.find(
    (r) => r.publicId === row.holdingId && inLocalScope(r, context),
  );
  const related = state.counts.filter(
    (r) => r.holdingId === row.holdingId && inLocalScope(r, context),
  );
  const previous = related.find((r) => r.publicId === row.correctionOf),
    corrections = related.filter((r) => r.correctionOf === row.publicId);
  const countLink = (r: StockCountView) => (
    <WorkspaceLink
      className="font-medium text-primary hover:underline"
      href={pageRegistry.build("stock.countDetail", { count: r.publicId })}
    >
      {formatRecordedLabel(
        `${r.countedQuantity} ${r.countedUnit}`,
        r.recordedAt,
        w.facility.timezone,
      )}
    </WorkspaceLink>
  );
  const recorded = (r: StockCountView) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          holding &&
          !corrections.length &&
          pageRegistry.isVisible("stock.countCorrection", w.displayContext) ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("stock.countCorrection", {
                  count: publicId,
                })}
              >
                <ActionIcon intent="correction" />
                Correct Count Evidence
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          holding && pageRegistry.isVisible("stock.batch", w.displayContext) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("stock.holdingCounts", {
                  batch: holding.publicId,
                })}
              >
                <ActionIcon intent="history" />
                Holding Counts
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Count Information">
        <RecordFieldList
          fields={[
            {
              key: "product",
              label: "Current Holding Context",
              value: holding
                ? `${holding.productDescription} · ${holding.locationText}`
                : "Holding Not Currently Available",
            },
            {
              key: "count",
              label: "Source Count",
              value: `${row.countedQuantity} ${row.countedUnit}`,
            },
            {
              key: "basis",
              label: "Recorded Balance At Capture",
              value: `${row.comparison.quantity ?? "Not Calculated"} ${row.comparison.unitText}`,
            },
            {
              key: "difference",
              label: "Count Less Captured Balance",
              value: countDifference(row).label,
            },
          ]}
        />
      </FormSection>
      {section === "count" ? (
        <>
          <FormSection title="Source Count Evidence">
            <RecordFieldList
              fields={[
                ...stockCountFields
                  .filter(
                    (f) => !["countedQuantity", "countedUnit"].includes(f.key),
                  )
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: row[f.key],
                  })),
                { key: "recorded", label: "Recorded", value: recorded(row) },
              ]}
            />
          </FormSection>
          <FormSection title="Captured Comparison Basis">
            <RecordFieldList
              fields={[
                {
                  key: "opening",
                  label: "Opening Quantity In Basis",
                  value: `${row.comparison.openingQuantity} ${row.comparison.unitText}`,
                },
                {
                  key: "captured",
                  label: "Comparison Captured",
                  value: formatInstant(
                    row.comparison.capturedAt,
                    w.facility.timezone,
                  ),
                },
                ...(row.comparison.note
                  ? [
                      {
                        key: "note",
                        label: "Comparison Note",
                        value: row.comparison.note,
                      },
                    ]
                  : []),
              ]}
            />
            <h3 className="text-sm font-medium">Included Source Movements</h3>
            {row.comparison.movementIds.length ? (
              <ul className="grid gap-2 text-sm">
                {row.comparison.movementIds.map((id, index) => {
                  const movement = stock.movements.find(
                    (r) =>
                      r.publicId === id &&
                      r.holdingId === row.holdingId &&
                      inLocalScope(r, context),
                  );
                  return (
                    <li key={id}>
                      {movement
                        ? stockMovementLabel(movement, w.facility.timezone)
                        : `Included Source Account ${index + 1} Not Currently Available`}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <EmptyState title="No Movements In Captured Comparison" />
            )}
          </FormSection>
        </>
      ) : (
        <FormSection title="Count Evidence History">
          <RecordFieldList
            fields={[
              {
                key: "recorded",
                label: "This Count Recorded",
                value: recorded(row),
              },
            ]}
          />
          {row.correctionOf ? (
            previous ? (
              <div className="grid gap-2 text-sm">
                <h3 className="font-medium">Earlier Source Count</h3>
                {countLink(previous)}
              </div>
            ) : (
              <EmptyState title="Earlier Source Count Not Currently Available" />
            )
          ) : (
            <p className="text-sm text-muted-foreground">
              Initial Source Count
            </p>
          )}
          {row.changeReason && (
            <RecordFieldList
              fields={[
                {
                  key: "reason",
                  label: "Correction Reason",
                  value: row.changeReason,
                },
              ]}
            />
          )}
          {corrections.length ? (
            <div className="grid gap-2 text-sm">
              <h3 className="font-medium">Later Corrected Count Evidence</h3>
              {corrections.map((r) => (
                <div key={r.publicId}>
                  {countLink(r)}
                  <p className="mt-1 whitespace-pre-wrap">{r.changeReason}</p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState title="No Later Count Correction Recorded" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
