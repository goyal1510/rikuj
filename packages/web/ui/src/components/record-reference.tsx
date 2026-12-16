"use client";
import { useState, type ReactNode } from "react";
import { Copy, ChevronDown } from "lucide-react";
import { Button } from "./button";
import { PageActionMenuProvider } from "./page-heading-context";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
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
  const [message, setMessage] = useState("");
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" aria-label="Actions">
            Actions
            <ChevronDown aria-hidden="true" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <PageActionMenuProvider>{children}</PageActionMenuProvider>
          {children && reference && <DropdownMenuSeparator />}
          {reference && (
            <>
              <DropdownMenuLabel className="max-w-72 select-text break-all font-normal">
                {reference}
              </DropdownMenuLabel>
              <DropdownMenuItem
                onSelect={async (event) => {
                  event.preventDefault();
                  try {
                    await navigator.clipboard.writeText(reference);
                    setMessage("Reference Copied");
                  } catch {
                    setMessage(
                      "Copy Unavailable. Open Record Reference To Select The Text.",
                    );
                  }
                }}
              >
                <Copy aria-hidden="true" />
                Copy Reference
              </DropdownMenuItem>
            </>
          )}
          {message && (
            <p
              role="status"
              className="max-w-72 px-2 py-1.5 text-xs text-muted-foreground"
            >
              {message}
            </p>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
