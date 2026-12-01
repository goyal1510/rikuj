"use client";
import { useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  Users,
  CalendarDays,
  Stethoscope,
  BedDouble,
  FlaskConical,
  Pill,
  Wallet,
  Files,
  ContactRound,
  ChartNoAxesCombined,
  BookOpen,
  Settings,
  ChevronRight,
  Building2,
  MapPin,
  PanelRight,
  StickyNote,
  FolderOpen,
  Sparkles,
} from "lucide-react";
import { Button } from "@rikuj/ui/button";
import { ApplicationUserMenu } from "@rikuj/ui/application-user-menu";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@rikuj/ui/select";

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  SidebarInset,
  SidebarTrigger,
  useSidebar,
} from "@rikuj/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@rikuj/ui/collapsible";
import { UtilityPanel } from "@rikuj/ui/utility-panel";
import { Textarea } from "@rikuj/ui/textarea";
import {
  entryPages,
  navigationGroups,
  pageForPath,
  pageByKey,
  visiblePages,
} from "../../config/navigation";
import {
  previewBusinesses,
  previewCapabilities,
} from "../../config/workspace-fixtures";
import { PreviewContext } from "./workspace-context";
import {
  useWorkspaceProfile,
  setWorkspaceProfile,
  useWorkspaceSelection,
  setWorkspaceSelection,
} from "../auth/ui-session";
import { SignInForm } from "../auth/sign-in-form";
import { ContextSelection } from "../auth/context-selection";
const icons = {
  patients: Users,
  calendar: CalendarDays,
  clinical: Stethoscope,
  hospital: BedDouble,
  lab: FlaskConical,
  pharmacy: Pill,
  finance: Wallet,
  records: Files,
  people: ContactRound,
  reports: ChartNoAxesCombined,
  directories: BookOpen,
  settings: Settings,
};

