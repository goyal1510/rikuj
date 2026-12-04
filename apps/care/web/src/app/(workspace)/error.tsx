"use client";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <div role="alert">
      <UnavailablePage
        title="Unable To Open Page"
        action={<Button onClick={reset}>Try Again</Button>}
      />
    </div>
  );
}
