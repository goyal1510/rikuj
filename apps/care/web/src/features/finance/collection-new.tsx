"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  collectionInputSchema,
  collectionFields,
  type CollectionInput,
} from "@rikuj/care-contracts/collection-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { collectionRepository } from "./collection-repository";
import { pageRegistry } from "../../config/navigation";
export function CollectionNew({ patientId }: { patientId?: string }) {
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore
    .useValue()
    .patients.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    );
  const [value, setValue] = useState<CollectionInput>({
    patientId,
    patientAssociationContext: "",
    payerContext: "",
    recipientContext: "",
    reportedAmount: "",
    currency: "INR",
    purposeText: "",
    modeText: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<CollectionInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  if (patientId && !patients.some((row) => row.publicId === patientId))
    return <UnavailablePage title="Patient Not Available In This Workspace" />;
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("finance.collectionNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = collectionInputSchema.safeParse(value);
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
            const row = collectionRepository.record(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.collection", {
                collection: row.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Collection Report",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Collection Report">
          <FormSelection
            name="patient"
            label="Patient"
            value={value.patientId ?? "unmatched"}
            disabled={!!patientId}
            error={errors.patientId}
            options={[
              { value: "unmatched", label: "Patient Not Matched" },
              ...patients.map((row) => ({
                value: row.publicId,
                label: (" · " + patientDisplayName(row)).replace(
                  /^[ ·:—–]+|[ ·:—–]+$/g,
                  "",
                ),
              })),
            ]}
            onValueChange={(id) =>
              change({ patientId: id === "unmatched" ? undefined : id })
            }
          />
          <ConfiguredFields
            fields={collectionFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Record Collection Report</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("finance.collections")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
