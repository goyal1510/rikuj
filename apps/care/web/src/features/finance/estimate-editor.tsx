"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  estimateInputSchema,
  estimateFields,
  billingPriceFields,
  type EstimateInput,
} from "@rikuj/care-contracts/billing-preparation-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { planStore } from "../clinical/plan-repository";
import { estimateStore, estimateRepository } from "./estimate-repository";
import { pageRegistry } from "../../config/navigation";
export function EstimateEditor({
  publicId,
  planId,
  planVersion,
}: {
  publicId?: string;
  planId?: string;
  planVersion?: number;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = estimateStore.useValue();
  const plans = planStore
    .useValue()
    .plans.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId,
    );
  const patients = patientStore
    .useValue()
    .patients.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    );
  const existing = state.estimates.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const latest = existing?.versions.at(-1);
  const source = plans.find((row) => row.publicId === planId);
  const sourceVersion = source?.versions.find(
    (row) => row.version === planVersion,
  );
  const [basis] = useState(latest?.version ?? 0);
  const [value, setValue] = useState<EstimateInput>(() =>
    latest
      ? {
          ...latest.data,
          changeReason: "",
          items: latest.data.items.map((item) => ({
            ...item,
            planLinks: item.planLinks.map((link) => ({ ...link })),
          })),
        }
      : {
          patientId: source?.patientId ?? "",
          title: sourceVersion?.title ?? "",
          currency: "INR",
          pricingContext: "",
          items: sourceVersion
            ? sourceVersion.items.map((item) => ({
                description: item.name,
                planLinks: [
                  {
                    planId: source!.publicId,
                    planVersion: sourceVersion.version,
                    itemVersionId: item.versionId,
                    associationBasis: "",
                  },
                ],
              }))
            : [{ description: "", planLinks: [] }],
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
  const change = (patch: Partial<EstimateInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const changeItem = (
    index: number,
    patch: Partial<EstimateInput["items"][number]>,
  ) =>
    change({
      items: value.items.map((item, pos) =>
        pos === index ? { ...item, ...patch } : item,
      ),
    });
  if ((publicId && !existing) || (planId && (!source || !sourceVersion)))
    return (
      <UnavailablePage title="Estimate Context Not Available In This Workspace" />
    );
  const plannedItems = plans
    .filter((plan) => plan.patientId === value.patientId)
    .flatMap((plan) =>
      plan.versions.flatMap((version) =>
        version.items.map((item) => ({
          value: `${plan.publicId}:${version.version}:${item.versionId}`,
          label: (" · Version " + version.version + " · " + item.name).replace(
            /^[ ·:—–]+|[ ·:—–]+$/g,
            "",
          ),
          planId: plan.publicId,
          planVersion: version.version,
          itemVersionId: item.versionId,
        })),
      ),
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            publicId
              ? "finance.estimateEdit"
              : planId
                ? "finance.estimateForPlan"
                : "finance.estimateNew",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = estimateInputSchema.safeParse(value);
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
            const saved = estimateRepository.save(
              parsed.data,
              context,
              key,
              publicId,
              basis,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.estimate", {
                estimate: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Estimate",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Estimate Details">
          <FormSelection
            name="patient"
            label="Patient"
            value={value.patientId}
            disabled={!!existing || !!source}
            error={errors.patientId}
            options={patients.map((row) => ({
              value: row.publicId,
              label: (" · " + patientDisplayName(row)).replace(
                /^[ ·:—–]+|[ ·:—–]+$/g,
                "",
              ),
            }))}
            onValueChange={(patientId) =>
              change({
                patientId,
                items: value.items.map((item) => ({ ...item, planLinks: [] })),
              })
            }
          />
          <ConfiguredFields
            fields={estimateFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {existing && (
            <ConfiguredFields
              fields={[
                {
                  key: "changeReason",
                  label: "Reason For Estimate Revision",
                  mode: "area",
                },
              ]}
              values={value}
              errors={errors}
              onValueChange={(_, text) => change({ changeReason: text })}
            />
          )}
        </FormSection>
        <FormSection title="Estimate Items">
          {value.items.map((item, index) => (
            <fieldset
              key={keys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Estimate Item {index + 1}
              </legend>
              <ConfiguredFields
                fields={billingPriceFields}
                values={item}
                errors={Object.fromEntries(
                  billingPriceFields.map((field) => [
                    field.key,
                    errors[`items.${index}.${field.key}`],
                  ]),
                )}
                onValueChange={(key, text) =>
                  changeItem(index, { [key]: text })
                }
              />
              <FormMultiSelection
                name={`planned-${index}`}
                label="Exact Planned Items"
                values={item.planLinks.map(
                  (link) =>
                    `${link.planId}:${link.planVersion}:${link.itemVersionId}`,
                )}
                options={plannedItems}
                onValuesChange={(values) =>
                  changeItem(index, {
                    planLinks: values.map((value) => {
                      const selected = plannedItems.find(
                        (item) => item.value === value,
                      )!;
                      const prior = item.planLinks.find(
                        (link) =>
                          `${link.planId}:${link.planVersion}:${link.itemVersionId}` ===
                          value,
                      );
                      return {
                        planId: selected.planId,
                        planVersion: selected.planVersion,
                        itemVersionId: selected.itemVersionId,
                        associationBasis: prior?.associationBasis ?? "",
                      };
                    }),
                  })
                }
              />
              {item.planLinks.map((link, position) => (
                <div
                  key={`${link.planId}:${link.planVersion}:${link.itemVersionId}`}
                  className="grid gap-2"
                >
                  <WorkspaceLink
                    className="w-fit text-sm text-primary hover:underline"
                    href={pageRegistry.build("clinical.planVersion", {
                      plan: link.planId,
                      version: String(link.planVersion),
                    })}
                  >{pageRegistry.recordLabel("clinical.planVersion")} · Version {link.planVersion}</WorkspaceLink>
                  <ConfiguredFields
                    fields={[
                      {
                        key: "associationBasis",
                        label: "Planned Item Association Basis",
                        mode: "area",
                      },
                    ]}
                    values={link}
                    errors={{
                      associationBasis:
                        errors[
                          `items.${index}.planLinks.${position}.associationBasis`
                        ],
                    }}
                    onValueChange={(_, text) =>
                      changeItem(index, {
                        planLinks: item.planLinks.map((old, pos) =>
                          pos === position
                            ? { ...old, associationBasis: text }
                            : old,
                        ),
                      })
                    }
                  />
                </div>
              ))}
              <Button
                variant="ghost"
                type="button"
                className="w-fit"
                onClick={() => {
                  change({
                    items: value.items.filter((_, pos) => pos !== index),
                  });
                  setKeys(keys.filter((_, pos) => pos !== index));
                }}
              >
                Remove Estimate Item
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
                items: [...value.items, { description: "", planLinks: [] }],
              });
              setKeys([...keys, crypto.randomUUID()]);
            }}
          >
            Add Estimate Item
          </Button>
        </FormSection>
        <FormActions>
          <Button type="submit">
            {existing ? "Save Estimate Revision" : "Save Estimate Draft"}
          </Button>
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={
                existing
                  ? pageRegistry.build("finance.estimate", {
                      estimate: existing.publicId,
                    })
                  : pageRegistry.build("finance.estimates")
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
