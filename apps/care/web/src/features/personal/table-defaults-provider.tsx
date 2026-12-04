"use client";
import type { ReactNode } from "react";
import { TableViewDefaultsProvider } from "@rikuj/ui/table-view-defaults";
import { useWorkspace } from "../workspace/workspace-provider";
import {
  personalPreferencesStore,
  userTableDefaults,
} from "./preferences-repository";
export function PersonalTableDefaultsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const w = useWorkspace();
  const preferences = personalPreferencesStore.useValue();
  return (
    <TableViewDefaultsProvider
      defaults={userTableDefaults(preferences, w.profile.id)}
    >
      {children}
    </TableViewDefaultsProvider>
  );
}
