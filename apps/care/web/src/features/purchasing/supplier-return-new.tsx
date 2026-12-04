"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  supplierReturnSchema,
  supplierReturnFields,
  type SupplierReturnInput,
} from "@rikuj/care-contracts/purchasing-return-view";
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
import { goodsReceiptStore } from "./receipt-repository";
import { supplierReturnRepository } from "./supplier-return-repository";
export function SupplierReturnNew({ receiptId }: { receiptId?: string }) {
  const context = useLocalActionContext();
  const router = useRouter();
  const deliveries = goodsReceiptStore
    .useValue()
    .deliveries.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const [value, setValue] = useState<SupplierReturnInput>({
    receiptId: receiptId ?? "",
    requestedQuantity: "",
    requestedUnit: "",
    requestedDestination: "",
    reason: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<SupplierReturnInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  if (receiptId && !deliveries.some((row) => row.publicId === receiptId))
    return (
      <UnavailablePage title="Original Goods Receipt Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("purchase.returnNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = supplierReturnSchema.safeParse(value);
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
            const row = supplierReturnRepository.request(
              parsed.data,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("purchase.returnDetail", {
                supplierReturn: row.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Supplier Return",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Original Delivery">
          <FormSelection
            name="delivery"
            label="Goods Receipt"
            disabled={!!receiptId}
            value={value.receiptId}
            error={errors.receiptId}
            options={deliveries.map((row) => ({
              value: row.publicId,
              label: (
                " · " +
                row.deliveredDescription +
                " · " +
                row.deliveredQuantity +
                " " +
                row.deliveredUnit
              ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
            }))}
            onValueChange={(receiptId) => change({ receiptId })}
          />
        </FormSection>
        <FormSection title="Return Request">
          <ConfiguredFields
            fields={supplierReturnFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Record Return Request</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("purchase.returns")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
