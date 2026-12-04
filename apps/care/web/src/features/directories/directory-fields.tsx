"use client";
import type { DirectoryKind } from "@rikuj/care-contracts/directory-view";
import { FormField } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { SelectionChip } from "@rikuj/ui/chips";
import { getDirectoryFields } from "./definition";
export function DirectoryFields({
  kind,
  values,
  onChange,
  errors = {},
}: {
  kind: DirectoryKind;
  values: Record<string, string>;
  onChange: (key: string, value: string) => void;
  errors?: Record<string, string>;
}) {
  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2">
        {getDirectoryFields(kind).map((field) => (
          <FormField
            key={field.name}
            name={field.name}
            label={field.label}
            error={errors[field.name]}
          >
            {(props) => (
              <Input
                {...props}
                type={field.type ?? "text"}
                readOnly={field.readonly}
                value={values[field.name] ?? ""}
                onInput={(event) =>
                  onChange(field.name, event.currentTarget.value)
                }
              />
            )}
          </FormField>
        ))}
      </div>
      <SelectionChip
        label="Directory Status"
        value={values.status ?? "active"}
        options={[
          { value: "active", label: "Active" },
          { value: "inactive", label: "Inactive" },
        ]}
        onValueChange={(value) => onChange("status", value)}
      />
      <FormField name="notes" label="Notes" error={errors.notes}>
        {(props) => (
          <Textarea
            {...props}
            value={values.notes ?? ""}
            onChange={(event) => onChange("notes", event.target.value)}
          />
        )}
      </FormField>
    </>
  );
}
