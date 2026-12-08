"use client";

import { useState, type ComponentProps } from "react";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "./button";
import { UiIcon } from "./icon";
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "./command";

export type PickerOption = { value: string; label: string; disabled?: boolean };

/** Finite local options; remotely paged searches need their own query contract. */
export function SearchablePicker({
  label,
  options,
  values,
  onValuesChange,
  multiple = false,
  disabled = false,
  triggerLabel,
  controlProps,
}: {
  label: string;
  options: readonly PickerOption[];
  values: readonly string[];
  onValuesChange: (values: string[]) => void;
  multiple?: boolean;
  disabled?: boolean;
  triggerLabel?: string;
  controlProps?: Pick<
    ComponentProps<typeof Button>,
    "id" | "name" | "aria-invalid" | "aria-describedby"
  >;
}) {
  const [open, setOpen] = useState(false);
  const selectedLabel = options.find(
    (option) => option.value === values[0],
  )?.label;
  const displayLabel =
    triggerLabel ??
    (multiple
      ? values.length
        ? `${label}: ${values.length}`
        : label
      : (selectedLabel ?? (values[0] ? "Selection Unavailable" : label)));
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          {...controlProps}
          type="button"
          variant="outline"
          size="sm"
          role="combobox"
          aria-label={label}
          aria-expanded={open}
          disabled={disabled}
          className="selection-chip min-w-0 justify-between gap-3"
        >
          <span
            className="min-w-0 flex-1 truncate text-left"
            title={displayLabel}
          >
            {displayLabel}
          </span>
          <UiIcon icon={ChevronDown} size={14} />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align="start"
        className="w-64 max-w-[calc(100vw-2rem)] p-0"
      >
        <Command label={label}>
          <CommandInput
            aria-label={`Search ${label}`}
            placeholder="Search..."
          />
          <CommandList
            aria-label={label}
            aria-multiselectable={multiple || undefined}
          >
            <CommandEmpty>No Results Found</CommandEmpty>
            <CommandGroup>
              {options.map((option) => {
                const selected = values.includes(option.value);
                return (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    keywords={[option.label]}
                    disabled={option.disabled}
                    aria-label={`${option.label}, ${selected ? "Selected" : "Not Selected"}`}
                    onSelect={() => {
                      onValuesChange(
                        multiple
                          ? selected
                            ? values.filter((value) => value !== option.value)
                            : [...values, option.value]
                          : [option.value],
                      );
                      if (!multiple) setOpen(false);
                    }}
                  >
                    <span className="flex-1">{option.label}</span>
                    <UiIcon
                      icon={Check}
                      className={selected ? "opacity-100" : "opacity-0"}
                    />
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
