"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { purchaseOrderStore } from "./order-repository";
import { Button } from "@rikuj/ui/button";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import {
  purchaseRequestFields,
  purchaseRequestItemFields,
} from "@rikuj/care-contracts/purchasing-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { purchaseRequestStore } from "./request-repository";
import { requestOrderVersions } from "./request-order-projection";
export function PurchaseRequestDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "items" | "orders";
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = purchaseRequestStore.useValue(),
    orders = purchaseOrderStore.useValue();
  const row = state.requests.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const pageKey =
    section === "overview"
      ? "purchase.requestDetail"
      : section === "items"
        ? "purchase.requestItems"
        : "purchase.requestOrders";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Purchase Request Not Available In This Workspace" />
    );
  const related = requestOrderVersions(row, orders.orders);
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          pageRegistry.isVisible("purchase.forRequest", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("purchase.forRequest", {
                  request: publicId,
                })}
              >
                <ActionIcon intent="prepare" />
                Prepare Order
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <FormSection title="Request Information">
        <RecordFieldList
          fields={[
            {
              key: "function",
              label: "Requesting Function",
              value: row.requestingFunction,
            },
            {
              key: "location",
              label: "Required Location",
              value: row.destinationText,
            },
            { key: "items", label: "Requested Items", value: row.items.length },
            {
              key: "recorded",
              label: "Recorded",
              value: `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === row.recordedBy)?.name ?? "Recording Account Unavailable"}`,
            },
          ]}
        />
      </FormSection>
      {section === "overview" ? (
        <FormSection title="Request Context">
          <RecordFieldList
            fields={purchaseRequestFields
              .filter(
                (f) =>
                  !["requestingFunction", "destinationText"].includes(f.key) &&
                  row[f.key],
              )
              .map((f) => ({
                key: f.key,
                label: f.label,
                value:
                  f.key === "neededOn"
                    ? formatCivilDate(row.neededOn!)
                    : row[f.key],
              }))}
          />
        </FormSection>
      ) : section === "items" ? (
        <FormSection title="Requested Items">
          {row.items.map((item) => (
            <article
              key={item.publicId}
              className="rounded-md border p-4 text-sm"
            >
              <h3 className="mb-3 font-medium">{item.description}</h3>
              <RecordFieldList
                fields={purchaseRequestItemFields
                  .filter((f) => f.key !== "description" && item[f.key])
                  .map((f) => ({
                    key: f.key,
                    label: f.label,
                    value: item[f.key],
                  }))}
              />
            </article>
          ))}
        </FormSection>
      ) : (
        <FormSection title="Related Order Versions">
          {related.length ? (
            related.map(({ orderId, version, items }) => (
              <article
                key={`${orderId}/${version.version}`}
                className="grid gap-3 rounded-md border p-4 text-sm"
              >
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("purchase.version", {
                    order: orderId,
                    version: String(version.version),
                  })}
                >
                  {version.supplierName} · Version {version.version}
                </WorkspaceLink>
                <RecordFieldList
                  fields={[
                    {
                      key: "source",
                      label: "Issue Source",
                      value: version.sourceIssue
                        ? "Source Issue Recorded"
                        : "No Source Issue Recorded",
                    },
                    {
                      key: "items",
                      label: "Linked Ordered Items",
                      value: items.map((r) => r.description).join(" · "),
                    },
                    {
                      key: "recorded",
                      label: "Version Recorded",
                      value: formatInstant(
                        version.recordedAt,
                        w.facility.timezone,
                      ),
                    },
                  ]}
                />
              </article>
            ))
          ) : (
            <EmptyState title="No Linked Order Versions" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
