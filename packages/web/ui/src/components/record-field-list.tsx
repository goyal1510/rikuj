import type { ReactNode } from "react";
/** Read-only label/value presentation. Domain metadata and value formatting stay with the owner. */
export function RecordFieldList({
  fields,
}: {
  fields: readonly { key: string; label: string; value: ReactNode }[];
}) {
  return (
    <dl className="grid gap-5 text-sm sm:grid-cols-2">
      {fields.map((field) => (
        <div key={field.key}>
          <dt className="text-muted-foreground">{field.label}</dt>
          <dd className="mt-1 whitespace-pre-wrap break-words font-medium">
            {field.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
