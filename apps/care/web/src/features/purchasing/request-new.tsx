"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  purchaseRequestSchema,
  purchaseRequestFields,
  purchaseRequestItemFields,
  type PurchaseRequestInput,
} from "@rikuj/care-contracts/purchasing-view";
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
import { purchaseRequestRepository } from "./request-repository";
export function PurchaseRequestNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const directory = directoryStore.useValue();
  const [value, setValue] = useState<PurchaseRequestInput>({
    requestingFunction: "",
    destinationText: "",
    reason: "",
    items: [{ description: "", quantity: "", unitText: "" }],
  });
  const [keys, setKeys] = useState(() => [crypto.randomUUID()]);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<PurchaseRequestInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const changeItem = (
    index: number,
    patch: Partial<PurchaseRequestInput["items"][number]>,
  ) =>
    change({
      items: value.items.map((item, position) =>
        position === index ? { ...item, ...patch } : item,
      ),
    });
  const products = directory.entries.filter(
    (row) =>
      row.kind === "products" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("purchase.requestNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = purchaseRequestSchema.safeParse(value);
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
            const saved = purchaseRequestRepository.create(
              parsed.data,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("purchase.requestDetail", {
                request: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Save Purchase Request",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Request Context">
          <ConfiguredFields
            fields={purchaseRequestFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormSection title="Requested Items">
          {value.items.map((item, index) => (
            <fieldset
              key={keys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Requested Item {index + 1}
              </legend>
              <FormSelection
                name={`product-${index}`}
                label="Catalogue Product"
                value={item.productId ?? "none"}
                options={[
                  { value: "none", label: "Not Linked" },
                  ...products.map((row) => ({
                    value: row.publicId,
                    label: row.name,
                  })),
                ]}
                onValueChange={(id) => {
                  const row = products.find((row) => row.publicId === id);
                  changeItem(index, {
                    productId: row?.publicId,
                    description: row?.name ?? item.description,
                  });
                }}
              />
              <ConfiguredFields
                fields={purchaseRequestItemFields}
                values={item}
                errors={Object.fromEntries(
                  purchaseRequestItemFields.map((field) => [
                    field.key,
                    errors[`items.${index}.${field.key}`],
                  ]),
                )}
                onValueChange={(key, text) =>
                  changeItem(index, { [key]: text })
                }
              />
              <Button
                variant="ghost"
                type="button"
                className="w-fit"
                onClick={() => {
                  change({
                    items: value.items.filter(
                      (_, position) => position !== index,
                    ),
                  });
                  setKeys(keys.filter((_, position) => position !== index));
                }}
              >
                Remove Requested Item
              </Button>
            </fieldset>
          ))}
          {errors.items && (
            <p role="alert" className="text-sm text-destructive">
              {errors.items}
            </p>
          )}
          <Button
            variant="outline"
            type="button"
            className="w-fit"
            onClick={() => {
              change({
                items: [
                  ...value.items,
                  { description: "", quantity: "", unitText: "" },
                ],
              });
              setKeys([...keys, crypto.randomUUID()]);
            }}
          >
            Add Requested Item
          </Button>
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.push(pageRegistry.build("purchase.requests"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Save Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
