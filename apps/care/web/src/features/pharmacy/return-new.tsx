"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  supplyReturnSchema,
  supplyReturnFields,
  type SupplyReturnInput,
} from "@rikuj/care-contracts/dispensing-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { supplyStore, supplyInScope } from "./supply-repository";
import { supplyReturnRepository } from "./return-repository";
export function SupplyReturnNew({
  initialSupplyId,
}: {
  initialSupplyId?: string;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const supply = supplyStore.useValue();
  const patients = patientStore.useValue();
  const [value, setValue] = useState<SupplyReturnInput>({
    supplyId: initialSupplyId ?? "",
    requestedQuantity: "",
    requestedUnit: "",
    sourceParty: "",
    sourceTimingText: "",
    reason: "",
    sourceContext: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<SupplyReturnInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const eligible = supply.supplies.filter(
    (row) => supplyInScope(row, context) && row.handover,
  );
  const selected = eligible.find((row) => row.publicId === value.supplyId);
  if (initialSupplyId && !selected)
    return (
      <UnavailablePage title="Original Handover Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("pharmacy.returnNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = supplyReturnSchema.safeParse(value);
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
            const saved = supplyReturnRepository.request(
              parsed.data,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("pharmacy.returnDetail", {
                return: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Return Request",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Original Handover">
          <FormSelection
            disabled={Boolean(initialSupplyId)}
            name="supplyId"
            label="Recorded Supply"
            value={value.supplyId}
            error={errors.supplyId}
            options={eligible.map((row) => ({
              value: row.publicId,
              label: (
                " · " +
                patientDisplayName(
                  patients.patients.find(
                    (patient) => patient.publicId === row.patientId,
                  ) ?? {},
                ) +
                " · " +
                row.suppliedDescription
              ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
            }))}
            onValueChange={(supplyId) => change({ supplyId })}
          />
          {selected && (
            <p className="text-sm">
              Recorded Handover: {selected.quantity} {selected.unitText}
            </p>
          )}
        </FormSection>
        <FormSection title="Return Request Source">
          <ConfiguredFields
            fields={supplyReturnFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormActions>
          <Button
            variant="outline"
            type="button"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.push(pageRegistry.build("pharmacy.returns"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Record Return Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
