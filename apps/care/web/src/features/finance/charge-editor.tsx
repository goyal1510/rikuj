"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  chargeInputSchema,
  chargeFields,
  type ChargeInput,
} from "@rikuj/care-contracts/billing-preparation-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { workCompletionLabels } from "@rikuj/care-contracts/performed-work-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { chargeStore, chargeRepository } from "./charge-repository";
import { pageRegistry } from "../../config/navigation";
export function ChargeEditor({
  publicId,
  workId,
}: {
  publicId?: string;
  workId?: string;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = chargeStore.useValue();
  const work = performedWorkStore
    .useValue()
    .records.filter(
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
  const existing = state.charges.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const latest = existing?.versions.at(-1);
  const source = work.find((row) => row.publicId === workId);
  const [basis] = useState(latest?.version ?? 0);
  const [value, setValue] = useState<ChargeInput>(() =>
    latest
      ? { ...latest.data, changeReason: "" }
      : {
          patientId: source?.patientId ?? "",
          workId: source?.publicId ?? "",
          workVersion: source?.versions.at(-1)?.version ?? 0,
          description: source?.versions.at(-1)?.data.name ?? "",
          currency: "INR",
          workAssociationBasis: "",
          pricingContext: "",
        },
  );
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<ChargeInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  if ((publicId && !existing) || (workId && !source))
    return (
      <UnavailablePage title="Charge Context Not Available In This Workspace" />
    );
  const selected = work
    .find((row) => row.publicId === value.workId)
    ?.versions.find((row) => row.version === value.workVersion);
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            publicId ? "finance.chargeEdit" : "finance.chargeNew",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = chargeInputSchema.safeParse(value);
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
            const saved = chargeRepository.save(
              parsed.data,
              context,
              key,
              publicId,
              basis,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.charge", { charge: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Charge Draft",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Recorded Work Context">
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
              change({ patientId, workId: "", workVersion: 0 })
            }
          />
          <FormSelection
            name="work"
            label="Exact Source Work Version"
            value={value.workId ? `${value.workId}:${value.workVersion}` : ""}
            error={errors.workId ?? errors.workVersion}
            options={work
              .filter((row) => row.patientId === value.patientId)
              .flatMap((row) =>
                row.versions.map((version) => ({
                  value: `${row.publicId}:${version.version}`,
                  label: (
                    " · Version " +
                    version.version +
                    " · " +
                    version.data.name +
                    " · " +
                    workCompletionLabels[version.data.completion]
                  ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                  disabled:
                    version.version !== row.versions.at(-1)!.version ||
                    (version.data.completion !== "complete" &&
                      version.data.completion !== "partial"),
                })),
              )}
            onValueChange={(text) => {
              const [workId, version] = text.split(":");
              change({ workId: workId!, workVersion: Number(version) });
            }}
          />
          {selected && (
            <p className="whitespace-pre-wrap text-sm text-muted-foreground">
              {selected.data.actualScopeText}
            </p>
          )}
        </FormSection>
        <FormSection title="Charge Draft">
          <ConfiguredFields
            fields={chargeFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {existing && (
            <ConfiguredFields
              fields={[
                {
                  key: "changeReason",
                  label: "Reason For Charge Revision",
                  mode: "area",
                },
              ]}
              values={value}
              errors={errors}
              onValueChange={(_, text) => change({ changeReason: text })}
            />
          )}
        </FormSection>
        <FormActions>
          <Button type="submit">
            {existing ? "Save Charge Revision" : "Save Charge Draft"}
          </Button>
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={
                existing
                  ? pageRegistry.build("finance.charge", {
                      charge: existing.publicId,
                    })
                  : pageRegistry.build("finance.charges")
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
