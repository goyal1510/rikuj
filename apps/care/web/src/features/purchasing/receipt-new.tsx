"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  goodsReceiptSchema,
  goodsReceiptFields,
  type GoodsReceiptInput,
} from "@rikuj/care-contracts/purchasing-view";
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
import { purchaseOrderStore } from "./order-repository";
import { goodsReceiptRepository } from "./receipt-repository";
export function GoodsReceiptNew({
  orderId,
  version,
}: {
  orderId?: string;
  version?: number;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = purchaseOrderStore.useValue();
  const orders = state.orders.filter(
    (row) =>
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const [value, setValue] = useState<GoodsReceiptInput>({
    orderId: orderId ?? "",
    orderVersion: version ?? 0,
    lineId: "",
    deliveredDescription: "",
    deliveredQuantity: "",
    deliveredUnit: "",
    associationBasis: "",
    custodyContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<GoodsReceiptInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  const order = orders.find((row) => row.publicId === value.orderId);
  const selected = order?.versions.find(
    (row) => row.version === value.orderVersion,
  );
  const line = selected?.items.find((row) => row.lineId === value.lineId);
  if (orderId && (!order || !selected?.sourceIssue))
    return (
      <UnavailablePage title="Source-Issued Order Version Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("purchase.receiptNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = goodsReceiptSchema.safeParse(value);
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
            const row = goodsReceiptRepository.record(
              parsed.data,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("purchase.receiptDetail", {
                receipt: row.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Record Delivery",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Exact Order Context">
          <FormSelection
            name="order"
            label="Source-Issued Order Version"
            value={
              value.orderId ? `${value.orderId}:${value.orderVersion}` : ""
            }
            disabled={!!orderId}
            error={errors.orderId ?? errors.orderVersion}
            options={orders.flatMap((order) =>
              order.versions
                .filter((version) => version.sourceIssue)
                .map((version) => ({
                  value: `${order.publicId}:${version.version}`,
                  label: (
                    " · Version " +
                    version.version +
                    " · " +
                    version.supplierName
                  ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                })),
            )}
            onValueChange={(text) => {
              const [orderId, version] = text.split(":");
              change({
                orderId: orderId!,
                orderVersion: Number(version),
                lineId: "",
              });
            }}
          />
          <FormSelection
            name="line"
            label="Order Line"
            value={value.lineId}
            error={errors.lineId}
            options={
              selected?.items.map((item) => ({
                value: item.lineId,
                label: (
                  " · " +
                  item.description +
                  " · " +
                  item.quantity +
                  " " +
                  item.unitText
                ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
              })) ?? []
            }
            onValueChange={(lineId) => change({ lineId })}
          />
          {line && (
            <p className="text-sm text-muted-foreground">
              Ordered: {line.quantity} {line.unitText} · {line.description}
            </p>
          )}
        </FormSection>
        <FormSection title="Delivery Source">
          <ConfiguredFields
            fields={goodsReceiptFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Record Delivery</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("purchase.receipts")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
