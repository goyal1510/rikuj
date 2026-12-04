"use client";
import type { ReportRange } from "@rikuj/care-contracts/reporting-view";
import { FormField } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
/** Report filter controls only. Read the submitted native date values before applying the owning report's validation. */
export function ReportRangeForm({
  range,
  onChange,
  onSubmit,
  submitLabel = "Run Report",
}: {
  range: ReportRange;
  onChange: (range: ReportRange) => void;
  onSubmit: (range: ReportRange) => void;
  submitLabel?: string;
}) {
  return (
    <form
      className="flex flex-wrap items-end gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        const fields = new FormData(event.currentTarget);
        onSubmit({
          from: String(fields.get("from") ?? ""),
          through: String(fields.get("through") ?? ""),
        });
      }}
    >
      <FormField name="from" label="From">
        {(props) => (
          <Input
            {...props}
            type="date"
            value={range.from}
            onInput={(event) =>
              onChange({ ...range, from: event.currentTarget.value })
            }
          />
        )}
      </FormField>
      <FormField name="through" label="Through">
        {(props) => (
          <Input
            {...props}
            type="date"
            value={range.through}
            onInput={(event) =>
              onChange({ ...range, through: event.currentTarget.value })
            }
          />
        )}
      </FormField>
      <Button type="submit">{submitLabel}</Button>
    </form>
  );
}
