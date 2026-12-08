"use client";
import { useState } from "react";
import {
  assessmentFields,
  type ClinicalAssessment,
  type AssessmentInput,
} from "@rikuj/care-contracts/clinical-assessment-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type {
  ClinicalObservation,
  ObservationVersion,
} from "@rikuj/care-contracts/clinical-observation-view";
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
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { clinicalRepository } from "./local-repository";
import { ObservationVersionDetails } from "./observation-version-details";
type Choice = {
  value: string;
  label: string;
  snapshot: ObservationVersion;
  expectedCurrentVersion: number;
};
function choicesFor(rows: readonly ClinicalObservation[]): Choice[] {
  return rows.flatMap((row) => {
    const version = row.versions.at(-1);
    return version
      ? [
          {
            value: row.publicId,
            label: `${version.label} · Version ${version.version}`,
            snapshot: structuredClone(version),
            expectedCurrentVersion: version.version,
          },
        ]
      : [];
  });
}
export function AssessmentEditor({
  contact,
  original,
  onRecord,
}: {
  contact: Pick<ConsultationView, "publicId" | "observations">;
  onRecord?: (
    input: AssessmentInput,
    expected: number,
    key: string,
    correction?: { assessmentId: string; reason: string },
  ) => void;
  original?: ClinicalAssessment;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const [values, setValues] = useState<Record<string, string>>({}),
    [selected, setSelected] = useState<string[]>([]),
    [choices, setChoices] = useState<Choice[]>([]);
  const [expected, setExpected] = useState(0),
    [key, setKey] = useState("");
  const clear = useUnsavedChanges(open && dirty);
  const label = original ? "Update Assessment" : "Record Assessment";
  const fields = [
    ...assessmentFields,
    ...sourceEvidenceFieldDefinitions,
    ...(original
      ? [
          {
            key: "correctionReason",
            label: "Change Reason",
            mode: "area" as const,
          },
        ]
      : []),
  ];
  function close() {
    clear();
    setOpen(false);
    setDirty(false);
    setError("");
    setValues({});
    setSelected([]);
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
                    .map(([field, value]) => [field, String(value)]),
                )
              : {},
          );
          const current = choicesFor(contact.observations ?? []);
          // Reopening an assessment must not silently upgrade the observations behind its opinion.
          const previous = latest?.observations ?? [];
          setChoices([
            ...current.map((choice) => {
              const prior = previous.find(
                (ref) => ref.observationId === choice.value,
              );
              return prior
                ? {
                    ...choice,
                    label: `${prior.version.label} · Version ${prior.version.version}`,
                    snapshot: structuredClone(prior.version),
                  }
                : choice;
            }),
            ...previous
              .filter(
                (ref) =>
                  !current.some((choice) => choice.value === ref.observationId),
              )
              .map((ref) => ({
                value: ref.observationId,
                label: `${ref.version.label} · Version ${ref.version.version} · Current Source Unavailable`,
                snapshot: structuredClone(ref.version),
                expectedCurrentVersion: ref.version.version,
              })),
          ]);
          setSelected(previous.map((ref) => ref.observationId));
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
              const record =
                onRecord ??
                ((
                  input: AssessmentInput,
                  expected: number,
                  key: string,
                  correction?: { assessmentId: string; reason: string },
                ) =>
                  clinicalRepository.recordAssessment(
                    contact.publicId,
                    input,
                    expected,
                    context,
                    key,
                    correction,
                  ));
              record(
                {
                  ...Object.fromEntries(
                    [
                      ...assessmentFields,
                      ...sourceEvidenceFieldDefinitions,
                    ].map((field) => [field.key, values[field.key] ?? ""]),
                  ),
                  observationRefs: selected.map((id) => {
                    const choice = choices.find((row) => row.value === id);
                    if (!choice)
                      throw new Error(
                        "Linked Observation Is Unavailable; Remove It Or Reopen",
                      );
                    return {
                      observationId: id,
                      version: choice.snapshot.version,
                      expectedCurrentVersion: choice.expectedCurrentVersion,
                    };
                  }),
                } as AssessmentInput,
                expected,
                key,
                original
                  ? {
                      assessmentId: original.publicId,
                      reason: values.correctionReason ?? "",
                    }
                  : undefined,
              );
              close();
            } catch (e) {
              setError(validationMessage(e, "Unable To Record Assessment"));
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={(field, value) => {
              setValues((prior) => ({ ...prior, [field]: value }));
              setDirty(true);
              setError("");
            }}
          />
          <FormMultiSelection
            name="assessmentObservations"
            label="Linked Observations"
            values={selected}
            options={choices}
            onValuesChange={(value) => {
              setSelected(value);
              setDirty(true);
              setError("");
            }}
          />
          {selected.length > 0 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                const current = choicesFor(contact.observations ?? []);
                setChoices((prior) =>
                  prior.map(
                    (choice) =>
                      current.find((row) => row.value === choice.value) ??
                      choice,
                  ),
                );
                setDirty(true);
                setError("");
              }}
            >
              Use Current Observation Versions
            </Button>
          )}
          {choices
            .filter((choice) => selected.includes(choice.value))
            .map((choice) => (
              <section
                key={choice.value}
                className="grid gap-3 rounded-md border p-3"
              >
                <h3 className="font-medium">{choice.label}</h3>
                <ObservationVersionDetails value={choice.snapshot} />
              </section>
            ))}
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
