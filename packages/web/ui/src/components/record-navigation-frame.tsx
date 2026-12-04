"use client";
import type { ReactNode } from "react";
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "./sidebar";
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
  items: readonly {
    key: string;
    label: string;
    active: boolean;
    link: ReactNode;
  }[];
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
            {items.map((item) => (
              <SidebarMenuItem key={item.key}>
                <SidebarMenuButton
                  asChild
                  isActive={item.active}
                  tooltip={item.label}
                >
                  {item.link}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        )}
      </SidebarGroup>
      {mainNavigation}
    </>
  );
}
