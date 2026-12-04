"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  stockHoldingSchema,
  stockHoldingFields,
  stockAvailabilityLabels,
  type StockHoldingInput,
} from "@rikuj/care-contracts/stock-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { directoryStore } from "../directories/local-repository";
import { pageRegistry } from "../../config/navigation";
import { stockRepository } from "./local-repository";
export function StockNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const directory = directoryStore.useValue();
  const [value, setValue] = useState<StockHoldingInput>({
    productDescription: "",
    locationText: "",
    unitText: "",
    openingQuantity: "",
    sourceTimingText: "",
    sourceContext: "",
    availability: "not_recorded",
    availabilityBasis: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<StockHoldingInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const products = directory.entries.filter(
    (row) =>
      row.kind === "products" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("stock.new").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = stockHoldingSchema.safeParse(value);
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
            const saved = stockRepository.open(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("stock.batch", { batch: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Record Stock Opening",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Source Stock Opening">
          <FormSelection
            name="productId"
            label="Catalogue Product"
            value={value.productId ?? "none"}
            options={[
              { value: "none", label: "Not Linked" },
              ...products.map((row) => ({
                value: row.publicId,
                label: row.name,
              })),
            ]}
            onValueChange={(id) => {
              const row = products.find((row) => row.publicId === id);
              change({
                productId: row?.publicId,
                productDescription: row?.name ?? value.productDescription,
              });
            }}
          />
          <ConfiguredFields
            fields={stockHoldingFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          <FormSelection
            name="availability"
            label="Opening Source Availability"
            value={value.availability}
            options={Object.entries(stockAvailabilityLabels).map(
              ([value, label]) => ({ value, label }),
            )}
            onValueChange={(availability) =>
              change({
                availability: availability as StockHoldingInput["availability"],
              })
            }
          />
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.push(pageRegistry.build("stock.balance"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Record Source Opening</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
