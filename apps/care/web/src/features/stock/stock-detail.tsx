"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { stockCountStore } from "./count-repository";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge } from "@rikuj/ui/chips";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  stockHoldingFields,
  stockAvailabilityLabels,
  stockPurposeLabels,
  stockMovementLabel,
} from "@rikuj/care-contracts/stock-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import {
  stockStore,
  stockRepository,
  stockBalance,
  stockAvailability,
} from "./local-repository";
import { StockConditionForm, StockAvailabilityHistory } from "./condition-form";
import { StockMovementForm } from "./movement-form";
export function StockDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?:
    | "overview"
    | "movements"
    | "availability"
    | "corrections"
    | "counts"
    | "movement-new"
    | "availability-new";
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = stockStore.useValue();
  const counts = stockCountStore
    .useValue()
    .counts.filter(
      (row) =>
        row.holdingId === publicId &&
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const holding = state.holdings.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const router = useRouter();
  const pageKey =
    section === "overview"
      ? "stock.batch"
      : section === "movements"
        ? "stock.holdingMovements"
        : section === "availability"
          ? "stock.holdingAvailability"
          : section === "counts"
            ? "stock.holdingCounts"
            : section === "movement-new"
              ? "stock.holdingMovementNew"
              : section === "availability-new"
                ? "stock.holdingAvailabilityNew"
                : "stock.holdingReversal";
  const [movementId, setMovementId] = useState("");
  const [reason, setReason] = useState("");
  const [source, setSource] = useState("");
  const [timing, setTiming] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(
    Boolean(movementId || reason || source || timing),
  );
  const [error, setError] = useState("");
  const changed = () => setKey(crypto.randomUUID());
  if (!holding || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Stock Holding Not Available In This Workspace" />
    );
  const rows = state.movements.filter(
    (row) =>
      row.holdingId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const balance = stockBalance(holding, rows);
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={holding.publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          section !== "movement-new" &&
          pageRegistry.isVisible(
            "stock.holdingMovementNew",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("stock.holdingMovementNew", {
                  batch: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Movement
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {(
              [
                ["stock.countForHolding", "Record Stock Count"],
                ["stock.holdingAvailabilityNew", "Record Source Availability"],
                ["stock.holdingReversal", "Reverse Source Movement"],
              ] as const
            )
              .filter(([key]) => pageRegistry.isVisible(key!, w.displayContext))
              .map(([key, label]) => (
                <DropdownMenuItem asChild key={key}>
                  <WorkspaceLink
                    href={pageRegistry.build(key!, { batch: publicId })}
                  >
                    <ActionIcon intent="open" />

                    {label}
                  </WorkspaceLink>
                </DropdownMenuItem>
              ))}
          </>
        }
      />
      <FormSection title="Holding Information">
        <RecordFieldList
          fields={[
            {
              key: "product",
              label: "Product Or Material",
              value: holding.productDescription,
            },
            {
              key: "location",
              label: "Holding Place",
              value: holding.locationText,
            },
            {
              key: "balance",
              label: "Recorded Balance",
              value: `${balance} ${holding.unitText}`,
            },
            {
              key: "availability",
              label: "Source Availability",
              value: (
                <StatusBadge
                  tone={
                    stockAvailability(holding, state.conditions) === "available"
                      ? "success"
                      : stockAvailability(holding, state.conditions) === "held"
                        ? "warning"
                        : "neutral"
                  }
                >
                  {
                    stockAvailabilityLabels[
                      stockAvailability(holding, state.conditions)
                    ]
                  }
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {compareDecimalAmounts(balance, "0") < 0 && (
        <ErrorState title="Source Quantities Need Reconciliation" />
      )}
      {section === "overview" && (
        <div>
          <FormSection title="Source Holding Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {stockHoldingFields
                .filter(
                  (field) =>
                    holding[field.key] &&
                    ![
                      "productDescription",
                      "locationText",
                      "unitText",
                    ].includes(field.key),
                )
                .map((field) => (
                  <div key={field.key}>
                    <dt className="text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">
                      {field.key === "expiryOn"
                        ? formatCivilDate(holding.expiryOn!)
                        : holding[field.key]}
                    </dd>
                  </div>
                ))}
            </dl>
          </FormSection>
        </div>
      )}
      {section === "movements" && (
        <div className="grid gap-6">
          <FormSection title="Movement History">
            {rows.length ? (
              rows.map((row) => (
                <article
                  key={row.publicId}
                  className="rounded-md border p-4 text-sm"
                >
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>
                      {row.direction === "in" ? "+" : "−"}
                      {row.quantity} {row.unitText}
                    </span>
                  </div>
                  <p className="mt-2">
                    {stockPurposeLabels[row.purpose]} · {row.sourceParty} ·{" "}
                    {row.sourceTimingText}
                  </p>
                  <p className="mt-2 whitespace-pre-wrap">
                    {row.sourceContext}
                  </p>
                  {row.reversesId && (
                    <p className="mt-2">
                      Reverses Source Movement:{" "}
                      {rows.find((r) => r.publicId === row.reversesId)
                        ? stockMovementLabel(
                            rows.find((r) => r.publicId === row.reversesId)!,
                            w.facility.timezone,
                          )
                        : "Original Account Not Available"}
                    </p>
                  )}
                  <p className="mt-2 text-muted-foreground">
                    Recorded:{" "}
                    {formatInstant(row.recordedAt, w.facility.timezone)}
                  </p>
                </article>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No Source Movement Recorded
              </p>
            )}
          </FormSection>
        </div>
      )}
      {section === "availability" && (
        <div>
          <StockAvailabilityHistory holding={holding} />
        </div>
      )}
      {section === "corrections" && (
        <div>
          {rows.some(
            (row) => !rows.some((other) => other.reversesId === row.publicId),
          ) && (
            <form
              noValidate
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                try {
                  stockRepository.reverse(
                    movementId,
                    reason,
                    source,
                    timing,
                    context,
                    key,
                  );
                  clear();
                  setMovementId("");
                  setReason("");
                  setSource("");
                  setTiming("");
                  setKey(crypto.randomUUID());
                  setError("");
                  router.replace(
                    pageRegistry.build("stock.holdingMovements", {
                      batch: publicId,
                    }),
                  );
                } catch (e) {
                  setError(
                    e instanceof Error
                      ? e.message
                      : "Unable To Record Source Reversal",
                  );
                }
              }}
            >
              <FormSection title="Source Entry Correction">
                {error && <ErrorState title={error} />}
                <FormSelection
                  name="reverseMovement"
                  label="Source Movement To Reverse"
                  value={movementId}
                  options={rows
                    .filter(
                      (row) =>
                        !rows.some(
                          (other) => other.reversesId === row.publicId,
                        ),
                    )
                    .map((row) => ({
                      value: row.publicId,
                      label: stockMovementLabel(row, w.facility.timezone),
                    }))}
                  onValueChange={(value) => {
                    setMovementId(value);
                    changed();
                  }}
                />
                <FormField name="correctionReason" label="Correction Reason">
                  {(props) => (
                    <Textarea
                      {...props}
                      value={reason}
                      onChange={(event) => {
                        setReason(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                <FormField
                  name="correctionSource"
                  label="Correction Source Party"
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={source}
                      onChange={(event) => {
                        setSource(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
                <FormField
                  name="correctionTiming"
                  label="Source Correction Timing"
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={timing}
                      onChange={(event) => {
                        setTiming(event.target.value);
                        changed();
                      }}
                    />
                  )}
                </FormField>
              </FormSection>
              <FormActions>
                <Button type="submit" variant="outline">
                  Record Source Reversal
                </Button>
              </FormActions>
            </form>
          )}
          {!rows.some(
            (row) => !rows.some((other) => other.reversesId === row.publicId),
          ) && (
            <p className="text-sm text-muted-foreground">
              No Source Movement Available For Correction
            </p>
          )}
        </div>
      )}
      {section === "counts" && (
        <div>
          <FormSection title="Count Evidence">
            {counts.length ? (
              counts.map((row) => (
                <WorkspaceLink
                  key={row.publicId}
                  className="flex flex-wrap justify-between gap-3 rounded-md border p-4 text-sm hover:bg-accent"
                  href={pageRegistry.build("stock.countDetail", {
                    count: row.publicId,
                  })}
                >
                  <span>
                    {row.countedQuantity} {row.countedUnit}
                  </span>
                  <span>{row.sourceTimingText}</span>
                </WorkspaceLink>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">
                No Counts Recorded
              </p>
            )}
          </FormSection>
        </div>
      )}
      {section === "movement-new" && (
        <StockMovementForm
          holding={holding}
          onSaved={() =>
            router.replace(
              pageRegistry.build("stock.holdingMovements", { batch: publicId }),
            )
          }
        />
      )}
      {section === "availability-new" && (
        <StockConditionForm
          holding={holding}
          onSaved={() =>
            router.replace(
              pageRegistry.build("stock.holdingAvailability", {
                batch: publicId,
              }),
            )
          }
        />
      )}
    </PageLayout>
  );
}
