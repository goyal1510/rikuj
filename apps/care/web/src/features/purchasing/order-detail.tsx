"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { goodsReceiptStore } from "./receipt-repository";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import {
  purchaseOrderFields,
  purchaseOrderItemFields,
} from "@rikuj/care-contracts/purchasing-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import { purchaseRequestStore } from "./request-repository";
import {
  purchaseOrderStore,
  purchaseOrderRepository,
} from "./order-repository";
export function PurchaseOrderDetail({
  publicId,
  version,
  section = "overview",
}: {
  publicId: string;
  version?: number;
  section?: "overview" | "history" | "issue" | "issue-new" | "deliveries";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = purchaseOrderStore.useValue(),
    receipts = goodsReceiptStore.useValue(),
    requests = purchaseRequestStore.useValue();
  const row = state.orders.find(
      (r) => r.publicId === publicId && inLocalScope(r, context),
    ),
    current =
      version !== undefined
        ? row?.versions.find((v) => v.version === version)
        : row?.versions.at(-1);
  const pageKey =
    version !== undefined
      ? section === "issue"
        ? "purchase.versionIssue"
        : section === "issue-new"
          ? "purchase.versionIssueNew"
          : section === "deliveries"
            ? "purchase.versionDeliveries"
            : "purchase.version"
      : section === "history"
        ? "purchase.orderHistory"
        : section === "deliveries"
          ? "purchase.orderDeliveries"
          : "purchase.order";
  const [fact, setFact] = useState({
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [key, setKey] = useState(() => crypto.randomUUID()),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  if (!row || !current || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Order Version Not Available In This Workspace" />
    );
  const latest = current.version === row.versions.at(-1)!.version;
  const parameters = { order: publicId, version: String(current.version) };
  const deliveries = receipts.deliveries.filter(
    (r) =>
      r.orderId === publicId &&
      r.orderVersion === current.version &&
      inLocalScope(r, context) &&
      current.items.some((i) => i.lineId === r.lineId),
  );
  const recorded = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          latest &&
          pageRegistry.isVisible("purchase.edit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("purchase.edit", { order: publicId })}
              >
                <ActionIcon intent="create" />
                New Version
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("purchase.orderHistory", {
                  order: publicId,
                })}
              >
                <ActionIcon intent="history" />
                All Versions
              </WorkspaceLink>
            </DropdownMenuItem>
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("purchase.order", {
                    order: publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Current Version
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {version === undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("purchase.version", parameters)}
                >
                  <ActionIcon intent="open" />
                  Exact Version {current.version}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {latest &&
              !current.sourceIssue &&
              section !== "issue-new" &&
              pageRegistry.isVisible(
                "purchase.versionIssueNew",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build(
                      "purchase.versionIssueNew",
                      parameters,
                    )}
                  >
                    <ActionIcon intent="record" />
                    Record Source Issue
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {current.sourceIssue &&
              pageRegistry.isVisible(
                "purchase.receiptForVersion",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build(
                      "purchase.receiptForVersion",
                      parameters,
                    )}
                  >
                    <ActionIcon intent="record" />
                    Record Delivery
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Order Information">
        <RecordFieldList
          fields={[
            {
              key: "supplier",
              label: "Supplier For This Version",
              value: current.supplierName,
            },
            { key: "version", label: "Version", value: current.version },
            {
              key: "issue",
              label: "Issue Source",
              value: current.sourceIssue
                ? "Source Issue Recorded"
                : "No Source Issue Recorded",
            },
            {
              key: "recorded",
              label: "Version Recorded",
              value: recorded(current),
            },
          ]}
        />
      </FormSection>
      {section === "overview" ? (
        <>
          <FormSection title="Order Context">
            <RecordFieldList
              fields={[
                ...purchaseOrderFields
                  .filter((f) => f.key !== "supplierName" && current[f.key])
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: current[f.key],
                  })),
                ...(current.changeReason
                  ? [
                      {
                        key: "reason",
                        label: "Change Reason",
                        value: current.changeReason,
                      },
                    ]
                  : []),
              ]}
            />
          </FormSection>
          <FormSection title="Ordered Items">
            {current.items.map((item) => (
              <article
                key={item.lineId}
                className="rounded-md border p-4 text-sm"
              >
                <h3 className="mb-3 font-medium">{item.description}</h3>
                <RecordFieldList
                  fields={purchaseOrderItemFields
                    .filter((f) => f.key !== "description" && item[f.key])
                    .map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: item[f.key],
                    }))}
                />
                {item.requestLinks.length > 0 && (
                  <div className="mt-4 grid gap-2">
                    {item.requestLinks.map((link) => {
                      const request = requests.requests.find(
                          (r) =>
                            r.publicId === link.requestId &&
                            inLocalScope(r, context),
                        ),
                        sourceItem = request?.items.find(
                          (r) => r.publicId === link.itemId,
                        );
                      return (
                        <div key={`${link.requestId}/${link.itemId}`}>
                          {request && sourceItem ? (
                            <WorkspaceLink
                              className="font-medium text-primary hover:underline"
                              href={pageRegistry.build(
                                "purchase.requestItems",
                                { request: request.publicId },
                              )}
                            >
                              {request.requestingFunction} ·{" "}
                              {sourceItem.description}
                            </WorkspaceLink>
                          ) : (
                            <p className="text-muted-foreground">
                              Linked Request Item Not Currently Available
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </article>
            ))}
          </FormSection>
        </>
      ) : section === "history" ? (
        <FormSection title="Version History">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("purchase.version", {
                    order: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.supplierName} · ${v.sourceIssue ? "Source Issue Recorded" : "No Source Issue Recorded"}`,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Draft",
            }))}
          />
        </FormSection>
      ) : section === "deliveries" ? (
        <FormSection title="Deliveries For This Version">
          {deliveries.length ? (
            deliveries.map((delivery) => (
              <WorkspaceLink
                key={delivery.publicId}
                className="grid gap-2 rounded-md border p-4 text-sm hover:bg-accent"
                href={pageRegistry.build("purchase.receiptDetail", {
                  receipt: delivery.publicId,
                })}
              >
                <span className="font-medium">
                  {delivery.deliveredDescription}
                </span>
                <span>
                  {delivery.deliveredQuantity} {delivery.deliveredUnit}
                </span>
                <span>
                  {delivery.acceptance
                    ? "Source Acceptance Recorded"
                    : "No Source Acceptance Recorded"}
                </span>
              </WorkspaceLink>
            ))
          ) : (
            <EmptyState title="No Deliveries Recorded For This Version" />
          )}
        </FormSection>
      ) : current.sourceIssue ? (
        <FormSection title="Recorded Source Issue">
          <RecordFieldList
            fields={[
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: current.sourceIssue![f.key],
              })),
              {
                key: "recorded",
                label: "Recorded",
                value: recorded(current.sourceIssue),
              },
            ]}
          />
        </FormSection>
      ) : section === "issue-new" && latest ? (
        <form
          noValidate
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              purchaseOrderRepository.recordSourceIssue(
                publicId,
                current.version,
                fact,
                context,
                key,
              );
              clear();
              setDirty(false);
              setError("");
              router.replace(
                pageRegistry.build("purchase.versionIssue", parameters),
              );
            } catch (e) {
              setError(validationMessage(e, "Unable To Record Source Issue"));
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormSection title="Source Issue Evidence">
            <ConfiguredFields
              fields={sourceEvidenceFieldDefinitions}
              values={fact}
              onValueChange={(field, text) => {
                setFact({ ...fact, [field]: text });
                setDirty(true);
                setKey(crypto.randomUUID());
              }}
            />
          </FormSection>
          <FormActions>
            <Button type="submit">Record Source Issue</Button>
          </FormActions>
        </form>
      ) : (
        <EmptyState
          title={
            section === "issue-new"
              ? "Only The Current Version Can Record A New Source Issue"
              : "No Source Issue Recorded For This Version"
          }
        />
      )}
    </PageLayout>
  );
}
