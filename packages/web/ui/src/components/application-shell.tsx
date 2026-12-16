"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  type ComponentProps,
  type ReactNode,
  type RefObject,
} from "react";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  SidebarRail,
} from "./sidebar";

const ShellTrigger = createContext<RefObject<HTMLButtonElement | null> | null>(
  null,
);

/** Shared geometry only. Apps supply approved navigation, context and account content. */
export function ApplicationShell({
  sidebar,
  header,
  children,
  sidebarPreferences,
}: {
  sidebar?: ReactNode;
  header?: ReactNode;
  children: ReactNode;
  sidebarPreferences?: { defaultOpen: boolean; defaultWidth: number };
}) {
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <ShellTrigger.Provider value={trigger}>
      <SidebarProvider
        {...sidebarPreferences}
        className="h-svh min-h-0 overflow-hidden"
      >
        <a
          href="#page-content"
          className="sr-only z-50 rounded-md bg-card px-4 py-2 text-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip To Content
        </a>
        {sidebar}
        <SidebarInset
          id="page-content"
          tabIndex={-1}
          className="min-h-0 min-w-0 overflow-hidden"
        >
          {header}
          <div className="min-h-0 min-w-0 flex-1 overflow-y-auto bg-background">
            {children}
          </div>
        </SidebarInset>
      </SidebarProvider>
    </ShellTrigger.Provider>
  );
}

/** One canonical header toggle also owns focus return from the mobile Sheet. */
export function ApplicationSidebarTrigger(
  props: Omit<ComponentProps<typeof SidebarTrigger>, "ref">,
) {
  const trigger = useContext(ShellTrigger);
  if (!trigger)
    throw new Error("ApplicationSidebarTrigger requires ApplicationShell");
  return <SidebarTrigger {...props} ref={trigger} />;
}

export function ApplicationHeader({
  title,
  leading,
  actions,
  heading = false,
  titleContent,
}: {
  title: string;
  leading?: ReactNode;
  actions?: ReactNode;
  heading?: boolean;
  titleContent?: ReactNode;
}) {
  const headerRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const header = headerRef.current;
    if (!header || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const previous = root.style.getPropertyValue("--application-header-height");
    const measure = () =>
      root.style.setProperty(
        "--application-header-height",
        `${header.getBoundingClientRect().height}px`,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    return () => {
      observer.disconnect();
      if (previous)
        root.style.setProperty("--application-header-height", previous);
      else root.style.removeProperty("--application-header-height");
    };
  }, []);
  return (
    <header
      ref={headerRef}
      data-slot="application-header"
      className="flex min-h-14 shrink-0 flex-col items-stretch gap-2 border-b bg-card px-4 py-2 md:flex-row md:items-center md:justify-between md:gap-3 md:px-6"
    >
      <div className="flex min-w-0 flex-1 items-center gap-3">
        {leading}
        {titleContent ? (
          <div className="min-w-0 flex-1">
            {heading && <h1 className="sr-only">{title}</h1>}
            {titleContent}
          </div>
        ) : heading ? (
          <h1
            className="min-w-0 truncate text-base font-semibold"
            title={title}
          >
            {title}
          </h1>
        ) : (
          <span className="truncate text-base font-semibold">{title}</span>
        )}
      </div>
      {actions && (
        <div className="flex min-w-0 flex-wrap items-center justify-end gap-2 md:shrink-0">
          {actions}
        </div>
      )}
    </header>
  );
}

export function ApplicationSidebarFrame({
  brand,
  context,
  navigation,
  footer,
}: {
  brand: ReactNode;
  context?: ReactNode;
  navigation: ReactNode;
  footer?: ReactNode;
}) {
  const trigger = useContext(ShellTrigger);
  return (
    <Sidebar
      collapsible="icon"
      onMobileCloseAutoFocus={(event) => {
        if (trigger?.current) {
          event.preventDefault();
          trigger.current.focus();
        }
      }}
    >
      <SidebarHeader className="gap-3 p-3 [&_.selection-chip]:w-full group-data-[collapsible=icon]:px-2">
        {brand}
        {context}
      </SidebarHeader>
      <SidebarContent>
        <nav aria-label="Main Navigation">{navigation}</nav>
      </SidebarContent>
      {footer && (
        <SidebarFooter className="border-t p-3 group-data-[collapsible=icon]:p-2">
          {footer}
        </SidebarFooter>
      )}
      <SidebarRail />
    </Sidebar>
  );
}
