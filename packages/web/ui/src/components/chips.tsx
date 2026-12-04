"use client";

import type { ComponentProps } from "react";
import { X } from "lucide-react";
import { Badge } from "./badge";
import { Button } from "./button";
import { UiIcon } from "./icon";
import { SearchablePicker } from "./searchable-picker";
import { cn } from "../lib/cn";

export type ChipTone = "neutral" | "success" | "warning" | "danger";

/** Presentation only: domain state keys and permitted transitions stay with the feature. */
export function StatusBadge({
  tone = "neutral",
  className,
  children,
  ...props
}: ComponentProps<typeof Badge> & { tone?: ChipTone }) {
  return (
    <Badge
      {...props}
      variant="outline"
      data-tone={tone}
      className={cn("semantic-chip", className)}
      title={typeof children === "string" ? children : undefined}
    >
      <span className="truncate">{children}</span>
    </Badge>
  );
}

export function FilterChip({
  label,
  onRemove,
  disabled = false,
}: {
  label: string;
  onRemove: () => void;
  disabled?: boolean;
}) {
  return (
    <Button
      type="button"
      variant="secondary"
      size="sm"
      className="filter-chip"
      aria-label={`Remove Filter: ${label}`}
      onClick={onRemove}
      disabled={disabled}
    >
      <span className="truncate">{label}</span>
      <UiIcon icon={X} size={14} />
    </Button>
  );
}

export type SelectionChipOption = {
  value: string;
  label: string;
  disabled?: boolean;
};
export function SelectionChip({
  label,
  value,
  options,
  onValueChange,
  disabled = false,
  controlProps,
}: {
  label: string;
  value: string;
  options: readonly SelectionChipOption[];
  onValueChange: (value: string) => void;
  controlProps?: ComponentProps<typeof SearchablePicker>["controlProps"];
  disabled?: boolean;
}) {
  return (
    <SearchablePicker
      label={label}
      controlProps={controlProps}
      values={value ? [value] : []}
      options={options}
      onValuesChange={(values) => onValueChange(values[0] ?? "")}
      disabled={disabled}
    />
  );
}
