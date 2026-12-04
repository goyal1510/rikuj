"use client";
import { FormField } from "./form-layout";
import { Input } from "./input";
import { Textarea } from "./textarea";
export type ConfiguredField<Key extends string = string> = {
  readonly key: Key;
  readonly label: string;
  readonly mode: "text" | "date" | "area";
};
/** Public feature metadata supplies meaning; this component only renders shared field controls. */
export function ConfiguredFields<Key extends string>({
  fields,
  values,
  errors = {},
  onValueChange,
  textareaClassName,
}: {
  fields: readonly ConfiguredField<Key>[];
  values: Partial<Record<Key, string | undefined>>;
  errors?: Partial<Record<Key, string>>;
  onValueChange: (key: Key, value: string) => void;
  textareaClassName?: string;
}) {
  return fields.map((field) => (
    <FormField
      key={field.key}
      name={field.key}
      label={field.label}
      error={errors[field.key]}
    >
      {(props) =>
        field.mode === "area" ? (
          <Textarea
            {...props}
            className={textareaClassName}
            value={values[field.key] ?? ""}
            onChange={(event) => onValueChange(field.key, event.target.value)}
          />
        ) : (
          <Input
            {...props}
            type={field.mode}
            value={values[field.key] ?? ""}
            onChange={(event) => onValueChange(field.key, event.target.value)}
          />
        )
      }
    </FormField>
  ));
}
