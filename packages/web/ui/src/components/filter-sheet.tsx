"use client";
import { useState, type ReactNode } from "react";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "./button";
import { UiIcon } from "./icon";
import { FormActions } from "./form-layout";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "./sheet";
/** The feature owns staged/applied values; closing without Apply leaves the applied query unchanged. */
export function FilterSheet({
  children,
  activeCount = 0,
  onOpen,
  onClear,
  onApply,
}: {
  children: ReactNode;
  activeCount?: number;
  onOpen: () => void;
  onClear: () => void;
  onApply: () => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) onOpen();
        setOpen(next);
      }}
    >
      <SheetTrigger asChild>
        <Button type="button" variant="outline" size="sm">
          <UiIcon icon={SlidersHorizontal} size={16} />
          Filters{activeCount > 0 ? ` (${activeCount})` : ""}
        </Button>
      </SheetTrigger>
      <SheetContent className="overflow-y-auto">
        <SheetHeader>
          <SheetTitle>Filters</SheetTitle>
        </SheetHeader>
        <div className="grid gap-5 p-5">
          {children}
          <FormActions>
            <Button type="button" variant="outline" onClick={onClear}>
              Clear
            </Button>
            <Button
              type="button"
              onClick={() => {
                onApply();
                setOpen(false);
              }}
            >
              Apply Filters
            </Button>
          </FormActions>
        </div>
      </SheetContent>
    </Sheet>
  );
}
