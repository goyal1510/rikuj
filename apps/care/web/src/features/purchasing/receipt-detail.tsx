"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supplierReturnStore } from "./supplier-return-repository";
import {
  goodsReceiptFields,
  goodsAcceptanceFields,
  goodsAcceptanceSchema,
  type GoodsAcceptanceInput,
} from "@rikuj/care-contracts/purchasing-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import { purchaseOrderStore } from "./order-repository";
import {
  goodsReceiptStore,
  goodsReceiptRepository,
  receiptExceptions,
} from "./receipt-repository";
export function GoodsReceiptDetail({
  publicId,
  section = "delivery",
}: {
  publicId: string;
  section?: "delivery" | "acceptance" | "acceptance-new" | "returns";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = goodsReceiptStore.useValue(),
    orders = purchaseOrderStore.useValue(),
    returns = supplierReturnStore.useValue();
  const row = state.deliveries.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const pageKey =
    section === "delivery"
      ? "purchase.receiptDetail"
      : section === "acceptance"
        ? "purchase.receiptAcceptance"
        : section === "acceptance-new"
          ? "purchase.receiptAcceptanceNew"
          : "purchase.receiptReturns";
  const [value, setValue] = useState<GoodsAcceptanceInput>({
      unitText: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [key, setKey] = useState(() => crypto.randomUUID()),
    [dirty, setDirty] = useState(false),
    [errors, setErrors] = useState<Record<string, string>>({}),
    [error, setError] = useState("");
  const clear = useUnsavedChanges(dirty);
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Goods Receipt Not Available In This Workspace" />
    );
  const order = orders.orders.find(
      (r) => r.publicId === row.orderId && inLocalScope(r, context),
    ),
    version = order?.versions.find((v) => v.version === row.orderVersion),
    line = version?.items.find((r) => r.lineId === row.lineId);
  const linkedReturns = returns.returns.filter(
    (r) => r.receiptId === publicId && inLocalScope(r, context),
  );
  const recorded = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          order &&
          !row.acceptance &&
          section !== "acceptance-new" &&
          pageRegistry.isVisible(
            "purchase.receiptAcceptanceNew",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("purchase.receiptAcceptanceNew", {
                  receipt: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Acceptance
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {version &&
              line &&
              pageRegistry.isVisible("purchase.version", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.versionDeliveries", {
                      order: row.orderId,
                      version: String(row.orderVersion),
                    })}
                  >
                    <ActionIcon intent="open" />
                    {version.supplierName} · Version {row.orderVersion}{" "}
                    Deliveries
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {order &&
              pageRegistry.isVisible(
                "purchase.returnForReceipt",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.returnForReceipt", {
                      receipt: publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Supplier Return
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Delivery Information">
        <RecordFieldList
          fields={[
            {
              key: "item",
              label: "Delivered Item",
              value: row.deliveredDescription,
            },
            {
              key: "quantity",
              label: "Reported Delivery Quantity",
              value: `${row.deliveredQuantity} ${row.deliveredUnit}`,
            },
            {
              key: "order",
              label: "Source Order Context",
              value:
                version && line
                  ? `${version.supplierName} · Version ${version.version} · ${line.description}`
                  : "Exact Order Version Or Line Not Currently Available",
            },
            {
              key: "acceptance",
              label: "Acceptance Source",
              value: row.acceptance
                ? "Source Acceptance Recorded"
                : "No Source Acceptance Recorded",
            },
          ]}
        />
      </FormSection>
      {section === "delivery" ? (
        <FormSection title="Recorded Delivery Source">
          <RecordFieldList
            fields={[
              ...goodsReceiptFields
                .filter(
                  (f) =>
                    ![
                      "deliveredDescription",
                      "deliveredQuantity",
                      "deliveredUnit",
                    ].includes(f.key) && row[f.key],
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
      ) : section === "returns" ? (
        <FormSection title="Related Supplier Returns">
          {linkedReturns.length ? (
            linkedReturns.map((item) => (
              <WorkspaceLink
                key={item.publicId}
                className="grid gap-2 rounded-md border p-4 text-sm hover:bg-accent"
                href={pageRegistry.build("purchase.returnDetail", {
                  supplierReturn: item.publicId,
                })}
              >
                <span className="font-medium">
                  {formatRecordedLabel(
                    `${item.requestedQuantity} ${item.requestedUnit} · ${item.requestedDestination}`,
                    item.recordedAt,
                    w.facility.timezone,
                  )}
                </span>
              </WorkspaceLink>
            ))
          ) : (
            <EmptyState title="No Supplier Returns Recorded" />
          )}
        </FormSection>
      ) : (
        <>
          {row.acceptance ? (
            <FormSection title="Recorded Source Acceptance">
              <RecordFieldList
                fields={[
                  ...goodsAcceptanceFields
                    .filter((f) => row.acceptance![f.key] !== undefined)
                    .map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: row.acceptance![f.key],
                    })),
                  {
                    key: "recorded",
                    label: "Recorded",
                    value: recorded(row.acceptance),
                  },
                ]}
              />
            </FormSection>
          ) : section === "acceptance-new" && order ? (
            <form
              noValidate
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const parsed = goodsAcceptanceSchema.safeParse(value);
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
                  goodsReceiptRepository.recordAcceptance(
                    publicId,
                    parsed.data,
                    context,
                    key,
                  );
                  clear();
                  setDirty(false);
                  setError("");
                  router.replace(
                    pageRegistry.build("purchase.receiptAcceptance", {
                      receipt: publicId,
                    }),
                  );
                } catch (e) {
                  setError(
                    validationMessage(e, "Unable To Record Source Acceptance"),
                  );
                }
              }}
            >
              {error && <ErrorState title={error} />}
              <FormSection title="Source Acceptance Evidence">
                <ConfiguredFields
                  fields={goodsAcceptanceFields}
                  values={value}
                  errors={errors}
                  onValueChange={(field, text) => {
                    setValue({ ...value, [field]: text });
                    setDirty(true);
                    setKey(crypto.randomUUID());
                    setErrors({});
                  }}
                />
              </FormSection>
              <FormActions>
                <Button type="submit">Record Source Acceptance</Button>
              </FormActions>
            </form>
          ) : (
            <EmptyState
              title={
                section === "acceptance-new"
                  ? "Source Order Not Currently Available For This Action"
                  : "No Source Acceptance Recorded"
              }
            />
          )}
          {row.acceptance && receiptExceptions(row).length > 0 && (
            <FormSection title="Evidence Review">
              <ul className="grid gap-2 text-sm">
                {receiptExceptions(row).map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </FormSection>
          )}
        </>
      )}
    </PageLayout>
  );
}
