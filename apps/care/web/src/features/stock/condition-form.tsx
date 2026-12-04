"use client";
import { useState } from "react";
import {
  stockAvailabilityLabels,
  type StockHoldingView,
  type StockHoldingInput,
} from "@rikuj/care-contracts/stock-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { stockStore, stockRepository } from "./local-repository";
export function StockConditionForm({
  holding,
  onSaved,
}: {
  holding: StockHoldingView;
  onSaved?: () => void;
}) {
  const context = useLocalActionContext();
  const state = stockStore.useValue();
  const events = state.conditions.filter(
    (row) =>
      row.holdingId === holding.publicId &&
      row.organizationId === holding.organizationId &&
      row.facilityId === holding.facilityId,
  );
  const [basisCount, setBasisCount] = useState(events.length);
  const [availability, setAvailability] =
    useState<StockHoldingInput["availability"]>("not_recorded");
  const [basis, setBasis] = useState("");
  const [source, setSource] = useState("");
  const [timing, setTiming] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(
    Boolean(basis || source || timing || availability !== "not_recorded"),
  );
  const [error, setError] = useState("");
  const change = () => setKey(crypto.randomUUID());
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          stockRepository.condition(
            holding.publicId,
            basisCount,
            availability,
            basis,
            source,
            timing,
            context,
            key,
          );
          clear();
          setBasis("");
          setSource("");
          setTiming("");
          setBasisCount(basisCount + 1);
          setKey(crypto.randomUUID());
          setError("");
          onSaved?.();
        } catch (e) {
          setError(
            e instanceof Error
              ? e.message
              : "Unable To Record Source Availability",
          );
        }
      }}
    >
      <FormSection title="Record Source Availability">
        {error && <ErrorState title={error} />}
        <FormSelection
          name="newAvailability"
          label="Latest Source Availability"
          value={availability}
          options={Object.entries(stockAvailabilityLabels).map(
            ([value, label]) => ({ value, label }),
          )}
          onValueChange={(value) => {
            setAvailability(value as typeof availability);
            change();
          }}
        />
        <FormField
          name="availabilitySourceBasis"
          label="Source Availability Basis"
        >
          {(props) => (
            <Textarea
              {...props}
              value={basis}
              onChange={(event) => {
                setBasis(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
        <FormField name="availabilityParty" label="Availability Source Party">
          {(props) => (
            <Input
              {...props}
              value={source}
              onChange={(event) => {
                setSource(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
        <FormField name="availabilityTiming" label="Source Availability Timing">
          {(props) => (
            <Input
              {...props}
              value={timing}
              onChange={(event) => {
                setTiming(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
      </FormSection>
      <FormActions>
        {basisCount !== events.length && (
          <ReloadRecordButton onDiscard={() => clear()} />
        )}
        <Button type="submit" variant="outline">
          Record Source Availability
        </Button>
      </FormActions>
    </form>
  );
}

export function StockAvailabilityHistory({
  holding,
}: {
  holding: StockHoldingView;
}) {
  const state = stockStore.useValue(),
    w = useWorkspace();
  const events = state.conditions.filter(
    (row) =>
      row.holdingId === holding.publicId &&
      row.organizationId === holding.organizationId &&
      row.facilityId === holding.facilityId,
  );
  return (
    <FormSection title="Source Availability History">
      <RecordFieldList
        fields={[
          {
            key: "opening",
            label: "Opening Availability",
            value: stockAvailabilityLabels[holding.availability],
          },
          {
            key: "timing",
            label: "Opening Source Timing",
            value: holding.sourceTimingText,
          },
          {
            key: "basis",
            label: "Opening Availability Basis",
            value: holding.availabilityBasis,
          },
        ]}
      />
      {events.map((event) => (
        <article key={event.publicId} className="rounded-md border p-4 text-sm">
          <h3 className="font-medium">
            {stockAvailabilityLabels[event.availability]}
          </h3>
          <RecordFieldList
            fields={[
              {
                key: "source",
                label: "Source Party",
                value: event.sourceParty,
              },
              {
                key: "timing",
                label: "Source Timing",
                value: event.sourceTimingText,
              },
              { key: "basis", label: "Source Basis", value: event.basis },
              {
                key: "recorded",
                label: "Recorded",
                value: `${formatInstant(event.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === event.recordedBy)?.name ?? "Recording Account Unavailable"}`,
              },
            ]}
          />
        </article>
      ))}
    </FormSection>
  );
}
