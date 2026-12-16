"use client";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { UiIcon } from "@rikuj/ui/icon";
import { useSidebar } from "@rikuj/ui/sidebar";
import { localSessionStore } from "../access/local-session";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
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

const PageSearchContext = createContext<{
  open: () => void;
  shortcut: string;
} | null>(null);

/** One mounted controller keeps keyboard search available even when mobile navigation is closed. */
export function PageSearchProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const shortcut = "Ctrl/⌘ K";
  const session = localSessionStore.useValue();
  const returnFocus = useRef<HTMLElement | null>(null);
  const workspace = useWorkspace();
  const router = useRouter();
  const show = () => {
    if (!workspace.ready || !session.signedIn) return;
    returnFocus.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setOpen(true);
  };
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!workspace.ready || !session.signedIn) return;
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.isComposing &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        if (event.repeat) return;
        if (!open)
          returnFocus.current =
            document.activeElement instanceof HTMLElement
              ? document.activeElement
              : null;
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, workspace.ready, session.signedIn]);
  return (
    <PageSearchContext.Provider value={{ open: show, shortcut }}>
      <Sheet open={open} onOpenChange={setOpen}>
        {children}
        <SheetContent
          side="top"
          showCloseButton={false}
          className="inset-x-auto top-[12vh] left-1/2 w-[calc(100vw-2rem)] max-w-xl -translate-x-1/2 gap-0 rounded-lg border p-0"
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            const previous = returnFocus.current;
            if (previous?.isConnected && previous.getClientRects().length)
              previous.focus();
            else
              document
                .querySelector<HTMLElement>('[data-slot="sidebar-trigger"]')
                ?.focus();
          }}
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Search Pages</SheetTitle>
          </SheetHeader>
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
        </SheetContent>
      </Sheet>
    </PageSearchContext.Provider>
  );
}

export function PageSearchTrigger() {
  const search = useContext(PageSearchContext);
  const sidebar = useSidebar();
  if (!search) throw new Error("PageSearchTrigger requires PageSearchProvider");
  return (
    <Button
      variant="outline"
      onClick={() => {
        sidebar.setOpenMobile(false);
        search.open();
      }}
      className="min-w-0 w-full justify-start gap-2 overflow-hidden px-3 text-muted-foreground group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
      aria-label="Search"
      aria-keyshortcuts="Control+k Meta+k"
      title={`Search (${search.shortcut})`}
    >
      <UiIcon icon={Search} />
      <span className="min-w-0 flex-1 truncate text-left group-data-[collapsible=icon]:hidden">
        Search
      </span>
      <kbd className="ml-auto shrink-0 text-xs group-data-[collapsible=icon]:hidden">
        {search.shortcut}
      </kbd>
    </Button>
  );
}
