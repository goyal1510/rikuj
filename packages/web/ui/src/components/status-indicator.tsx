"use client";
import { useState } from "react";
import { Check, TriangleAlert, Info } from "lucide-react";
import { Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";
import { UiIcon } from "./icon";
import { cn } from "../lib/cn";
import type { ChipTone } from "./chips";
const icons = { check: Check, alert: TriangleAlert, info: Info };
const tones: Record<ChipTone, string> = {
  success: "text-[var(--chip-success-fg)]",
  warning: "text-[var(--chip-warning-fg)]",
  danger: "text-[var(--chip-danger-fg)]",
  neutral: "text-muted-foreground",
};
/** Semantic icon and accessible source label only. The owning domain chooses the actual status meaning. */
export function StatusIndicator({
  label,
  kind = "info",
  tone = "neutral",
  ariaLabel,
}: {
  label: string;
  kind?: keyof typeof icons;
  tone?: ChipTone;
  ariaLabel?: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Tooltip open={open} onOpenChange={setOpen}>
      <TooltipTrigger asChild>
        <button
          type="button"
          aria-label={ariaLabel ?? label}
          onClick={(event) => {
            event.preventDefault();
            setOpen(true);
          }}
          className={cn(
            "inline-flex size-8 shrink-0 items-center justify-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            tones[tone],
          )}
        >
          <UiIcon icon={icons[kind]} size={16} />
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={4}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
