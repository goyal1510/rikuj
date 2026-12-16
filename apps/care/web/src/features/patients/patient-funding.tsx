"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { ClaimSourceLinks } from "../finance/claim-source-links";
import { PatientFundingWorkLinks } from "../finance/funding-case-links";
import {
  fundingIntakeSchema,
  type FundingIntakeInput,
  type FundingIntakeView,
} from "@rikuj/care-contracts/funding-intake-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { FormSelection } from "@rikuj/ui/form-selection";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { EmptyState, ErrorState } from "@rikuj/ui/page-state";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { documentStore } from "../documents/local-repository";
import { directoryStore } from "../directories/local-repository";
import {
  fundingIntakeStore,
  saveFundingIntake,
} from "../finance/funding-intake-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { PatientPage } from "./patient-page";
const fields = [
  ["name", "Arrangement Name"],
  ["arrangementTypeText", "Arrangement Type As Supplied"],
  ["policyReference", "Policy Or Scheme Reference"],
  ["memberReference", "Member Or Beneficiary Reference"],
  ["employeeReference", "Employee Reference"],
  ["holderName", "Policyholder Or Primary Member"],
  ["memberRelationshipText", "Patient Relationship As Supplied"],
  ["sourceFrom", "Source Period From", "date"],
  ["sourceThrough", "Source Period Through (Inclusive)", "date"],
] as const;
const blank: FundingIntakeInput = {
  name: "",
  arrangementTypeText: "",
  sourceContext: "",
};
export function PatientFunding({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = fundingIntakeStore.useValue();
  const parties = directoryStore.useValue();
  const documents = documentStore.useValue();
  const [selectedVersions, setVersions] = useState<Record<string, number>>({});
  const [editing, setEditing] = useState<FundingIntakeView>();
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<FundingIntakeInput>(blank);
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const canEdit = w.displayContext.capabilities.has("care.coverage.record");
  const rows = state.arrangements.filter(
    (row) => row.patientId === publicId && inLocalScope(row, context),
  );
  const names = parties.entries.filter(
    (row) =>
      row.kind === "funding-parties" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const files = documents.documents.filter(
    (row) => row.patientId === publicId && inLocalScope(row, context),
  );
  const start = (row?: FundingIntakeView) => {
    setEditing(row);
    setValues(row ? structuredClone(row.versions.at(-1)!.data) : blank);
    setErrors({});
    setError("");
    setKey(crypto.randomUUID());
    setOpen(true);
  };
  const close = () => {
    if (w.canNavigate()) {
      clearDirty();
      setDirty(false);
      setOpen(false);
      setError("");
    }
  };
  const change = (next: FundingIntakeInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  return (
    <PatientPage
      publicId={publicId}
      pageKey="patient.funding"
      actions={
        canEdit ? (
          <Button onClick={() => start()}>
            <ActionIcon intent="create" />
            Add Arrangement
          </Button>
        ) : undefined
      }
    >
      {rows.length ? (
        rows.map((row) => {
          const version =
            row.versions.find(
              (version) => version.version === selectedVersions[row.publicId],
            ) ?? row.versions.at(-1)!;
          const data = version.data;
          return (
            <FormSection key={row.publicId} title={data.name}>
              <div className="flex flex-wrap items-center gap-3">
                <StatusBadge tone="neutral">Supplied</StatusBadge>
                <SelectionChip
                  label={`Version For ${row.publicId}`}
                  value={String(version.version)}
                  options={row.versions.map((version) => ({
                    value: String(version.version),
                    label: `Version ${version.version}`,
                  }))}
                  onValueChange={(value) =>
                    setVersions({
                      ...selectedVersions,
                      [row.publicId]: Number(value),
                    })
                  }
                />
                {canEdit && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => start(row)}
                  >
                    Revise Latest Version
                  </Button>
                )}
              </div>
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                {[
                  ["Arrangement Type", data.arrangementTypeText],
                  [
                    "Named Organisation",
                    data.fundingPartyId
                      ? (names.find(
                          (party) => party.publicId === data.fundingPartyId,
                        )?.name ?? "Organisation Unavailable")
                      : "Not Recorded",
                  ],
                  ["Policy Or Scheme Reference", data.policyReference],
                  ["Member Or Beneficiary Reference", data.memberReference],
                  ["Employee Reference", data.employeeReference],
                  ["Policyholder Or Primary Member", data.holderName],
                  ["Patient Relationship", data.memberRelationshipText],
                  [
                    "Source Period From",
                    data.sourceFrom
                      ? formatCivilDate(data.sourceFrom)
                      : undefined,
                  ],
                  [
                    "Source Period Through",
                    data.sourceThrough
                      ? formatCivilDate(data.sourceThrough)
                      : undefined,
                  ],
                  [
                    "Recorded By",
                    profiles.find(
                      (profile) => profile.id === version.recordedBy,
                    )?.name ?? version.recordedBy,
                  ],
                  [
                    "Recorded At",
                    formatInstant(version.recordedAt, w.facility.timezone),
                  ],
                  ["Verification", "Not Recorded"],
                ].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap break-words">
                      {value ?? "Not Recorded"}
                    </dd>
                  </div>
                ))}
              </dl>
              <p className="whitespace-pre-wrap text-sm">
                {data.sourceContext}
              </p>
              {data.documentId && (
                <Button asChild variant="outline" className="w-fit">
                  <WorkspaceLink
                    href={pageRegistry.build("records.document", {
                      document: data.documentId,
                    })}
                  >
                    Source Document
                  </WorkspaceLink>
                </Button>
              )}
            </FormSection>
          );
        })
      ) : (
        <EmptyState title="No Funding Arrangements Recorded" />
      )}
      <PatientFundingWorkLinks patientId={publicId} />
      <ClaimSourceLinks patientId={publicId} />
      <Sheet
        open={open}
        onOpenChange={(next) => {
          if (!next) close();
        }}
      >
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              {editing
                ? "Revise Supplied Arrangement"
                : "Add Funding Arrangement"}
            </SheetTitle>
          </SheetHeader>
          <form
            noValidate
            className="grid gap-5 p-5"
            onSubmit={(event) => {
              event.preventDefault();
              const parsed = fundingIntakeSchema.safeParse(values);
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
                const saved = saveFundingIntake(
                  publicId,
                  parsed.data,
                  context,
                  key,
                  editing?.publicId,
                  editing?.versions.at(-1)?.version ?? 0,
                );
                clearDirty();
                setDirty(false);
                setOpen(false);
                setVersions({
                  ...selectedVersions,
                  [saved.publicId]: saved.versions.at(-1)!.version,
                });
              } catch (e) {
                setError(
                  e instanceof Error
                    ? e.message
                    : "Unable To Record Arrangement",
                );
              }
            }}
          >
            {error && <ErrorState title={error} />}{" "}
            {fields.map((field) => (
              <FormField
                key={field[0]}
                name={field[0]}
                label={field[1]}
                error={errors[field[0]]}
              >
                {(props) => (
                  <Input
                    {...props}
                    type={field.length === 3 ? field[2] : "text"}
                    value={values[field[0]] ?? ""}
                    onInput={(event) =>
                      change({
                        ...values,
                        [field[0]]: event.currentTarget.value,
                      })
                    }
                  />
                )}
              </FormField>
            ))}
            <FormSelection
              name="fundingPartyId"
              label="Named Organisation"
              value={values.fundingPartyId ?? "none"}
              options={[
                { value: "none", label: "Not Recorded" },
                ...names.map((party) => ({
                  value: party.publicId,
                  label: party.name,
                })),
              ]}
              onValueChange={(value) =>
                change({
                  ...values,
                  fundingPartyId: value === "none" ? undefined : value,
                })
              }
            />
            <FormSelection
              name="documentId"
              label="Source Document"
              value={values.documentId ?? "none"}
              options={[
                { value: "none", label: "Not Recorded" },
                ...files.map((file) => ({
                  value: file.publicId,
                  label: (file.name + " · ").replace(
                    /^[ ·:—–]+|[ ·:—–]+$/g,
                    "",
                  ),
                })),
              ]}
              onValueChange={(value) =>
                change({
                  ...values,
                  documentId: value === "none" ? undefined : value,
                })
              }
            />
            <FormField
              name="sourceContext"
              label="Source Context"
              error={errors.sourceContext}
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={values.sourceContext}
                  onChange={(event) =>
                    change({ ...values, sourceContext: event.target.value })
                  }
                />
              )}
            </FormField>
            <FormActions>
              <Button variant="outline" type="button" onClick={close}>
                Cancel
              </Button>
              <Button type="submit">Save Supplied Details</Button>
            </FormActions>
          </form>
        </SheetContent>
      </Sheet>
    </PatientPage>
  );
}
