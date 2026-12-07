"use client";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { Button } from "@rikuj/ui/button";
export default function ErrorPage({ retry }: { retry: () => void }) {
  return (
    <div role="alert">
      <UnavailablePage
        title="Unable To Open Page"
        action={<Button onClick={retry}>Try Again</Button>}
      />
    </div>
  );
}