function CloseSidebarLink({
  href,
  children,
  ...props
}: {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-current"?: "page";
}) {
  const { setOpenMobile } = useSidebar();
  return (
    <Link {...props} href={href} onClick={() => setOpenMobile(false)}>
      {children}
    </Link>
  );
}
export function WorkspaceShell({ children }: { children: ReactNode }) {
  const profile = useWorkspaceProfile();
  const navigationTrigger = useRef<HTMLButtonElement>(null);
  const pathname = usePathname(),
    router = useRouter();
  const selection = useWorkspaceSelection();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [scratchpads, setScratchpads] = useState<Record<string, string>>({});
  const business =
    previewBusinesses.find((item) => item.id === selection?.businessId) ??
    previewBusinesses[0];
  const facility =
    business.facilities.find((item) => item.id === selection?.facilityId) ??
    business.facilities[0];
  const visible = visiblePages(previewCapabilities, new Set(facility.modules));
  const page = pageForPath(pathname);
  const permitted = !!page && visible.some((item) => item.key === page.key);
  const scopeKey = business.id + "/" + facility.id + "/" + pathname;
  const navigateScope = (
    nextBusiness: typeof business,
    nextFacility: typeof facility,
  ) => {
    setWorkspaceSelection(nextBusiness.id, nextFacility.id);
    if (page?.group && !new Set<string>(nextFacility.modules).has(page.group))
      router.replace(pageByKey("start.day").path);
  };
  if (!profile) return <SignInForm />;
  if (!selection) return <ContextSelection />;
  return (
    <PreviewContext
      value={{
        business: business.name,
        facility: facility.name,
        facilityId: facility.id,
      }}
    >
      <SidebarProvider
        open={sidebarOpen}
        onOpenChange={setSidebarOpen}
        style={{ "--sidebar-width": "13.5rem" } as React.CSSProperties}
      >
        <a href="#page-content" className="skip-link">
          Skip to content
        </a>
        <Sidebar
          collapsible="icon"
          onMobileCloseAutoFocus={(event) => {
            event.preventDefault();
            navigationTrigger.current?.focus();
          }}
          className="border-r"
        >
          <SidebarHeader className="gap-2 p-3">
            <div className="flex items-center justify-between">
              <Link href={pageByKey("start.day").path} className="brand">
                <Image
                  src="/brand/rikuj-approved-wordmark.png"
                  alt="Rikuj"
                  width={94}
                  height={39}
                  priority
                />
              </Link>
              <SidebarTrigger
                className="md:hidden"
                aria-label="Close navigation"
              />
            </div>
            <div className="space-y-2 group-data-[collapsible=icon]:hidden">
              <div>
                <label htmlFor="business-switcher" className="sr-only">
                  Organisation
                </label>
                <Select
                  value={business.id}
                  onValueChange={(id) => {
                    const next = previewBusinesses.find(
                      (item) => item.id === id,
                    );
                    if (next) navigateScope(next, next.facilities[0]);
                  }}
                >
                  <SelectTrigger
                    id="business-switcher"
                    className="w-full bg-card"
                  >
                    <Building2 className="size-4 shrink-0 text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {previewBusinesses.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="facility-switcher" className="sr-only">
                  Facility
                </label>
                <Select
                  value={facility.id}
                  onValueChange={(id) => {
                    const next = business.facilities.find(
                      (item) => item.id === id,
                    );
                    if (next) navigateScope(business, next);
                  }}
                >
                  <SelectTrigger
                    id="facility-switcher"
                    className="w-full bg-card"
                  >
                    <MapPin className="size-4 shrink-0 text-muted-foreground" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {business.facilities.map((item) => (
                      <SelectItem key={item.id} value={item.id}>
                        {item.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </SidebarHeader>
          <SidebarContent>
            <nav aria-label="Main navigation">
              <SidebarGroup className="px-3">
                <SidebarMenu>
                  {visible
                    .filter((item) => item.group === null)
                    .map((item) => (
                      <SidebarMenuItem key={item.key}>
                        <SidebarMenuButton
                          asChild
                          isActive={pathname === item.path}
                          tooltip={item.title}
                        >
                          <CloseSidebarLink
                            href={item.path}
                            aria-current={
                              pathname === item.path ? "page" : undefined
                            }
                          >
                            {item.key === "start.day" ? (
                              <CalendarDays />
                            ) : (
                              <ContactRound />
                            )}
                            <span>{item.title}</span>
                          </CloseSidebarLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                </SidebarMenu>
              </SidebarGroup>
              <SidebarGroup className="px-3 pt-1">
                <SidebarMenu>
                  {navigationGroups.map((group) => {
                    const destinations = visible.filter(
                      (item) => item.group === group.key,
                    );
                    if (!destinations.length) return null;
                    const Icon = icons[group.icon];
                    return (
                      <Collapsible
                        key={group.key + ":" + facility.id}
                        open={expanded[group.key] ?? page?.group === group.key}
                        onOpenChange={(open) =>
                          setExpanded((previous) => ({
                            ...previous,
                            [group.key]: open,
                          }))
                        }
                        className="group/navigation"
                      >
                        <SidebarMenuItem>
                          <CollapsibleTrigger asChild>
                            <SidebarMenuButton
                              tooltip={group.title}
                              onClick={(event) => {
                                if (!sidebarOpen) {
                                  event.preventDefault();
                                  setExpanded((previous) => ({
                                    ...previous,
                                    [group.key]: true,
                                  }));
                                  setSidebarOpen(true);
                                }
                              }}
                            >
                              <Icon />
                              <span>{group.title}</span>
                              <ChevronRight className="ml-auto transition-transform group-data-[state=open]/navigation:rotate-90" />
                            </SidebarMenuButton>
                          </CollapsibleTrigger>
                          <CollapsibleContent>
                            <SidebarMenuSub>
                              {destinations.map((item) => (
                                <SidebarMenuSubItem key={item.key}>
                                  <SidebarMenuSubButton
                                    asChild
                                    isActive={pathname === item.path}
                                  >
                                    <CloseSidebarLink
                                      href={item.path}
                                      aria-current={
                                        pathname === item.path
                                          ? "page"
                                          : undefined
                                      }
                                    >
                                      <span>{item.title}</span>
                                    </CloseSidebarLink>
                                  </SidebarMenuSubButton>
                                </SidebarMenuSubItem>
                              ))}
                            </SidebarMenuSub>
                          </CollapsibleContent>
                        </SidebarMenuItem>
                      </Collapsible>
                    );
                  })}
                </SidebarMenu>
              </SidebarGroup>
            </nav>
          </SidebarContent>
          <SidebarFooter className="border-t p-2">
            <ApplicationUserMenu
              user={profile}
              onSignOut={() => {
                setWorkspaceProfile(null);
                router.replace(entryPages.login.path);
              }}
            />
          </SidebarFooter>
        </Sidebar>
        <SidebarInset className="min-w-0 bg-card">
          <header className="shell-header">
            <div className="flex min-w-0 items-center gap-3">
              <SidebarTrigger
                ref={navigationTrigger}
                aria-label="Toggle navigation"
              />
              <span className="h-5 border-l" />
              {page?.group && (
                <span className="hidden text-sm text-muted-foreground lg:inline">
                  {
                    navigationGroups.find((item) => item.key === page.group)
                      ?.title
                  }
                </span>
              )}
            </div>
          </header>
          <div className="flex min-h-0 flex-1">
            <main
              id="page-content"
              tabIndex={-1}
              className="workspace-content min-w-0 flex-1 outline-none"
            >
              {permitted ? (
                children
              ) : (
                <div className="p-8">
                  <p>This destination is outside the selected facility.</p>
                  <Button asChild className="mt-4">
                    <Link href={pageByKey("start.day").path}>Go to My day</Link>
                  </Button>
                </div>
              )}
            </main>
            <UtilityPanel
              key={scopeKey}
              defaultDesktopTool={
                page?.key === "start.day" ? "notes" : undefined
              }
              tools={[
                {
                  key: "notes",
                  label: "Notes",
                  icon: <StickyNote className="size-5" />,
                  content: (
                    <>
                      <label
                        htmlFor="scratchpad"
                        className="mb-3 block text-sm font-medium"
                      >
                        Quick notes
                      </label>
                      <Textarea
                        id="scratchpad"
                        className="min-h-20"
                        rows={6}
                        value={scratchpads[scopeKey] ?? ""}
                        onChange={(event) =>
                          setScratchpads((previous) => ({
                            ...previous,
                            [scopeKey]: event.target.value,
                          }))
                        }
                        placeholder="Add a note for today…"
                      />
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                        Clears on refresh. Not a patient note.
                      </p>
                    </>
                  ),
                },
                {
                  key: "files",
                  label: "Files",
                  icon: <FolderOpen className="size-5" />,
                  content: (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      No record selected. Record attachments will appear here
                      when the document workflow is connected.
                    </p>
                  ),
                },
                {
                  key: "assistance",
                  label: "Assistance",
                  icon: <Sparkles className="size-5" />,
                  content: (
                    <>
                      <PanelRight className="mb-4 size-6 text-primary" />
                      <p className="text-sm font-medium">
                        Assistance is not connected yet
                      </p>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        Manual workflows will remain available independently. No
                        text or files from this workspace are sent to AI.
                      </p>
                    </>
                  ),
                },
              ]}
            />
          </div>
        </SidebarInset>
      </SidebarProvider>
    </PreviewContext>
  );
}
