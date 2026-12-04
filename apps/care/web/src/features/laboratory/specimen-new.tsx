"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  specimenInputSchema,
  specimenSourceFields,
  type SpecimenInput,
  type LabRequestView,
} from "@rikuj/care-contracts/laboratory-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import { laboratoryRepository, laboratoryStore } from "./local-repository";
export function SpecimenNew({ request }: { request: LabRequestView }) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = laboratoryStore.useValue();
  const [value, setValue] = useState<SpecimenInput>({
    requestId: request.publicId,
    itemIds: [],
    labelText: "",
    materialText: "",
    sourceContext: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const change = (patch: Partial<SpecimenInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = specimenInputSchema.safeParse(value);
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
          const saved = laboratoryRepository.collect(parsed.data, context, key);
          clear();
          setDirty(false);
          router.push(
            pageRegistry.build("lab.specimen", { specimen: saved.publicId }),
          );
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Unable To Record Collection",
          );
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSection title="Record Collection">
        <FormMultiSelection
          name="itemIds"
          label="Accepted Test Items"
          values={value.itemIds}
          error={errors.itemIds}
          options={request.items
            .filter((item) => item.decision?.disposition === "accepted")
            .map((item) => ({ value: item.publicId, label: item.name }))}
          onValuesChange={(itemIds) => change({ itemIds })}
        />
        <FormSelection
          name="replacementOf"
          label="Prior Specimen"
          value={value.replacementOf ?? "none"}
          options={[
            { value: "none", label: "Not A Recollection" },
            ...state.specimens
              .filter((row) => row.requestId === request.publicId)
              .map((row) => ({
                value: row.publicId,
                label: (" · " + row.labelText).replace(
                  /^[ ·:—–]+|[ ·:—–]+$/g,
                  "",
                ),
              })),
          ]}
          onValueChange={(replacementOf) =>
            change({
              replacementOf:
                replacementOf === "none" ? undefined : replacementOf,
              replacementReason: undefined,
            })
          }
        />
        {specimenSourceFields
          .filter(
            (field) => field.key !== "replacementReason" || value.replacementOf,
          )
          .map((field) => (
            <FormField
              key={field.key}
              name={field.key}
              label={field.label}
              error={errors[field.key]}
            >
              {(props) =>
                field.mode === "area" ? (
                  <Textarea
                    {...props}
                    value={value[field.key] ?? ""}
                    onChange={(event) =>
                      change({ [field.key]: event.target.value })
                    }
                  />
                ) : (
                  <Input
                    {...props}
                    type={field.mode}
                    value={value[field.key] ?? ""}
                    onChange={(event) =>
                      change({ [field.key]: event.target.value })
                    }
                  />
                )
              }
            </FormField>
          ))}
      </FormSection>
      <FormActions>
        <Button type="submit">Record Collection</Button>
      </FormActions>
    </form>
  );
}
