"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { inLocalScope } from "../local/action-context";
import { purchaseOrderStore } from "./order-repository";
import {
  supplierReturnFields,
  supplierReturnEventFields,
  supplierReturnEventSchema,
  type SupplierReturnEventInput,
  type SupplierReturnView,
} from "@rikuj/care-contracts/purchasing-return-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import { goodsReceiptStore } from "./receipt-repository";
import {
  supplierReturnStore,
  supplierReturnRepository,
  supplierReturnContext,
  supplierReturnExceptions,
} from "./supplier-return-repository";
export function SupplierReturnDetail({
  publicId,
  section = "request",
}: {
  publicId: string;
  section?:
    | "request"
    | "handover"
    | "supplierReceipt"
    | "handover-new"
    | "supplierReceipt-new";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = supplierReturnStore.useValue(),
    deliveries = goodsReceiptStore.useValue(),
    orders = purchaseOrderStore.useValue();
  const row = state.returns.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const pageKey =
    section === "request"
      ? "purchase.returnDetail"
      : section === "handover"
        ? "purchase.returnHandover"
        : section === "supplierReceipt"
          ? "purchase.returnReceipt"
          : section === "handover-new"
            ? "purchase.returnHandoverNew"
            : "purchase.returnReceiptNew";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Supplier Return Not Available In This Workspace" />
    );
  const original = deliveries.deliveries.find(
    (r) => r.publicId === row.receiptId && inLocalScope(r, context),
  );
  const canRecord = Boolean(
    original &&
    orders.orders.some(
      (r) => r.publicId === original.orderId && inLocalScope(r, context),
    ),
  );
  const notes = supplierReturnExceptions(row, original),
    receiptSection = section.startsWith("supplierReceipt");
  const primaryKey = receiptSection
    ? "purchase.returnReceiptNew"
    : "purchase.returnHandoverNew";
  const recorded = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          canRecord &&
          !section.endsWith("-new") &&
          !(receiptSection ? row.supplierReceipt : row.handover) &&
          pageRegistry.isVisible(primaryKey, w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build(primaryKey, {
                  supplierReturn: publicId,
                })}
              >
                <ActionIcon intent="record" />

                {receiptSection
                  ? "Record Supplier Receipt"
                  : "Record Source Handover"}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {original &&
              pageRegistry.isVisible(
                "purchase.receiptDetail",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.receiptDetail", {
                      receipt: original.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Original Delivery · {original.deliveredDescription}
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {canRecord &&
              !row.supplierReceipt &&
              !receiptSection &&
              pageRegistry.isVisible(
                "purchase.returnReceiptNew",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.returnReceiptNew", {
                      supplierReturn: publicId,
                    })}
                  >
                    <ActionIcon intent="record" />
                    Record Supplier Receipt
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Return Information">
        <RecordFieldList
          fields={[
            {
              key: "delivery",
              label: "Original Delivery Context",
              value: original
                ? `${original.deliveredDescription} · ${original.deliveredQuantity} ${original.deliveredUnit}`
                : "Original Delivery Not Currently Available",
            },
            {
              key: "requested",
              label: "Requested Return",
              value: `${row.requestedQuantity} ${row.requestedUnit}`,
            },
            {
              key: "destination",
              label: "Proposed Return Destination",
              value: row.requestedDestination,
            },
            {
              key: "state",
              label: "Recorded Source Context",
              value: supplierReturnContext(row),
            },
          ]}
        />
      </FormSection>
      {notes.length > 0 && (
        <FormSection title="Evidence Review">
          <ul className="grid gap-2 text-sm">
            {notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </FormSection>
      )}
      {section === "request" ? (
        <FormSection title="Recorded Return Request">
          <RecordFieldList
            fields={[
              ...supplierReturnFields
                .filter(
                  (f) =>
                    ![
                      "requestedQuantity",
                      "requestedUnit",
                      "requestedDestination",
                    ].includes(f.key),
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
      ) : (
        <SupplierReturnEvent
          row={row}
          kind={receiptSection ? "supplierReceipt" : "handover"}
          capture={section.endsWith("-new") && canRecord}
        />
      )}
    </PageLayout>
  );
}
function SupplierReturnEvent({
  row,
  kind,
  capture,
}: {
  row: SupplierReturnView;
  kind: "handover" | "supplierReceipt";
  capture: boolean;
}) {
  const context = useLocalActionContext(),
    router = useRouter();
  const w = useWorkspace();
  const [value, setValue] = useState<SupplierReturnEventInput>({
    quantity: "",
    unitText: "",
    partyContext: "",
    conditionContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const title =
    kind === "handover" ? "Source Return Handover" : "Source Supplier Receipt";
  const event = row[kind];
  if (event)
    return (
      <FormSection title={title}>
        <RecordFieldList
          fields={[
            ...supplierReturnEventFields.map((f) => ({
              key: f.key,
              label: f.label,
              value: event[f.key],
            })),
            {
              key: "recorded",
              label: "Recorded",
              value: `${formatInstant(event.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === event.recordedBy)?.name ?? "Recording Account Unavailable"}`,
            },
          ]}
        />
      </FormSection>
    );
  if (!capture)
    return (
      <EmptyState
        title={
          kind === "handover"
            ? "No Source Handover Recorded"
            : "No Supplier Receipt Recorded"
        }
      />
    );
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        const parsed = supplierReturnEventSchema.safeParse(value);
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
          supplierReturnRepository.recordEvent(
            row.publicId,
            kind,
            parsed.data,
            context,
            key,
          );
          clear();
          setDirty(false);
          setError("");
          router.replace(
            pageRegistry.build(
              kind === "handover"
                ? "purchase.returnHandover"
                : "purchase.returnReceipt",
              { supplierReturn: row.publicId },
            ),
          );
        } catch (e) {
          setError(validationMessage(e, "Unable To Record Return Event"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSection title={title}>
        <ConfiguredFields
          fields={supplierReturnEventFields}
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
        <Button type="submit">
          {kind === "handover"
            ? "Record Source Handover"
            : "Record Supplier Receipt"}
        </Button>
      </FormActions>
    </form>
  );
}
