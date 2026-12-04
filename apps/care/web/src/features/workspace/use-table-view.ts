"use client";
import { parseTableView, type TableView } from "@rikuj/ui/table-view";
import { createBrowserStore } from "../local/browser-store";
import { useTableViewDefaults } from "@rikuj/ui/table-view-defaults";
import { useWorkspace } from "./workspace-provider";
const views = createBrowserStore<Record<string, TableView>>(
  "rikuj.table-views.v1",
  {},
  (value) =>
    value && typeof value === "object" && !Array.isArray(value)
      ? (value as Record<string, TableView>)
      : {},
);
/** Personal layout only; filters, selection and data-access rules remain with their owning feature. */
export function useScopedTableView(
  pageKey: string,
  columns: readonly string[],
  groupable: readonly string[] = [],
) {
  const workspace = useWorkspace();
  const stored = views.useValue();
  const defaults = useTableViewDefaults();
  const key = `${workspace.scopeKey}/${pageKey}`;
  return {
    view: parseTableView(stored[key], columns, groupable, defaults),
    onViewChange: (next: TableView) =>
      views.update((current) => ({
        ...current,
        [key]: parseTableView(next, columns, groupable, defaults),
      })),
  };
}
