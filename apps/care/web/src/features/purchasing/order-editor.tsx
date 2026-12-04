"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  purchaseOrderSchema,
  purchaseOrderFields,
  purchaseOrderItemFields,
  type PurchaseOrderInput,
} from "@rikuj/care-contracts/purchasing-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { purchaseRequestStore } from "./request-repository";
import {
  purchaseOrderStore,
  purchaseOrderRepository,
} from "./order-repository";
import { pageRegistry } from "../../config/navigation";
export function PurchaseOrderEditor({
  publicId,
  requestId,
}: {
  publicId?: string;
  requestId?: string;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = purchaseOrderStore.useValue();
  const requests = purchaseRequestStore
    .useValue()
    .requests.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const existing = state.orders.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const latest = existing?.versions.at(-1);
  const source = requests.find((row) => row.publicId === requestId);
  const [basis] = useState(latest?.version ?? 0);
  const [value, setValue] = useState<PurchaseOrderInput>(() =>
    latest
      ? {
          supplierName: latest.supplierName,
          deliveryLocation: latest.deliveryLocation,
          referenceText: latest.referenceText,
          termsText: latest.termsText,
          changeReason: "",
          items: latest.items.map((item) => ({ ...item })),
        }
      : {
          supplierName: "",
          deliveryLocation: source?.destinationText ?? "",
          items: source
            ? source.items.map((item) => ({
                description: item.description,
                quantity: item.quantity,
                unitText: item.unitText,
                productId: item.productId,
                specification: item.specification,
                requestLinks: [
                  { requestId: source.publicId, itemId: item.publicId },
                ],
                associationBasis: "",
              }))
            : [
                {
                  description: "",
                  quantity: "",
                  unitText: "",
                  requestLinks: [],
                },
              ],
        },
  );
  const [keys, setKeys] = useState(() =>
    value.items.map(() => crypto.randomUUID()),
  );
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<PurchaseOrderInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  const changeItem = (
    index: number,
    patch: Partial<PurchaseOrderInput["items"][number]>,
  ) =>
    change({
      items: value.items.map((item, pos) =>
        pos === index ? { ...item, ...patch } : item,
      ),
    });
  if ((publicId && !existing) || (requestId && !source))
    return (
      <UnavailablePage title="Order Context Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            publicId
              ? "purchase.edit"
              : requestId
                ? "purchase.forRequest"
                : "purchase.new",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = purchaseOrderSchema.safeParse(value);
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
            const row = purchaseOrderRepository.save(
              parsed.data,
              context,
              key,
              publicId,
              basis,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("purchase.order", { order: row.publicId }),
            );
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unable To Save Order");
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Order Context">
          <ConfiguredFields
            fields={purchaseOrderFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {publicId && (
            <ConfiguredFields
              fields={[
                {
                  key: "changeReason",
                  label: "Reason For New Version",
                  mode: "area",
                },
              ]}
              values={value}
              errors={errors}
              onValueChange={(_, text) => change({ changeReason: text })}
            />
          )}
        </FormSection>
        <FormSection title="Order Lines">
          {value.items.map((item, index) => (
            <fieldset
              key={keys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Order Line {index + 1}
              </legend>
              <ConfiguredFields
                fields={purchaseOrderItemFields}
                values={item}
                errors={Object.fromEntries(
                  purchaseOrderItemFields.map((field) => [
                    field.key,
                    errors[`items.${index}.${field.key}`],
                  ]),
                )}
                onValueChange={(key, text) =>
                  changeItem(index, { [key]: text })
                }
              />
              <FormMultiSelection
                name={`request-links-${index}`}
                label="Requested Items"
                values={item.requestLinks.map(
                  (link) => `${link.requestId}:${link.itemId}`,
                )}
                options={requests.flatMap((request) =>
                  request.items.map((line) => ({
                    value: `${request.publicId}:${line.publicId}`,
                    label: (
                      " · " +
                      line.description +
                      " · " +
                      line.quantity +
                      " " +
                      line.unitText
                    ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                  })),
                )}
                onValuesChange={(values) =>
                  changeItem(index, {
                    requestLinks: values.map((value) => {
                      const [requestId, itemId] = value.split(":");
                      return { requestId: requestId!, itemId: itemId! };
                    }),
                  })
                }
              />
              <Button
                type="button"
                variant="ghost"
                className="w-fit"
                onClick={() => {
                  change({
                    items: value.items.filter((_, pos) => pos !== index),
                  });
                  setKeys(keys.filter((_, pos) => pos !== index));
                }}
              >
                Remove Order Line
              </Button>
            </fieldset>
          ))}
          {errors.items && (
            <p role="alert" className="text-sm text-destructive">
              {errors.items}
            </p>
          )}
          <Button
            type="button"
            variant="outline"
            className="w-fit"
            onClick={() => {
              change({
                items: [
                  ...value.items,
                  {
                    description: "",
                    quantity: "",
                    unitText: "",
                    requestLinks: [],
                  },
                ],
              });
              setKeys([...keys, crypto.randomUUID()]);
            }}
          >
            Add Order Line
          </Button>
        </FormSection>
        <FormActions>
          <Button type="submit">
            {publicId ? "Save New Version" : "Save Order Draft"}
          </Button>
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={
                publicId
                  ? pageRegistry.build("purchase.order", { order: publicId })
                  : pageRegistry.build("purchase.orders")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          {error && <ReloadRecordButton onDiscard={() => clear()} />}
        </FormActions>
      </form>
    </PageLayout>
  );
}
