"use client";
import { Button } from "@rikuj/ui/button";
export function ReloadRecordButton({ onDiscard }: { onDiscard: () => void }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={() => {
        if (
          window.confirm(
            "Discard These Unsaved Changes And Load The Current Record?",
          )
        ) {
          onDiscard();
          window.location.reload();
        }
      }}
    >
      Load Current Record
    </Button>
  );
}
