"use client";
import type { ReactNode } from "react";
import { UiIcon } from "./icon";
import { ChevronUp, LogOut, Mail } from "lucide-react";
import { Button } from "./button";
import { useSidebar } from "./sidebar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "./dropdown-menu";

/** Sidebar account presentation. The consuming app owns its session and sign-out. */
export function ApplicationUserMenu({
  user,
  onSignOut,
  menuItems,
}: {
  user: { name: string; email: string; initials: string };
  onSignOut?: () => void;
  menuItems?: ReactNode;
}) {
  const { isMobile, setOpen } = useSidebar();
  return (
    <DropdownMenu
      onOpenChange={(open) => {
        if (open && !isMobile) setOpen(true);
      }}
    >
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          aria-label={user.name + " account menu"}
          className="h-10 w-full justify-start gap-2 rounded-lg border border-sidebar-border px-2 hover:bg-sidebar-accent group-data-[collapsible=icon]:size-8 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:p-0"
        >
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-sidebar-accent text-xs font-semibold text-sidebar-accent-foreground group-data-[collapsible=icon]:size-6">
            {user.initials}
          </span>
          <span className="min-w-0 flex-1 truncate text-left text-sm font-medium group-data-[collapsible=icon]:hidden">
            {user.name}
          </span>
          <UiIcon
            icon={ChevronUp}
            className="size-4 shrink-0 text-muted-foreground group-data-[collapsible=icon]:hidden"
            aria-hidden="true"
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        side="top"
        align="start"
        sideOffset={6}
        className="w-[var(--radix-dropdown-menu-trigger-width)] min-w-0 overflow-hidden p-0"
      >
        <DropdownMenuLabel className="px-3 py-3">
          <span className="block text-sm">{user.name}</span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="my-0" />
        <DropdownMenuLabel className="flex items-center gap-2 px-3 py-3 font-normal">
          <UiIcon
            icon={Mail}
            className="size-4 shrink-0 text-muted-foreground"
            aria-hidden="true"
          />
          <span className="truncate text-xs text-muted-foreground">
            {user.email}
          </span>
        </DropdownMenuLabel>
        <DropdownMenuSeparator className="my-0" />
        {menuItems}
        <DropdownMenuItem
          className="h-10 rounded-none px-3"
          onSelect={onSignOut}
          disabled={!onSignOut}
        >
          <UiIcon icon={LogOut} className="size-4" />
          Sign Out
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
