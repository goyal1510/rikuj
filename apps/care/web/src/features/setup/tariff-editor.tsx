"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  tariffInputSchema,
  type TariffInput,
  type TariffView,
  type TariffVersionView,
} from "@rikuj/care-contracts/tariff-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Checkbox } from "@rikuj/ui/checkbox";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { directoryStore } from "../directories/local-repository";
import { operatingDate } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { tariffRepository, tariffInput } from "./tariff-repository";
export function TariffEditor({
  tariffId,
  version,
  onSaved,
  onCancel,
}: {
  tariffId?: string;
  version?: TariffVersionView;
  onSaved?: (tariff: TariffView) => void;
  onCancel?: () => void;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const directory = directoryStore.useValue();
  const [values, setValues] = useState<TariffInput>(() =>
    version
      ? tariffInput(version)
      : {
          name: "",
          effectiveFrom: operatingDate,
          openEnded: true,
          currency: "INR",
          items: [{ targetKind: "service", targetId: "" }],
        },
  );
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [key] = useState(() => crypto.randomUUID());
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const current = directory.entries.filter(
    (entry) =>
      entry.organizationId === context.organizationId &&
      entry.facilityIds.includes(context.facilityId) &&
      (entry.kind === "services" || entry.kind === "products"),
  );
  const change = (next: TariffInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
  };
  const field = (
    name: "name" | "effectiveFrom" | "effectiveUntil" | "sourceReference",
    label: string,
    type = "text",
  ) => (
    <FormField name={name} label={label} error={errors[name]}>
      {(props) => (
        <Input
          {...props}
          type={type}
          value={values[name] ?? ""}
          onInput={(event) =>
            change({ ...values, [name]: event.currentTarget.value })
          }
        />
      )}
    </FormField>
  );
  const content = (
    <form
      ref={form}
      noValidate
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        if (busy.current) return;
        const parsed = tariffInputSchema.safeParse(values);
        if (!parsed.success) {
          setErrors(
            Object.fromEntries(
              parsed.error.issues.map((issue) => [
                issue.path.join("."),
                issue.message,
              ]),
            ),
          );
          requestAnimationFrame(() =>
            form.current
              ?.querySelector<HTMLElement>('[aria-invalid="true"]')
              ?.focus(),
          );
          return;
        }
        try {
          busy.current = true;
          const saved = tariffRepository.save(
            parsed.data,
            context,
            key,
            tariffId,
            version?.version ?? 0,
          );
          setDirty(false);
          clearDirty();
          if (onSaved) onSaved(saved);
          else
            router.replace(
              pageRegistry.build("admin.rateDetail", {
                tariff: saved.publicId,
              }),
            );
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Unable To Save Rate Draft",
          );
        } finally {
          busy.current = false;
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSection title="Tariff Details">
        {field("name", "Tariff Name")}
        <div className="grid gap-5 sm:grid-cols-2">
          {field("effectiveFrom", "Start Date", "date")}
          {!values.openEnded &&
            field("effectiveUntil", "End Date (Excluded)", "date")}
        </div>
        <label className="flex items-center gap-2 text-sm">
          <Checkbox
            checked={values.openEnded}
            onCheckedChange={(checked) =>
              change({
                ...values,
                openEnded: checked === true,
                effectiveUntil:
                  checked === true ? undefined : values.effectiveUntil,
              })
            }
          />
          No End Date
        </label>
        <p className="text-sm">Currency: INR</p>
        {field("sourceReference", "Source Reference")}
      </FormSection>
      <FormSection title="Rate Items">
        {values.items.map((item, index) => (
          <fieldset key={index} className="grid gap-4 rounded-md border p-4">
            <legend className="px-2 text-sm font-medium">
              Rate Item {index + 1}
            </legend>
            <SelectionChip
              label={`Rate Item ${index + 1} Target`}
              value={item.targetId ? `${item.targetKind}:${item.targetId}` : ""}
              options={current.map((entry) => ({
                value: `${entry.kind === "services" ? "service" : "product"}:${entry.publicId}`,
                label: `${entry.name}${entry.status === "inactive" ? " · Inactive" : ""}`,
              }))}
              onValueChange={(choice) => {
                const cut = choice.indexOf(":");
                const targetKind = choice.slice(0, cut) as
                  "service" | "product";
                change({
                  ...values,
                  items: values.items.map((old, position) =>
                    position === index
                      ? { ...old, targetKind, targetId: choice.slice(cut + 1) }
                      : old,
                  ),
                });
              }}
            />
            {errors[`items.${index}.targetId`] && (
              <p className="text-sm text-destructive" role="alert">
                {errors[`items.${index}.targetId`]}
              </p>
            )}
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["unitPrice", "Unit Price"],
                  ["priceUnit", "Price Unit"],
                  ["sourceItemCode", "Source Item Code"],
                ] as const
              ).map(([name, label]) => (
                <FormField
                  key={name}
                  name={`items.${index}.${name}`}
                  label={label}
                  error={errors[`items.${index}.${name}`]}
                >
                  {(props) => (
                    <Input
                      {...props}
                      inputMode={name === "unitPrice" ? "decimal" : undefined}
                      value={item[name] ?? ""}
                      onInput={(event) =>
                        change({
                          ...values,
                          items: values.items.map((old, position) =>
                            position === index
                              ? { ...old, [name]: event.currentTarget.value }
                              : old,
                          ),
                        })
                      }
                    />
                  )}
                </FormField>
              ))}
            </div>
            <FormField
              name={`items.${index}.inclusions`}
              label="Inclusions And Source Context"
              error={errors[`items.${index}.inclusions`]}
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={item.inclusions ?? ""}
                  onChange={(event) =>
                    change({
                      ...values,
                      items: values.items.map((old, position) =>
                        position === index
                          ? { ...old, inclusions: event.target.value }
                          : old,
                      ),
                    })
                  }
                />
              )}
            </FormField>
            <Button
              type="button"
              variant="ghost"
              className="w-fit"
              onClick={() =>
                change({
                  ...values,
                  items: values.items.filter(
                    (_, position) => position !== index,
                  ),
                })
              }
            >
              Remove Item {index + 1}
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
          className="w-fit"
          variant="outline"
          onClick={() =>
            change({
              ...values,
              items: [...values.items, { targetKind: "service", targetId: "" }],
            })
          }
        >
          Add Rate Item
        </Button>
      </FormSection>
      <FormActions>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (w.canNavigate()) {
              clearDirty();
              setDirty(false);
              if (onCancel) onCancel();
              else router.push(pageRegistry.build("admin.rates"));
            }
          }}
        >
          Cancel
        </Button>
        <Button type="submit">Save Draft Version</Button>
      </FormActions>
    </form>
  );
  if (onSaved) return content;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("admin.rateNew").title}
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("admin.rates")}>
              <ActionIcon intent="open" />
              Rates And Funding
            </WorkspaceLink>
          </Button>
        }
      />
      {content}
    </PageLayout>
  );
}
