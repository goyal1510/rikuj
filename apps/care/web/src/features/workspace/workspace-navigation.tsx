"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ChevronRight, Folder } from "lucide-react";
import { UiIcon } from "@rikuj/ui/icon";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@rikuj/ui/collapsible";
import {
  SidebarGroup,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebar,
} from "@rikuj/ui/sidebar";
import {
  navigationGroups,
  navigationGroupLabel,
  pageRegistry,
} from "../../config/navigation";
import { navigationIcons } from "../../config/icons";
import { createBrowserStore } from "../local/browser-store";
import { useWorkspace } from "./workspace-provider";
import { WorkspaceLink } from "./workspace-link";

const groupStore = createBrowserStore<Record<string, boolean>>(
  "rikuj.navigation.v1",
  {},
  (value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return {};
    return Object.fromEntries(
      Object.entries(value).filter(([, open]) => typeof open === "boolean"),
    );
  },
);

export function WorkspaceNavigation() {
  const workspace = useWorkspace();
  const pathname = usePathname();
  const { state, setOpen, isMobile } = useSidebar();
  const expanded = groupStore.useValue();
  const items = pageRegistry.navigation(workspace.displayContext);
  const active = pageRegistry.match(pathname)?.key;
  const navigationOwner = active
    ? pageRegistry.navigationOwner(active, workspace.displayContext)
    : undefined;
  const activeGroup = items.find((item) => item.key === navigationOwner)
    ?.navigation?.group;
  const prefix = `${workspace.profile.id}/${workspace.organization.id}/`;
  useEffect(() => {
    if (activeGroup)
      groupStore.update((current) => ({
        ...current,
        [prefix + activeGroup]: true,
      }));
  }, [pathname, activeGroup, prefix]);
  return (
    <SidebarGroup>
      <SidebarMenu>
        {items
          .filter((item) => item.navigation?.group === "start")
          .map((item) => (
            <SidebarMenuItem key={item.key}>
              <SidebarMenuButton
                asChild
                isActive={item.key === navigationOwner}
                tooltip={item.title}
              >
                <WorkspaceLink
                  href={pageRegistry.build(item.key)}
                  title={item.title}
                  aria-current={item.key === active ? "page" : undefined}
                >
                  <UiIcon
                    icon={navigationIcons[item.navigation!.icon] ?? Folder}
                  />
                  <span className="min-w-0 truncate">
                    {pageRegistry.sidebarLabel(item.key)}
                  </span>
                </WorkspaceLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        {navigationGroups.map((group) => {
          const children = items.filter(
            (item) => item.navigation?.group === group.key,
          );
          if (!children.length) return null;
          const key = prefix + group.key;
          const open = expanded[key] ?? activeGroup === group.key;
          return (
            <Collapsible
              key={key}
              open={open}
              onOpenChange={(value) => {
                if (state === "collapsed" && !isMobile) {
                  setOpen(true);
                  groupStore.update((current) => ({ ...current, [key]: true }));
                } else
                  groupStore.update((current) => ({
                    ...current,
                    [key]: value,
                  }));
              }}
              asChild
            >
              <SidebarMenuItem>
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    tooltip={group.title}
                    aria-label={navigationGroupLabel(group)}
                    title={group.title}
                  >
                    <UiIcon icon={navigationIcons[group.icon] ?? Folder} />
                    <span className="min-w-0 flex-1 truncate">
                      {navigationGroupLabel(group)}
                    </span>
                    <UiIcon
                      icon={ChevronRight}
                      size={14}
                      className={`ml-auto transition-transform group-data-[collapsible=icon]:hidden ${open ? "rotate-90" : ""}`}
                    />
                  </SidebarMenuButton>
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarMenuSub>
                    {children.map((item) => (
                      <SidebarMenuSubItem key={item.key}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={item.key === navigationOwner}
                        >
                          <WorkspaceLink
                            href={pageRegistry.build(item.key)}
                            title={item.title}
                            aria-current={
                              item.key === active ? "page" : undefined
                            }
                          >
                            <span className="min-w-0 truncate">
                              {pageRegistry.sidebarLabel(item.key)}
                            </span>
                          </WorkspaceLink>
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
  );
}
