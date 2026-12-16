"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  returnReceiptSchema,
  returnReceiptFields,
  supplyReturnFields,
  type ReturnReceiptInput,
} from "@rikuj/care-contracts/dispensing-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore, patientRepository } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { supplyStore, supplyInScope } from "./supply-repository";
import {
  supplyReturnStore,
  supplyReturnRepository,
  returnInScope,
} from "./return-repository";
export function SupplyReturnDetail({
  publicId,
  section = "request",
}: {
  publicId: string;
  section?: "request" | "receipt";
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = supplyReturnStore.useValue();
  const supplies = supplyStore.useValue();
  patientStore.useValue();
  const row = state.requests.find(
    (row) => row.publicId === publicId && returnInScope(row, context),
  );
  const pageKey =
    section === "request" ? "pharmacy.returnDetail" : "pharmacy.returnReceipt";
  const [value, setValue] = useState<ReturnReceiptInput>({
    receivedQuantity: "",
    receivedUnit: "",
    sourceParty: "",
    sourceTimingText: "",
    conditionText: "",
    custodyContext: "",
    evidence: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<ReturnReceiptInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Return Not Available In This Workspace" />;
  const original = supplies.supplies.find(
    (supply) =>
      supply.publicId === row.supplyId &&
      supplyInScope(supply, context) &&
      supply.patientId === row.patientId,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={row.publicId}
        title={pageRegistry.get(pageKey).title}
        secondaryActions={
          original ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.detail", {
                  supply: original.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Original Supply
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Return Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(
                patientRepository.get(context, row.patientId) ?? {},
              ),
            },
            {
              key: "product",
              label: "Original Product",
              value: original?.suppliedDescription ?? "Supply Not Available",
            },
            {
              key: "quantity",
              label: "Requested Return Quantity",
              value: `${row.requestedQuantity} ${row.requestedUnit}`,
            },
            {
              key: "state",
              label: "Recorded State",
              value: (
                <StatusBadge tone={row.receipt ? "success" : "neutral"}>
                  {row.receipt ? "Receipt Recorded" : "Request Recorded"}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {original &&
        row.requestedUnit === original.unitText &&
        compareDecimalAmounts(row.requestedQuantity, original.quantity) > 0 && (
          <p className="text-sm text-amber-800">
            Requested Quantity Exceeds The Recorded Handover
          </p>
        )}
      {row.receipt && row.receipt.receivedUnit !== row.requestedUnit && (
        <p className="text-sm text-amber-800">
          Requested And Received Quantity Units Differ
        </p>
      )}
      {section === "request" && (
        <div>
          <FormSection title="Source Return Request">
            {original && (
              <p className="text-sm">
                Original Handover: {original.quantity} {original.unitText} ·{" "}
                {original.suppliedDescription}
              </p>
            )}
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {supplyReturnFields
                .filter(
                  (field) =>
                    row[field.key] &&
                    !["requestedQuantity", "requestedUnit"].includes(field.key),
                )
                .map((field) => (
                  <div key={field.key}>
                    <dt className="text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">
                      {row[field.key]}
                    </dd>
                  </div>
                ))}
            </dl>
            <p className="text-xs text-muted-foreground">
              Recorded: {formatInstant(row.recordedAt, w.facility.timezone)}
            </p>
          </FormSection>
        </div>
      )}
      {section === "receipt" && (
        <div>
          {row.receipt ? (
            <FormSection title="Received Return Source">
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                {returnReceiptFields.map((field) => (
                  <div key={field.key}>
                    <dt className="text-muted-foreground">{field.label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">
                      {row.receipt![field.key]}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-muted-foreground">
                Recorded:{" "}
                {formatInstant(row.receipt.recordedAt, w.facility.timezone)}
              </p>
            </FormSection>
          ) : w.displayContext.capabilities.has("care.supply.record_return") ? (
            <form
              noValidate
              className="grid gap-4"
              onSubmit={(event) => {
                event.preventDefault();
                const parsed = returnReceiptSchema.safeParse(value);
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
                  supplyReturnRepository.receive(
                    publicId,
                    parsed.data,
                    context,
                    key,
                  );
                  clear();
                  setDirty(false);
                  setError("");
                } catch (e) {
                  setError(
                    e instanceof Error
                      ? e.message
                      : "Unable To Record Return Receipt",
                  );
                }
              }}
            >
              <FormSection title="Record Receipt Source">
                {error && <ErrorState title={error} />}
                <ConfiguredFields
                  fields={returnReceiptFields}
                  values={value}
                  errors={errors}
                  onValueChange={(key, text) => change({ [key]: text })}
                />
              </FormSection>
              <FormActions>
                <Button type="submit">Record Return Receipt</Button>
              </FormActions>
            </form>
          ) : (
            <EmptyState title="Receipt Recording Not Available" />
          )}
        </div>
      )}
    </PageLayout>
  );
}
