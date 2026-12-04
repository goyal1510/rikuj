"use client";
import { createContext, useContext, type ReactNode } from "react";
import { defaultTableView, type TableView } from "../lib/table-view";
type Defaults = Pick<TableView, "pageSize" | "density">;
const TableDefaultsContext = createContext<Defaults>(defaultTableView);
/** Personal presentation only. The app supplies resolved user defaults; data, filters and authority are not included. */
export function TableViewDefaultsProvider({
  defaults,
  children,
}: {
  defaults: Defaults;
  children: ReactNode;
}) {
  return (
    <TableDefaultsContext.Provider value={defaults}>
      {children}
    </TableDefaultsContext.Provider>
  );
}
export function useTableViewDefaults() {
  return useContext(TableDefaultsContext);
}
