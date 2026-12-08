"use client";
import { useState } from "react";
import {
  observationFields,
  observationValueFields,
  observationValueKinds,
  observationValueLabel,
  type ClinicalObservation,
  type ObservationInput,
} from "@rikuj/care-contracts/clinical-observation-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { Button } from "@rikuj/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@rikuj/ui/sheet";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { ErrorState } from "@rikuj/ui/page-state";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { clinicalRepository } from "./local-repository";
type ValueKind = ObservationInput["valueKind"];
export function ObservationEditor({
  contact,
  original,
  onRecord,
}: {
  contact: Pick<ConsultationView, "publicId">;
  onRecord?: (
    input: ObservationInput,
    expected: number,
    key: string,
    correction?: { observationId: string; reason: string },
  ) => void;
  original?: ClinicalObservation;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [dirty, setDirty] = useState(false);
  const [values, setValues] = useState<Record<string, string>>({});
  const [kind, setKind] = useState<ValueKind>("text"),
    [error, setError] = useState("");
  const [expected, setExpected] = useState(0),
    [key, setKey] = useState("");
  const clear = useUnsavedChanges(open && dirty);
  const label = original ? "Correct Observation" : "Record Observation";
  const fields = [
    ...observationFields,
    ...observationValueFields[kind],
    ...sourceEvidenceFieldDefinitions,
    ...(original
      ? [
          {
            key: "correctionReason",
            label: "Correction Reason",
            mode: "area" as const,
          },
        ]
      : []),
  ];
  function close() {
    clear();
    setOpen(false);
    setDirty(false);
    setValues({});
    setError("");
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          const latest = original?.versions.at(-1);
          setValues(
            latest
              ? Object.fromEntries(
                  Object.entries(latest)
                    .filter(
                      ([field, value]) =>
                        field !== "correctionReason" &&
                        typeof value === "string",
                    )
                    .map(([key, value]) => [key, String(value)])
                    .concat(
                      latest.valueKind === "boolean"
                        ? [["valueBoolean", latest.valueBoolean ? "yes" : "no"]]
                        : [],
                    ),
                )
              : {},
          );
          setKind(latest?.valueKind ?? "text");
          setExpected(latest?.version ?? 0);
          setKey(crypto.randomUUID());
          setError("");
          setDirty(false);
          setOpen(true);
        } else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>
        <form
          className="grid gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const payload = Object.fromEntries(
                [
                  ...observationFields,
                  ...observationValueFields[kind],
                  ...sourceEvidenceFieldDefinitions,
                ].map((field) => [field.key, values[field.key] ?? ""]),
              );
              const record =
                onRecord ??
                ((
                  input: ObservationInput,
                  expected: number,
                  key: string,
                  correction?: { observationId: string; reason: string },
                ) =>
                  clinicalRepository.recordObservation(
                    contact.publicId,
                    input,
                    expected,
                    context,
                    key,
                    correction,
                  ));
              record(
                {
                  ...payload,
                  valueKind: kind,
                  ...(kind === "boolean"
                    ? {
                        valueBoolean:
                          values.valueBoolean === "yes"
                            ? true
                            : values.valueBoolean === "no"
                              ? false
                              : undefined,
                      }
                    : {}),
                } as ObservationInput,
                expected,
                key,
                original
                  ? {
                      observationId: original.publicId,
                      reason: values.correctionReason ?? "",
                    }
                  : undefined,
              );
              close();
            } catch (e) {
              setError(validationMessage(e, "Unable To Record Observation"));
            }
          }}
        >
          {error && <ErrorState title={error} />}
          {original && (
            <p className="break-words text-sm">
              Previous Value: {observationValueLabel(original.versions.at(-1)!)}
            </p>
          )}
          <FormSelection
            name="valueKind"
            label="Value Type"
            value={kind}
            options={observationValueKinds}
            onValueChange={(value) => {
              setKind(value as ValueKind);
              setDirty(true);
              setError("");
            }}
          />
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={(field, value) => {
              setValues((prior) => ({ ...prior, [field]: value }));
              setDirty(true);
              setError("");
            }}
          />
          {kind === "boolean" && (
            <FormSelection
              name="valueBoolean"
              label="Source Answer"
              value={values.valueBoolean ?? ""}
              options={[
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ]}
              onValueChange={(value) => {
                setValues((prior) => ({ ...prior, valueBoolean: value }));
                setDirty(true);
                setError("");
              }}
            />
          )}
          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (!dirty || w.canNavigate()) close();
              }}
            >
              Close
            </Button>
            <Button type="submit">{label}</Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
