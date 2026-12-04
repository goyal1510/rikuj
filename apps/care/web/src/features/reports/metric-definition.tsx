"use client";
import { Popover, PopoverTrigger, PopoverContent } from "@rikuj/ui/popover";
import { Button } from "@rikuj/ui/button";
export function MetricDefinition({
  label,
  basis,
  context,
}: {
  label: string;
  basis: string;
  context?: string;
}) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          size="sm"
          variant="ghost"
          aria-label={"Definition For " + label}
        >
          Definition
        </Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-2 text-sm">
        <p className="font-medium">{label}</p>
        <p>{basis}</p>
        {context && <p>{context}</p>}
      </PopoverContent>
    </Popover>
  );
}
