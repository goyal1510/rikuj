"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { Bell } from "lucide-react";
import { UiIcon } from "@rikuj/ui/icon";
import { Button } from "@rikuj/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
} from "@rikuj/ui/dropdown-menu";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { pageRegistry } from "../../config/navigation";
import { useInbox } from "./use-inbox";
import {
  inboxRepository,
  inboxKindLabels,
  inboxSourceHref,
} from "./inbox-repository";
export function NotificationMenu() {
  const context = useLocalActionContext();
  const rows = useInbox().filter((row) => !row.read);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={
            rows.length
              ? `Notifications: ${rows.length} Unread`
              : "Notifications"
          }
        >
          <UiIcon icon={Bell} size={20} />
          {!!rows.length && (
            <span
              aria-hidden="true"
              className="absolute right-0 top-0 flex min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-semibold text-primary-foreground"
            >
              {rows.length > 99 ? "99+" : rows.length}
            </span>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        className="w-80 max-w-[calc(100vw-2rem)]"
      >
        <DropdownMenuLabel>Notifications</DropdownMenuLabel>
        {rows.length ? (
          rows.slice(0, 5).map((row) => (
            <DropdownMenuItem key={row.id} asChild>
              <WorkspaceLink
                className="grid gap-1"
                href={inboxSourceHref(row)}
                onNavigate={() =>
                  inboxRepository.setRead(row.id, true, context)
                }
              >
                <span className="line-clamp-2 font-medium">{row.subject}</span>
                <span className="text-xs text-muted-foreground">
                  {row.patientName} · {inboxKindLabels[row.kind]}
                </span>
              </WorkspaceLink>
            </DropdownMenuItem>
          ))
        ) : (
          <DropdownMenuItem disabled>No Unread Notifications</DropdownMenuItem>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <WorkspaceLink href={pageRegistry.build("personal.inbox")}>
            <ActionIcon intent="notifications" />
            View All Notifications
          </WorkspaceLink>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
