"use client";
import { useState } from "react";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import {
  ConfiguredFields,
  type ConfiguredField,
} from "@rikuj/ui/configured-fields";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { ReloadRecordButton } from "../workspace/reload-record-button";
/** UI state and controls only: domain owners retain allowed types, validation, source scope and mutations. */
export function SourceActivityForm<
  Payload extends { kind: string; documentIds: string[] },
>({
  initialValue,
  eventCount,
  fieldDefinitions,
  options,
  extraFields = [],
  fieldsByActivity = {},
  selections = [],
  documents,
  onSave,
}: {
  initialValue: Payload;
  eventCount: number;
  fieldDefinitions: readonly ConfiguredField<keyof Payload & string>[];
  options: readonly { value: Payload["kind"]; label: string }[];
  extraFields?: readonly ConfiguredField<keyof Payload & string>[];
  fieldsByActivity?: Readonly<
    Record<string, readonly ConfiguredField<keyof Payload & string>[]>
  >;
  selections?: readonly {
    key: keyof Payload & string;
    label: string;
    kinds?: readonly Payload["kind"][];
    options: readonly { value: string; label: string }[];
  }[];
  documents: { value: string; label: string }[];
  onSave: (input: Payload, expectedEvents: number, key: string) => number;
}) {
  const [values, setValues] = useState(initialValue),
    [basis, setBasis] = useState(eventCount),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = <K extends keyof Payload>(field: K, value: Payload[K]) => {
    const next: Payload = { ...values, [field]: value };
    if (field === "kind") {
      const visible = new Set(
        (fieldsByActivity[String(value)] ?? []).map((item) => item.key),
      );
      for (const selection of selections)
        if (selection.kinds && !selection.kinds.includes(String(value)))
          next[selection.key] = "" as Payload[typeof selection.key];
      for (const item of Object.values(fieldsByActivity).flat())
        if (!visible.has(item.key))
          next[item.key] = "" as Payload[typeof item.key];
    }
    setValues(next);
    setDirty(true);
    setError("");
    setSaved(false);
    setKey(crypto.randomUUID());
  };
  const fields = [
    ...fieldDefinitions,
    ...(fieldsByActivity[values.kind] ?? []),
    ...extraFields,
  ];
  const fieldValues = Object.fromEntries(
    fields.map((field) => [
      field.key,
      typeof values[field.key as keyof Payload] === "string"
        ? values[field.key as keyof Payload]
        : "",
    ]),
  ) as Record<string, string>;
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        setSaved(false);
        try {
          const count = onSave(values, basis, key);
          setBasis(count);
          setValues(initialValue);
          clear();
          setDirty(false);
          setError("");
          setSaved(true);
          setKey(crypto.randomUUID());
        } catch (e) {
          setError(validationMessage(e, "Unable To Save Source Activity"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSelection
        name="activity"
        label="Source Activity"
        value={values.kind}
        options={options}
        onValueChange={(value) => change("kind", value as Payload["kind"])}
      />
      {selections
        .filter(
          (selection) =>
            !selection.kinds || selection.kinds.includes(values.kind),
        )
        .map((selection) => (
          <FormSelection
            key={selection.key}
            name={selection.key}
            label={selection.label}
            value={
              typeof values[selection.key] === "string"
                ? String(values[selection.key])
                : ""
            }
            options={selection.options}
            onValueChange={(value) =>
              change(selection.key, value as Payload[keyof Payload])
            }
          />
        ))}
      <ConfiguredFields<string>
        fields={fields}
        values={fieldValues}
        onValueChange={(field, value) =>
          change(field as keyof Payload, value as Payload[keyof Payload])
        }
      />
      {documents.length > 0 && (
        <FormMultiSelection
          name="documents"
          label="Additional Local Documents"
          values={values.documentIds}
          options={documents}
          onValuesChange={(value) =>
            change("documentIds", value as Payload["documentIds"])
          }
        />
      )}

      {saved && (
        <p role="status" className="text-sm text-primary">
          Source Activity Saved
        </p>
      )}
      <FormActions>
        <Button type="submit">Save Source Activity</Button>
        {error && <ReloadRecordButton onDiscard={() => clear()} />}
      </FormActions>
    </form>
  );
}
