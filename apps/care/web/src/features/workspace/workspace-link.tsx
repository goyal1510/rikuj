"use client";
import Link from "next/link";
import type { ComponentProps } from "react";
import { useWorkspace } from "./workspace-provider";
import { useSidebar } from "@rikuj/ui/sidebar";

export function WorkspaceLink({
  onNavigate,
  ...props
}: ComponentProps<typeof Link>) {
  const workspace = useWorkspace();
  const { setOpenMobile } = useSidebar();
  return (
    <Link
      {...props}
      onNavigate={(event) => {
        if (!workspace.canNavigate()) {
          event.preventDefault();
          return;
        }
        onNavigate?.(event);
        setOpenMobile(false);
      }}
    />
  );
}
