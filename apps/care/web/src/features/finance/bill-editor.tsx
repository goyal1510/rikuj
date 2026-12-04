"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  billDraftSchema,
  billDraftFields,
  type BillDraftInput,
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
import { chargeStore } from "./charge-repository";
import { billDraftStore, billDraftRepository } from "./bill-repository";
import { pageRegistry } from "../../config/navigation";
export function BillEditor({
  publicId,
  chargeId,
}: {
  publicId?: string;
  chargeId?: string;
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const state = billDraftStore.useValue();
  const charges = chargeStore
    .useValue()
    .charges.filter(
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
  const existing = state.bills.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const latest = existing?.versions.at(-1);
  const source = charges.find((row) => row.publicId === chargeId);
  const [basis] = useState(latest?.version ?? 0);
  const [value, setValue] = useState<BillDraftInput>(() =>
    latest
      ? {
          ...latest.data,
          chargeLinks: latest.data.chargeLinks.map((link) => ({ ...link })),
          changeReason: "",
        }
      : {
          patientId: source?.patientId ?? "",
          title: "",
          currency: source?.versions.at(-1)?.data.currency ?? "INR",
          scopeContext: "",
          chargeLinks: source
            ? [
                {
                  chargeId: source.publicId,
                  chargeVersion: source.versions.at(-1)!.version,
                },
              ]
            : [],
        },
  );
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<BillDraftInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  if ((publicId && !existing) || (chargeId && !source))
    return (
      <UnavailablePage title="Bill Draft Context Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            publicId
              ? "finance.billEdit"
              : chargeId
                ? "finance.billForCharge"
                : "finance.billNew",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = billDraftSchema.safeParse(value);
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
            const row = billDraftRepository.save(
              parsed.data,
              context,
              key,
              publicId,
              basis,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("finance.bill", { bill: row.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Bill Draft",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Bill Draft Context">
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
              change({ patientId, chargeLinks: [] })
            }
          />
          <ConfiguredFields
            fields={billDraftFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {existing && (
            <ConfiguredFields
              fields={[
                {
                  key: "changeReason",
                  label: "Reason For New Bill Draft Version",
                  mode: "area",
                },
              ]}
              values={value}
              errors={errors}
              onValueChange={(_, text) => change({ changeReason: text })}
            />
          )}
        </FormSection>
        <FormSection title="Selected Charge Versions">
          <FormMultiSelection
            name="charges"
            label="Charge Versions"
            error={errors.chargeLinks}
            values={value.chargeLinks.map(
              (link) => `${link.chargeId}:${link.chargeVersion}`,
            )}
            options={charges
              .filter((row) => row.patientId === value.patientId)
              .flatMap((row) =>
                row.versions.map((version) => ({
                  value: `${row.publicId}:${version.version}`,
                  label: (
                    " · Version " +
                    version.version +
                    " · " +
                    version.data.description +
                    " · " +
                    (version.data.lineAmount !== undefined
                      ? version.data.lineAmount + " " + version.data.currency
                      : "Amount Not Established")
                  ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                })),
              )}
            onValuesChange={(values) =>
              change({
                chargeLinks: values.map((value) => {
                  const [chargeId, version] = value.split(":");
                  return {
                    chargeId: chargeId!,
                    chargeVersion: Number(version),
                  };
                }),
              })
            }
          />
          {value.chargeLinks.map((link) => (
            <WorkspaceLink
              key={`${link.chargeId}:${link.chargeVersion}`}
              className="w-fit text-sm text-primary hover:underline"
              href={pageRegistry.build("finance.chargeVersion", {
                charge: link.chargeId,
                version: String(link.chargeVersion),
              })}
            >{pageRegistry.recordLabel("finance.chargeVersion")} · Version {link.chargeVersion}</WorkspaceLink>
          ))}
        </FormSection>
        <FormActions>
          <Button type="submit">Save Bill Draft</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={
                existing
                  ? pageRegistry.build("finance.bill", {
                      bill: existing.publicId,
                    })
                  : pageRegistry.build("finance.bills")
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
