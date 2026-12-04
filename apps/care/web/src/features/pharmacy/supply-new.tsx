"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  supplyInputSchema,
  supplyFields,
  type SupplyInput,
} from "@rikuj/care-contracts/dispensing-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import { stockStore } from "../stock/local-repository";
import { pageRegistry } from "../../config/navigation";
import { supplyRepository } from "./supply-repository";
export function SupplyNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const prescriptions = prescriptionStore.useValue();
  const stock = stockStore.useValue();
  const [value, setValue] = useState<SupplyInput>({
    prescriptionId: "",
    prescriptionVersion: 1,
    lineId: "",
    suppliedDescription: "",
    quantity: "",
    unitText: "",
    sourceParty: "",
    sourceTimingText: "",
    sourceContext: "",
    matchBasis: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<SupplyInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const options = prescriptions.prescriptions
    .filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId &&
        patients.patients.some(
          (patient) =>
            patient.publicId === row.patientId &&
            patient.organizationId === context.organizationId &&
            patient.facilityIds.includes(context.facilityId),
        ),
    )
    .flatMap((row) => {
      const issued = row.versions.filter((entry) => entry.issued).at(-1);
      return issued
        ? issued.data.items.map((line) => ({
            record: row,
            version: issued,
            line,
            key: JSON.stringify([row.publicId, issued.version, line.lineId]),
          }))
        : [];
    });
  const selected = options.find(
    (row) =>
      row.record.publicId === value.prescriptionId &&
      row.version.version === value.prescriptionVersion &&
      row.line.lineId === value.lineId,
  );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("pharmacy.new").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = supplyInputSchema.safeParse(value);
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
            const saved = supplyRepository.prepare(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("pharmacy.detail", { supply: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Prepare Supply Record",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Issued Instruction">
          <FormSelection
            name="instruction"
            label="Issued Prescription Item"
            value={selected?.key ?? ""}
            error={errors.prescriptionId ?? errors.lineId}
            options={options.map((row) => ({
              value: row.key,
              label: (
                " · Version " +
                row.version.version +
                " · " +
                patientDisplayName(
                  patients.patients.find(
                    (patient) => patient.publicId === row.record.patientId,
                  )!,
                ) +
                " · " +
                row.line.medicationText
              ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
            }))}
            onValueChange={(key) => {
              const row = options.find((row) => row.key === key);
              if (row)
                change({
                  prescriptionId: row.record.publicId,
                  prescriptionVersion: row.version.version,
                  lineId: row.line.lineId,
                });
            }}
          />
          {selected && (
            <div className="grid gap-2 text-sm">
              <p className="font-medium">{selected.line.medicationText}</p>
              <p className="whitespace-pre-wrap">
                {selected.line.directionsText}
              </p>
              {selected.line.quantity && (
                <p>
                  Prescribed: {selected.line.quantity}{" "}
                  {selected.line.quantityUnit}
                </p>
              )}
            </div>
          )}
        </FormSection>
        <FormSection title="Prepared Supply Context">
          <ConfiguredFields
            fields={supplyFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          <FormSelection
            name="holdingId"
            label="Source Stock Holding"
            value={value.holdingId ?? "none"}
            options={[
              { value: "none", label: "Not Linked" },
              ...stock.holdings
                .filter(
                  (row) =>
                    row.organizationId === context.organizationId &&
                    row.facilityId === context.facilityId,
                )
                .map((row) => ({
                  value: row.publicId,
                  label: (
                    " · " +
                    row.productDescription +
                    " · " +
                    row.locationText
                  ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                })),
            ]}
            onValueChange={(id) =>
              change({ holdingId: id === "none" ? undefined : id })
            }
          />
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.push(pageRegistry.build("pharmacy.work"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Save Preparation</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
