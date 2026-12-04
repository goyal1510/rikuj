"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import {
  sourceEvidenceFieldDefinitions,
  type SourceEvidenceInput,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import {
  ConfiguredFields,
  type ConfiguredField,
} from "@rikuj/ui/configured-fields";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useUnsavedChanges } from "./use-unsaved-changes";
/** Root source-capture state and presentation only. Owners validate relationships and perform local commands. */
export function SourceCaptureForm<T extends SourceEvidenceInput>({
  initialValue,
  fields,
  title,
  saveLabel,
  cancelHref,
  onSave,
  children,
}: {
  initialValue: T;
  fields: readonly ConfiguredField<keyof T & string>[];
  title: string;
  saveLabel: string;
  cancelHref: string;
  onSave: (input: T, key: string) => string;
  children?: (values: T, change: (next: T) => void) => ReactNode;
}) {
  const router = useRouter();
  const [values, setValues] = useState(initialValue),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (next: T) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const fieldValues = Object.fromEntries(
    fields.map((f) => [
      f.key,
      typeof values[f.key as keyof T] === "string"
        ? values[f.key as keyof T]
        : "",
    ]),
  ) as Record<keyof T & string, string>;
  return (
    <form
      className="grid gap-6"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          const href = onSave(values, key);
          clear();
          router.push(href);
        } catch (e) {
          setError(validationMessage(e, "Unable To Save Source Context"));
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSection title={title}>
        {children?.(values, change)}
        <ConfiguredFields
          fields={fields}
          values={fieldValues}
          onValueChange={(field, value) =>
            change({ ...values, [field]: value })
          }
        />
      </FormSection>
      <FormSection title="Source Account">
        <ConfiguredFields
          fields={sourceEvidenceFieldDefinitions}
          values={values}
          onValueChange={(field, value) =>
            change({ ...values, [field]: value })
          }
        />
      </FormSection>
      <FormActions>
        <Button type="submit">{saveLabel}</Button>
        <Button asChild variant="outline">
          <WorkspaceLink href={cancelHref}>Cancel</WorkspaceLink>
        </Button>
      </FormActions>
    </form>
  );
}
