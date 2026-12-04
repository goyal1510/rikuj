"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  stockCountSchema,
  stockCountFields,
  type StockCountInput,
} from "@rikuj/care-contracts/stock-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import { stockStore } from "./local-repository";
import { stockCountStore, stockCountRepository } from "./count-repository";
export function StockCountNew({
  holdingId,
  correctionId,
}: {
  holdingId?: string;
  correctionId?: string;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const holdings = stockStore
    .useValue()
    .holdings.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const original = stockCountStore
    .useValue()
    .counts.find(
      (row) =>
        row.publicId === correctionId &&
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const [value, setValue] = useState<StockCountInput>({
    holdingId: original?.holdingId ?? holdingId ?? "",
    countedQuantity: "",
    countedUnit: "",
    scopeBasis: "",
    sourceParty: "",
    sourceTimingText: "",
    evidence: "",
    correctionOf: correctionId,
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<StockCountInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  if (
    (correctionId &&
      (!original ||
        !holdings.some((row) => row.publicId === original.holdingId))) ||
    (holdingId && !holdings.some((row) => row.publicId === holdingId))
  )
    return (
      <UnavailablePage title="Stock Count Context Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            correctionId ? "stock.countCorrection" : "stock.countNew",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = stockCountSchema.safeParse(value);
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
            const row = stockCountRepository.record(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("stock.countDetail", { count: row.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Record Stock Count",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Count Context">
          <FormSelection
            name="holding"
            label="Stock Holding"
            disabled={!!holdingId || !!correctionId}
            value={value.holdingId}
            error={errors.holdingId}
            options={holdings.map((row) => ({
              value: row.publicId,
              label: (
                " · " +
                row.productDescription +
                " · " +
                row.locationText
              ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
            }))}
            onValueChange={(holdingId) => change({ holdingId })}
          />
          {original && (
            <WorkspaceLink
              className="w-fit text-sm text-primary hover:underline"
              href={pageRegistry.build("stock.countDetail", {
                count: original.publicId,
              })}
            >
              Original Count Evidence
            </WorkspaceLink>
          )}
          <ConfiguredFields
            fields={stockCountFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {correctionId && (
            <ConfiguredFields
              fields={[
                {
                  key: "changeReason",
                  label: "Reason For Corrected Count Evidence",
                  mode: "area",
                },
              ]}
              values={value}
              errors={errors}
              onValueChange={(_, text) => change({ changeReason: text })}
            />
          )}
        </FormSection>
        <FormActions>
          <Button type="submit">Record Count</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("stock.counts")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
