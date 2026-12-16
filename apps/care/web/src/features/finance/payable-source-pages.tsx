"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  payableSourceFields,
  payableSourceEventFields,
  payableSourceEventOptions,
  payableSourceProgress,
  type PayableSourceInput,
  type PayableSourceEventInput,
  type PayableSourceView,
} from "@rikuj/care-contracts/payable-source-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { sourceMoneyText } from "@rikuj/care-contracts/source-money-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { purchaseOrderStore } from "../purchasing/order-repository";
import { goodsReceiptStore } from "../purchasing/receipt-repository";
import { SourceActivityForm } from "../local/source-activity-form";
import { SourceActivityHistory } from "./source-activity-history";
import {
  payableSourceStore,
  payableSourceRepository,
  payableSourceReview,
} from "./payable-source-repository";
const helper = createColumnHelper<DataTableFeatures, PayableSourceView>();
const amountText = sourceMoneyText;
export function PayableSourceList() {
  const context = useLocalActionContext(),
    state = payableSourceStore.useValue();
  purchaseOrderStore.useValue();
  goodsReceiptStore.useValue();
  const w = useWorkspace(),
    rows = state.rows.filter((r) => inLocalScope(r, context));
  const columns = helper.columns([
    helper.accessor("counterpartyName", {
      header: "Supplier Or Partner",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.payable", {
            payable: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("sourceReference", {
      header: "Source Reference",
      cell: ({ getValue }) => getValue() ?? "Not Supplied",
    }),
    helper.accessor(amountText, {
      id: "amount",
      header: "Reported Amount",
      sortFn: (a, b) =>
        (a.original.currency ?? "").localeCompare(b.original.currency ?? "") ||
        compareOptionalDecimalAmounts(a.original.amount, b.original.amount),
    }),
    helper.accessor((r) => r.currency ?? "Not Supplied", {
      id: "currency",
      header: "Currency",
      enableGrouping: true,
    }),
    helper.accessor("dueContext", { header: "Due Terms" }),
    helper.accessor(payableSourceProgress, {
      id: "progress",
      header: "Latest Source Activity",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    helper.accessor((row) => payableSourceReview(row).length, {
      id: "review",
      header: "Source Review",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.payables",
    [
      "counterpartyName",
      "currency",
      "sourceReference",
      "amount",
      "dueContext",
      "progress",
      "review",
    ],
    ["progress", "counterpartyName", "currency"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.payables").title}
        actions={
          pageRegistry.isVisible("finance.payableNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.payableNew")}>
                <ActionIcon intent="record" />
                Record Supplied Obligation
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Obligation Accounts"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Source Activity"
          value={rows.filter((r) => r.events.length > 0).length}
          labelRows={2}
        />
        <MetricCard
          label="With Credit Reports"
          value={
            rows.filter((r) => r.events.some((e) => e.kind === "credit")).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.counterpartyName} · ${row.sourceReference ?? row.purposeText} · ${amountText(row)}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          currency: "Currency",
          counterpartyName: "Supplier Or Partner",
          sourceReference: "Source Reference",
          amount: "Reported Amount",
          dueContext: "Due Terms",
          progress: "Latest Source Activity",
          review: "Source Review",
        }}
      />
    </PageLayout>
  );
}
const initial: PayableSourceInput = {
  counterpartyName: "",
  purposeText: "",
  responsiblePartyContext: "",
  obligationContext: "",
  dueContext: "",
  amount: "",
  currency: "",
  amountContext: "",
  sourceReference: "",
  referenceIssuer: "",
  associationBasis: "",
  sourceName: "",
  sourceTimingText: "",
  evidence: "",
};
export function PayableSourceNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    orders = purchaseOrderStore.useValue(),
    receipts = goodsReceiptStore.useValue();
  const [values, setValues] = useState(initial),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof PayableSourceInput>(
    field: K,
    value: PayableSourceInput[K],
  ) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const orderOptions = orders.orders
    .filter((row) => inLocalScope(row, context))
    .flatMap((order) =>
      order.versions.map((version) => ({
        value: order.publicId + "@" + version.version,
        label: "V" + version.version + " · " + version.supplierName,
      })),
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("finance.payableNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="finance.payableNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = payableSourceRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.payable", { payable: row.publicId }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Obligation"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Invoice Or Obligation Context">
          <FormSelection
            name="order"
            label="Related Order Version"
            value={
              values.orderId
                ? values.orderId + "@" + values.orderVersion
                : "none"
            }
            options={[
              { value: "none", label: "Not Linked To A Local Order" },
              ...orderOptions,
            ]}
            onValueChange={(value) => {
              const [orderId, version] = value.split("@");
              setValues({
                ...values,
                orderId: value === "none" ? undefined : orderId,
                orderVersion: value === "none" ? undefined : Number(version),
                goodsReceiptId: undefined,
              });
              setDirty(true);
              setError("");
              setKey(crypto.randomUUID());
            }}
          />
          <FormSelection
            name="receipt"
            label="Related Goods Receipt"
            value={values.goodsReceiptId ?? "none"}
            options={[
              { value: "none", label: "Not Linked To A Goods Receipt" },
              ...receipts.deliveries
                .filter(
                  (row) =>
                    inLocalScope(row, context) &&
                    (!values.orderId ||
                      (row.orderId === values.orderId &&
                        row.orderVersion === values.orderVersion)),
                )
                .map((row) => ({
                  value: row.publicId,
                  label:
                    row.deliveredDescription + " · Order V" + row.orderVersion,
                })),
            ]}
            onValueChange={(value) =>
              change("goodsReceiptId", value === "none" ? undefined : value)
            }
          />
          <ConfiguredFields
            fields={payableSourceFields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Supplied Obligation</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("finance.payables")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
const initialEvent: PayableSourceEventInput = {
  kind: "acceptance",
  scopeText: "",
  amount: "",
  currency: "",
  amountContext: "",
  recipientContext: "",
  sourceReference: "",
  referenceIssuer: "",
  sourceName: "",
  sourceTimingText: "",
  evidence: "",
  documentIds: [],
};
export function PayableSourceDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "source" | "purchasing" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = payableSourceStore.useValue(),
    router = useRouter();
  const orders = purchaseOrderStore.useValue(),
    receipts = goodsReceiptStore.useValue();
  const pageKey =
    section === "overview"
      ? "finance.payable"
      : section === "source"
        ? "finance.payableOriginal"
        : section === "purchasing"
          ? "finance.payablePurchasing"
          : section === "history"
            ? "finance.payableHistory"
            : "finance.payableActivity";
  const row = state.rows.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Obligation Not Found In This Workspace" />;
  const notes = payableSourceReview(row);
  const currentOrder = row.orderSnapshot
    ? orders.orders.find(
        (r) =>
          r.publicId === row.orderSnapshot!.publicId &&
          inLocalScope(r, context),
      )
    : undefined;
  const exactVersion = currentOrder?.versions.find(
    (v) => v.version === row.orderSnapshot?.version,
  );
  const currentReceipt = row.receiptSnapshot
    ? receipts.deliveries.find(
        (r) =>
          r.publicId === row.receiptSnapshot!.publicId &&
          inLocalScope(r, context),
      )
    : undefined;
  const recorded = `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === row.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "finance.payableActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.payableActivity", {
                  payable: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {exactVersion &&
              row.orderSnapshot &&
              pageRegistry.isVisible("purchase.version", w.displayContext) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.version", {
                      order: row.orderSnapshot.publicId,
                      version: String(row.orderSnapshot.version),
                    })}
                  >
                    <ActionIcon intent="open" />
                    Open Captured Order Version
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {currentReceipt &&
              pageRegistry.isVisible(
                "purchase.receiptDetail",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("purchase.receiptDetail", {
                      receipt: currentReceipt.publicId,
                    })}
                  >
                    <ActionIcon intent="open" />
                    Open Related Delivery
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Obligation Information">
        <RecordFieldList
          fields={[
            {
              key: "party",
              label: "Supplier Or Partner",
              value: row.counterpartyName,
            },
            {
              key: "purpose",
              label: "Goods Or Services",
              value: row.purposeText,
            },
            { key: "amount", label: "Reported Amount", value: amountText(row) },
            {
              key: "progress",
              label: "Latest Source Activity",
              value: payableSourceProgress(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Source Review">
            <ul className="grid gap-2 text-sm">
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </FormSection>
          <FormSection title="Responsibility And Due Context">
            <RecordFieldList
              fields={[
                {
                  key: "responsible",
                  label: "Responsible Party As Reported",
                  value: row.responsiblePartyContext,
                },
                {
                  key: "due",
                  label: "Due Terms Or Uncertainty",
                  value: row.dueContext,
                },
                {
                  key: "basis",
                  label: "Acceptance Dispute Or Uncertainty",
                  value: row.obligationContext,
                },
                { key: "recorded", label: "Recorded", value: recorded },
              ]}
            />
          </FormSection>
        </>
      )}
      {section === "source" && (
        <FormSection title="Original Supplied Obligation">
          <RecordFieldList
            fields={[
              ...payableSourceFields
                .filter((f) => row[f.key])
                .map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: row[f.key],
                })),
              { key: "recorded", label: "Recorded", value: recorded },
            ]}
          />
        </FormSection>
      )}
      {section === "purchasing" && (
        <>
          {!row.orderSnapshot && !row.receiptSnapshot && (
            <EmptyState title="No Local Purchasing Association Recorded" />
          )}
          {row.orderSnapshot && (
            <FormSection title="Captured Order Context">
              <RecordFieldList
                fields={[
                  {
                    key: "supplier",
                    label: "Captured Supplier And Version",
                    value: exactVersion ? (
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("purchase.version", {
                          order: row.orderSnapshot.publicId,
                          version: String(row.orderSnapshot.version),
                        })}
                      >
                        {row.orderSnapshot.supplierName} · Version{" "}
                        {row.orderSnapshot.version}
                      </WorkspaceLink>
                    ) : (
                      `${row.orderSnapshot.supplierName} · Version ${row.orderSnapshot.version} · Live Version Unavailable`
                    ),
                  },
                  {
                    key: "issue",
                    label: "Source Issue At Capture",
                    value: row.orderSnapshot.sourceIssueRecorded
                      ? "Recorded"
                      : "Not Recorded",
                  },
                ]}
              />
              <div className="mt-5 grid gap-2 text-sm">
                {row.orderSnapshot.items.map((item) => (
                  <p key={item.lineId}>
                    {item.description} · {item.quantity} {item.unitText}
                  </p>
                ))}
              </div>
            </FormSection>
          )}
          {row.receiptSnapshot && (
            <FormSection title="Captured Goods Receipt Context">
              <RecordFieldList
                fields={[
                  {
                    key: "delivered",
                    label: "Delivered Quantity At Capture",
                    value: `${row.receiptSnapshot.deliveredQuantity} ${row.receiptSnapshot.deliveredUnit}`,
                  },
                  {
                    key: "accepted",
                    label: "Accepted Quantity At Capture",
                    value:
                      row.receiptSnapshot.acceptedQuantity === undefined
                        ? "Not Supplied"
                        : `${row.receiptSnapshot.acceptedQuantity} ${row.receiptSnapshot.decisionUnit ?? "Unit Not Supplied"}`,
                  },
                  {
                    key: "held",
                    label: "Held Quantity At Capture",
                    value:
                      row.receiptSnapshot.heldQuantity === undefined
                        ? "Not Supplied"
                        : `${row.receiptSnapshot.heldQuantity} ${row.receiptSnapshot.decisionUnit ?? "Unit Not Supplied"}`,
                  },
                  {
                    key: "rejected",
                    label: "Rejected Quantity At Capture",
                    value:
                      row.receiptSnapshot.rejectedQuantity === undefined
                        ? "Not Supplied"
                        : `${row.receiptSnapshot.rejectedQuantity} ${row.receiptSnapshot.decisionUnit ?? "Unit Not Supplied"}`,
                  },
                ]}
              />
            </FormSection>
          )}
        </>
      )}
      {section === "history" && (
        <FormSection title="Source Activity History">
          <SourceActivityHistory
            events={row.events}
            options={payableSourceEventOptions}
            timezone={w.facility.timezone}
          />
        </FormSection>
      )}
      {section === "activity" && (
        <FormSection title="Supplier Evidence And Coordination">
          <SourceActivityForm
            initialValue={initialEvent}
            eventCount={row.events.length}
            fieldDefinitions={payableSourceEventFields}
            options={payableSourceEventOptions}
            documents={[]}
            onSave={(input, basis, key) => {
              const saved = payableSourceRepository.evidence(
                row.publicId,
                basis,
                input,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("finance.payableHistory", {
                  payable: publicId,
                }),
              );
              return saved.events.length;
            }}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
