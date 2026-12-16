"use client";
import { useState, type ReactNode } from "react";
import { ChevronRight } from "lucide-react";
import { UiIcon } from "./icon";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./collapsible";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "./sidebar";
export type RecordNavigationLeaf = {
  key: string;
  label: string;
  active: boolean;
  link: ReactNode;
};
export type RecordNavigationGroupItem = {
  key: string;
  label: string;
  active: boolean;
  icon: ReactNode;
  children: readonly RecordNavigationLeaf[];
};
export type RecordNavigationItem =
  RecordNavigationLeaf | RecordNavigationGroupItem;

function RecordNavigationGroup({ item }: { item: RecordNavigationGroupItem }) {
  const activeKey = item.children.find((child) => child.active)?.key ?? "";
  const [expansion, setExpansion] = useState({ open: item.active, activeKey });
  const open =
    expansion.activeKey === activeKey
      ? expansion.open
      : item.active || expansion.open;
  const sidebar = useSidebar();
  return (
    <Collapsible
      open={open}
      onOpenChange={(value) => {
        if (sidebar.state === "collapsed" && !sidebar.isMobile) {
          sidebar.setOpen(true);
          setExpansion({ open: true, activeKey });
        } else setExpansion({ open: value, activeKey });
      }}
      asChild
    >
      <SidebarMenuItem>
        <CollapsibleTrigger asChild>
          <SidebarMenuButton tooltip={item.label} title={item.label}>
            {item.icon}
            <span className="min-w-0 flex-1 truncate">{item.label}</span>
            <UiIcon
              icon={ChevronRight}
              size={14}
              className={`ml-auto transition-transform group-data-[collapsible=icon]:hidden ${open ? "rotate-90" : ""}`}
            />
          </SidebarMenuButton>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.children.map((child) => (
              <SidebarMenuSubItem key={child.key}>
                <SidebarMenuSubButton asChild isActive={child.active}>
                  {child.link}
                </SidebarMenuSubButton>
              </SidebarMenuSubItem>
            ))}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}

/** Record menu geometry shared by all entities. The app owns links, scope, titles and allowed sections. */
export function RecordNavigationFrame({
  name,
  back,
  switcher,
  items,
  mainNavigation,
  backLabel,
}: {
  name: string;
  back?: ReactNode;
  backLabel?: string;
  switcher: ReactNode;
  items: readonly RecordNavigationItem[];
  mainNavigation?: ReactNode;
}) {
  return (
    <>
      <SidebarGroup>
        <SidebarMenu>
          <SidebarMenuItem>{switcher}</SidebarMenuItem>
          {back && (
            <SidebarMenuItem>
              <SidebarMenuButton
                asChild
                tooltip={{
                  children: backLabel ?? "Back To Directory",
                  hidden: false,
                }}
              >
                {back}
              </SidebarMenuButton>
            </SidebarMenuItem>
          )}
        </SidebarMenu>
        <SidebarGroupLabel
          title={name}
          className="mt-3 block h-auto truncate px-2 py-2 text-sm font-semibold text-foreground group-data-[collapsible=icon]:hidden"
        >
          {name}
        </SidebarGroupLabel>
        {!mainNavigation && (
          <SidebarMenu>
            {items.map((item) =>
              "children" in item ? (
                <RecordNavigationGroup key={item.key} item={item} />
              ) : (
                <SidebarMenuItem key={item.key}>
                  <SidebarMenuButton
                    asChild
                    isActive={item.active}
                    tooltip={item.label}
                  >
                    {item.link}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ),
            )}
          </SidebarMenu>
        )}
      </SidebarGroup>
      {mainNavigation}
    </>
  );
}
