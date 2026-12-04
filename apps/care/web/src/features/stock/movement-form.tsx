"use client";
import { useState } from "react";
import {
  stockMovementSchema,
  stockMovementFields,
  stockPurposeLabels,
  type StockMovementInput,
  type StockHoldingView,
} from "@rikuj/care-contracts/stock-view";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { stockRepository } from "./local-repository";
export function StockMovementForm({
  holding,
  onSaved,
}: {
  holding: StockHoldingView;
  onSaved?: () => void;
}) {
  const context = useLocalActionContext();
  const empty: StockMovementInput = {
    holdingId: holding.publicId,
    unitText: holding.unitText,
    direction: "in",
    quantity: "",
    purpose: "receipt",
    sourceParty: "",
    sourceTimingText: "",
    sourceContext: "",
  };
  const [value, setValue] = useState(empty);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<StockMovementInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = stockMovementSchema.safeParse(value);
        if (!parsed.success) {
          setErrors(
            Object.fromEntries(
              parsed.error.issues.map((issue) => [
                issue.path.join("."),
                issue.message,
              ]),
            ),
          );
          return;
        }
        try {
          stockRepository.movement(parsed.data, context, key);
          clear();
          setDirty(false);
          setValue(empty);
          setKey(crypto.randomUUID());
          setError("");
          onSaved?.();
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Unable To Record Source Movement",
          );
        }
      }}
    >
      <FormSection title="Record Source Movement">
        {error && <ErrorState title={error} />}
        <p className="text-sm">
          {holding.productDescription} · {holding.unitText}
        </p>
        <FormSelection
          name="direction"
          label="Recorded Direction"
          value={value.direction}
          options={[
            { value: "in", label: "Into This Holding" },
            { value: "out", label: "Out Of This Holding" },
          ]}
          onValueChange={(direction) =>
            change({ direction: direction as StockMovementInput["direction"] })
          }
        />
        <FormSelection
          name="purpose"
          label="Source Purpose"
          value={value.purpose}
          options={Object.entries(stockPurposeLabels).map(([value, label]) => ({
            value,
            label,
          }))}
          onValueChange={(purpose) =>
            change({ purpose: purpose as StockMovementInput["purpose"] })
          }
        />
        <ConfiguredFields
          fields={stockMovementFields}
          values={value}
          errors={errors}
          onValueChange={(key, text) => change({ [key]: text })}
        />
      </FormSection>
      <FormActions>
        <Button type="submit">Record Source Movement</Button>
      </FormActions>
    </form>
  );
}
