"use client";
import type { ComponentProps } from "react";
import { FormField } from "./form-layout";
import { SelectionChip } from "./chips";
import { SearchablePicker } from "./searchable-picker";
/** Form-labelled versions of the shared searchable controls. Filters keep their compact standalone presentation. */
export function FormSelection({
  name,
  error,
  ...picker
}: Omit<ComponentProps<typeof SelectionChip>, "controlProps"> & {
  name: string;
  error?: string;
}) {
  return (
    <FormField name={name} label={picker.label} error={error}>
      {(props) => <SelectionChip {...picker} controlProps={props} />}
    </FormField>
  );
}
export function FormMultiSelection({
  name,
  error,
  ...picker
}: Omit<
  ComponentProps<typeof SearchablePicker>,
  "controlProps" | "multiple"
> & { name: string; error?: string }) {
  return (
    <FormField name={name} label={picker.label} error={error}>
      {(props) => (
        <SearchablePicker {...picker} multiple controlProps={props} />
      )}
    </FormField>
  );
}
