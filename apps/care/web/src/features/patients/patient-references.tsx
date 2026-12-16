"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { EmptyState, ErrorState } from "@rikuj/ui/page-state";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { formatInstant } from "@rikuj/values/instant";
import {
  patientReferenceInputSchema,
  type PatientReferenceInput,
} from "@rikuj/care-contracts/patient-reference-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { PatientPage } from "./patient-page";
import { referenceRepository, referenceStore } from "./reference-repository";
const blank: PatientReferenceInput = {
  issuerName: "",
  referenceValue: "",
  referenceSystem: "",
  sourceContext: "",
};
export function PatientReferences({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = referenceStore.useValue();
  const [open, setOpen] = useState(false);
  const [flagId, setFlagId] = useState("");
  const [reason, setReason] = useState("");
  const [values, setValues] = useState(blank);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const canEdit = w.displayContext.capabilities.has(
    "care.registration.correct",
  );
  const close = () => {
    if (w.canNavigate()) {
      clearDirty();
      setDirty(false);
      setOpen(false);
      setFlagId("");
      setError("");
    }
  };
  return (
    <PatientPage
      publicId={publicId}
      pageKey="patient.references"
      actions={
        canEdit ? (
          <Button
            onClick={() => {
              setValues(blank);
              setErrors({});
              setError("");
              setKey(crypto.randomUUID());
              setOpen(true);
            }}
          >
            <ActionIcon intent="create" />
            Add Source Reference
          </Button>
        ) : undefined
      }
    >
      <FormSection title="Rikuj Registration">
        <dl className="grid gap-3 text-sm sm:grid-cols-2">
          <div>
            <dt className="text-muted-foreground">Issuing Organisation</dt>
            <dd>{w.organization.name}</dd>
          </div>
        </dl>
      </FormSection>
      <FormSection title="Supplied Source References">
        {state.references.filter(
          (row) => row.patientId === publicId && inLocalScope(row, context),
        ).length ? (
          state.references
            .filter(
              (row) => row.patientId === publicId && inLocalScope(row, context),
            )
            .map((row) => (
              <article
                key={row.publicId}
                className="grid gap-3 rounded-md border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-medium">{row.referenceValue}</p>
                  <StatusBadge
                    tone={row.reviewFlags.length ? "warning" : "neutral"}
                  >
                    {row.reviewFlags.length ? "Flagged For Review" : "Supplied"}
                  </StatusBadge>
                </div>
                <dl className="grid gap-3 text-sm sm:grid-cols-2">
                  {[
                    ["Issuer", row.issuerName],
                    ["Reference System", row.referenceSystem],
                    ["Source Context", row.sourceContext],
                    [
                      "Recorded At",
                      formatInstant(row.recordedAt, w.facility.timezone),
                    ],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="whitespace-pre-wrap">
                        {value ?? "Not Recorded"}
                      </dd>
                    </div>
                  ))}
                </dl>
                {row.reviewFlags.length > 0 && (
                  <ol className="grid gap-2 border-t pt-3 text-sm">
                    {row.reviewFlags.map((flag, index) => (
                      <li key={index}>
                        {flag.reason}
                        <span className="block text-xs text-muted-foreground">
                          {formatInstant(flag.at, w.facility.timezone)}
                        </span>
                      </li>
                    ))}
                  </ol>
                )}
                {canEdit && (
                  <Button
                    variant="outline"
                    className="w-fit"
                    onClick={() => {
                      setReason("");
                      setError("");
                      setFlagId(row.publicId);
                    }}
                  >
                    Flag For Review
                  </Button>
                )}
              </article>
            ))
        ) : (
          <EmptyState title="No Source References Recorded" />
        )}
      </FormSection>
      <Sheet
        open={open || Boolean(flagId)}
        onOpenChange={(next) => {
          if (!next) close();
        }}
      >
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              {flagId ? "Flag Source Reference" : "Add Source Reference"}
            </SheetTitle>
          </SheetHeader>
          <form
            noValidate
            className="grid gap-5 p-5"
            onSubmit={(event) => {
              event.preventDefault();
              try {
                if (flagId) referenceRepository.flag(flagId, reason, context);
                else {
                  const parsed = patientReferenceInputSchema.safeParse(values);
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
                  referenceRepository.record(
                    publicId,
                    parsed.data,
                    context,
                    key,
                  );
                }
                clearDirty();
                setDirty(false);
                setOpen(false);
                setFlagId("");
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : "Unable To Save Reference",
                );
              }
            }}
          >
            {error && <ErrorState title={error} />}{" "}
            {flagId ? (
              <FormField name="reviewReason" label="Review Reason">
                {(props) => (
                  <Textarea
                    {...props}
                    value={reason}
                    onChange={(event) => {
                      setReason(event.target.value);
                      setDirty(true);
                    }}
                  />
                )}
              </FormField>
            ) : (
              (
                [
                  "issuerName",
                  "referenceValue",
                  "referenceSystem",
                  "sourceContext",
                ] as const
              ).map((name, index) => (
                <FormField
                  key={name}
                  name={name}
                  label={
                    [
                      "Issuing Organisation",
                      "Source Reference",
                      "Reference System",
                      "Source Context",
                    ][index]!
                  }
                  error={errors[name]}
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={values[name] ?? ""}
                      onChange={(event) => {
                        setValues({ ...values, [name]: event.target.value });
                        setDirty(true);
                        setErrors({});
                        setKey(crypto.randomUUID());
                      }}
                    />
                  )}
                </FormField>
              ))
            )}
            <FormActions>
              <Button variant="outline" type="button" onClick={close}>
                Cancel
              </Button>
              <Button type="submit">
                {flagId ? "Record Review Flag" : "Save Reference"}
              </Button>
            </FormActions>
          </form>
        </SheetContent>
      </Sheet>
    </PatientPage>
  );
}
