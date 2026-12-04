"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { UiIcon } from "@rikuj/ui/icon";
import { Popover, PopoverContent, PopoverTrigger } from "@rikuj/ui/popover";
import {
  Command,
  CommandInput,
  CommandEmpty,
  CommandList,
  CommandGroup,
  CommandItem,
} from "@rikuj/ui/command";
import { pageRegistry, pageSearchGroups } from "../../config/navigation";
import { useWorkspace } from "./workspace-provider";

export function PageSearch({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const workspace = useWorkspace();
  const router = useRouter();
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          className={
            compact
              ? "size-9 justify-center px-0 text-muted-foreground"
              : "justify-start text-muted-foreground sm:w-56"
          }
          aria-label="Search Pages"
        >
          <UiIcon icon={Search} />
          {!compact && <span className="hidden sm:inline">Search Pages</span>}
        </Button>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 max-w-[calc(100vw-2rem)] p-0">
        <Command label="Page Search">
          <CommandInput placeholder="Search Pages..." />
          <CommandList>
            <CommandEmpty>No Pages Found</CommandEmpty>
            {pageSearchGroups(workspace.displayContext).map((group) => (
              <CommandGroup key={group.key} heading={group.title}>
                {group.pages.map((page) => (
                  <CommandItem
                    key={page.key}
                    value={page.key}
                    keywords={page.keywords}
                    onSelect={() => {
                      if (!workspace.canNavigate()) return;
                      setOpen(false);
                      router.push(pageRegistry.build(page.key));
                    }}
                  >
                    {page.title}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
