"use client";
import { useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "./button";
import { UiIcon } from "./icon";
import { ActionIcon } from "./action-icon";
import { PageActionMenuProvider } from "./page-heading-context";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "./dropdown-menu";
/** Optional lookup control. A reference stays available without becoming the page title. */
export function RecordReference({
  reference,
  children,
}: {
  reference?: string;
  children?: ReactNode;
}) {
  const [feedback, setFeedback] = useState<{
    reference: string;
    copied: boolean;
  }>();
  const copied =
    feedback !== undefined &&
    feedback.reference === reference &&
    feedback.copied;
  const failed =
    feedback !== undefined &&
    feedback.reference === reference &&
    !feedback.copied;
  return (
    <>
      <DropdownMenu onOpenChange={() => setFeedback(undefined)}>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" aria-label="Actions">
            Actions
            <UiIcon icon={ChevronDown} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <PageActionMenuProvider>{children}</PageActionMenuProvider>
          {children && reference && <DropdownMenuSeparator />}
          {reference && (
            <DropdownMenuItem
              aria-label={`Copy Reference ${reference}`}
              title={copied ? "Copied" : "Click To Copy"}
              className="max-w-72 select-text"
              onSelect={async (event) => {
                event.preventDefault();
                try {
                  await navigator.clipboard.writeText(reference);
                  setFeedback({ reference, copied: true });
                } catch {
                  setFeedback({ reference, copied: false });
                }
              }}
            >
              {copied ? (
                <ActionIcon
                  intent="confirm"
                  className="text-[var(--chip-success-fg)]"
                />
              ) : (
                <ActionIcon intent="copy" />
              )}
              <span className="min-w-0 break-all">{reference}</span>
            </DropdownMenuItem>
          )}
          {copied && (
            <span role="status" className="sr-only">
              Reference Copied
            </span>
          )}
          {failed && (
            <p
              role="alert"
              className="max-w-72 px-2 py-1.5 text-xs text-muted-foreground"
            >
              Copy Unavailable. Select The Reference To Copy.
            </p>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
