"use client";

import { Tooltip, TooltipTrigger, TooltipContent } from "./tooltip";
import { useTableViewDefaults } from "./table-view-defaults";
import { useMemo, useState, type ReactNode } from "react";
import {
  useTable,
  type ColumnDef,
  type RowData,
  type RowSelectionState,
} from "@tanstack/react-table";
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronDown,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import {
  dataTableFeatures,
  createColumnHelper,
  type DataTableFeatures,
} from "../lib/table-features";
import {
  defaultTableView,
  defaultReferenceColumnIds,
  resolveTableVisibility,
  recordSelectionLabel,
  type TableView,
} from "../lib/table-view";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "./table";
import { Button } from "./button";
import { Input } from "./input";
import { Checkbox } from "./checkbox";
import { UiIcon } from "./icon";
import { SearchablePicker } from "./searchable-picker";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

export { createColumnHelper };
export type { DataTableFeatures, TableView };
export type DataTableColumn<T extends RowData> = ColumnDef<
  DataTableFeatures,
  T
>;

function updated<T>(change: T | ((old: T) => T), old: T): T {
  return typeof change === "function" ? (change as (old: T) => T)(old) : change;
}

/** Shared table interaction, not a record editor or data fetcher. Domains own columns and filters. */
export function DataTable<T extends RowData>({
  columns,
  data,
  getRowId,
  rowLabel,
  labels,
  view,
  onViewChange,
  filters,
  formatGroup,
  empty = "No Records Found",
  referenceColumnIds = defaultReferenceColumnIds,
}: {
  columns: DataTableColumn<T>[];
  data: T[];
  getRowId: (row: T) => string;
  rowLabel: (row: T) => string;
  labels: Record<string, string>;
  view?: TableView;
  onViewChange?: (view: TableView) => void;
  filters?: ReactNode;
  formatGroup?: (columnId: string, value: unknown) => string;
  empty?: string;
  /** Rikuj public references are optional lookup columns; source-issued business numbers are separate. */
  referenceColumnIds?: readonly string[];
}) {
  const defaults = useTableViewDefaults();
  const resetView: TableView = { ...defaultTableView, ...defaults };
  const resolvedView = view ?? resetView;
  const [localView, setLocalView] = useState(resolvedView);
  const current = onViewChange ? resolvedView : localView;
  const setView = (next: TableView) =>
    onViewChange ? onViewChange(next) : setLocalView(next);
  const [search, setSearch] = useState("");
  const [pageIndex, setPageIndex] = useState(0);
  const [selection, setSelection] = useState<RowSelectionState>({});
  const allColumns = useMemo(() => {
    const helper = createColumnHelper<DataTableFeatures, T>();
    return helper.columns([
      helper.display({
        id: "_select",
        enableSorting: false,
        enableHiding: false,
        enableGrouping: false,
        header: ({ table }) => (
          <Checkbox
            aria-label="Select This Page"
            checked={
              table.getIsAllPageRowsSelected()
                ? true
                : table.getIsSomePageRowsSelected()
                  ? "indeterminate"
                  : false
            }
            onCheckedChange={(checked) =>
              table.toggleAllPageRowsSelected(checked === true)
            }
          />
        ),
        cell: ({ row, table }) => (
          <Checkbox
            aria-label={`Select ${recordSelectionLabel(
              rowLabel(row.original),
              table
                .getAllLeafColumns()
                .filter((column) => referenceColumnIds.includes(column.id))
                .map((column) => row.getValue(column.id)),
              row.getValue(
                table
                  .getAllLeafColumns()
                  .find(
                    (column) =>
                      column.id !== "_select" &&
                      !referenceColumnIds.includes(column.id) &&
                      !column.getCanHide(),
                  )?.id ?? "_select",
              ),
            )}`}
            checked={row.getIsSelected()}
            onCheckedChange={(checked) => row.toggleSelected(checked === true)}
          />
        ),
      }),
      ...columns,
    ]);
  }, [columns, rowLabel, referenceColumnIds]);
  const table = useTable({
    features: dataTableFeatures,
    data,
    columns: allColumns,
    getRowId,
    globalFilterFn: "includesString",
    defaultColumn: { sortFn: "alphanumeric", enableGrouping: false },
    initialState: { expanded: true },
    state: {
      sorting: current.sorting,
      columnVisibility: resolveTableVisibility(
        allColumns.map((column) => ({
          id:
            "id" in column && column.id
              ? column.id
              : "accessorKey" in column
                ? String(column.accessorKey)
                : "",
          required: column.enableHiding === false,
        })),
        current.visibility,
        referenceColumnIds,
      ),
      grouping: current.grouping,
      globalFilter: search,
      pagination: { pageIndex, pageSize: current.pageSize },
      rowSelection: selection,
    },
    onSortingChange: (change) => {
      setView({ ...current, sorting: updated(change, current.sorting) });
      setPageIndex(0);
    },
    onColumnVisibilityChange: (change) =>
      setView({ ...current, visibility: updated(change, current.visibility) }),
    onGroupingChange: (change) => {
      setView({ ...current, grouping: updated(change, current.grouping) });
      setPageIndex(0);
      setSelection({});
    },
    onGlobalFilterChange: (change) => {
      setSearch(updated(change, search));
      setPageIndex(0);
      setSelection({});
    },
    onPaginationChange: (change) => {
      const next = updated(change, { pageIndex, pageSize: current.pageSize });
      setPageIndex(next.pageIndex);
      if (next.pageSize !== current.pageSize)
        setView({ ...current, pageSize: next.pageSize });
    },
    onRowSelectionChange: setSelection,
  });
  const count = table.getFilteredRowModel().rows.length;
  const visibleColumns = table.getVisibleLeafColumns();
  const hideable = table
    .getAllLeafColumns()
    .filter((column) => column.getCanHide());
  const groupable = table
    .getAllLeafColumns()
    .filter((column) => column.getCanGroup());
  return (
    <div className="grid min-w-0 gap-4">
      <div className="flex flex-wrap items-center gap-2">
        <Input
          aria-label="Search Records"
          placeholder="Search Records..."
          value={search}
          onChange={(event) => table.setGlobalFilter(event.target.value)}
          className="max-w-xs bg-card"
        />
        {filters}
        <SearchablePicker
          label="Columns"
          triggerLabel="Columns"
          multiple
          options={hideable.map((column) => ({
            value: column.id,
            label: labels[column.id] ?? column.id,
          }))}
          values={hideable
            .filter((column) => column.getIsVisible())
            .map((column) => column.id)}
          onValuesChange={(values) => {
            setView({
              ...current,
              visibility: Object.fromEntries(
                hideable.map((column) => [
                  column.id,
                  values.includes(column.id),
                ]),
              ),
            });
          }}
        />
        {groupable.length > 0 && (
          <SearchablePicker
            label="Group By"
            triggerLabel={
              current.grouping.length
                ? `Group: ${labels[current.grouping[0]!]}`
                : "Group By"
            }
            options={[
              { value: "none", label: "No Grouping" },
              ...groupable.map((column) => ({
                value: column.id,
                label: labels[column.id] ?? column.id,
              })),
            ]}
            values={[current.grouping[0] ?? "none"]}
            onValuesChange={(values) =>
              table.setGrouping(values[0] === "none" ? [] : values)
            }
          />
        )}
        <SearchablePicker
          label="Row Density"
          triggerLabel={
            current.density === "compact" ? "Compact Rows" : "Comfortable Rows"
          }
          values={[current.density]}
          options={[
            { value: "comfortable", label: "Comfortable Rows" },
            { value: "compact", label: "Compact Rows" },
          ]}
          onValuesChange={(values) =>
            setView({
              ...current,
              density: values[0] === "compact" ? "compact" : "comfortable",
            })
          }
        />
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            setView(resetView);
            setSearch("");
            setSelection({});
            setPageIndex(0);
          }}
        >
          Reset View
        </Button>
      </div>
      <div className="overflow-hidden rounded-md border bg-card">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((group) => (
              <TableRow key={group.id}>
                {group.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    aria-sort={
                      header.column.getIsSorted() === "asc"
                        ? "ascending"
                        : header.column.getIsSorted() === "desc"
                          ? "descending"
                          : undefined
                    }
                  >
                    {header.isPlaceholder ? null : header.column.getCanSort() ? (
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="-ml-2 gap-2 px-2"
                            aria-label={`Sort ${labels[header.column.id] ?? header.column.id}`}
                          >
                            <table.FlexRender header={header} />
                            <UiIcon
                              icon={
                                header.column.getIsSorted() === "asc"
                                  ? ArrowUp
                                  : header.column.getIsSorted() === "desc"
                                    ? ArrowDown
                                    : ArrowUpDown
                              }
                              size={14}
                            />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="start">
                          <DropdownMenuItem
                            onSelect={() => header.column.toggleSorting(false)}
                          >
                            Ascending
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => header.column.toggleSorting(true)}
                          >
                            Descending
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => header.column.clearSorting()}
                          >
                            Clear Sort
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    ) : (
                      <table.FlexRender header={header} />
                    )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows.length ? (
              table.getRowModel().rows.map((row) =>
                row.getIsGrouped() ? (
                  <TableRow key={row.id} className="bg-muted/60">
                    <TableCell colSpan={visibleColumns.length}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={row.getToggleExpandedHandler()}
                        aria-expanded={row.getIsExpanded()}
                      >
                        <UiIcon
                          icon={
                            row.getIsExpanded() ? ChevronDown : ChevronRight
                          }
                          size={14}
                        />
                        {formatGroup
                          ? formatGroup(
                              current.grouping[0]!,
                              row.getValue(current.grouping[0]!),
                            )
                          : String(row.getValue(current.grouping[0]!))}{" "}
                        ({row.subRows.length})
                      </Button>
                    </TableCell>
                  </TableRow>
                ) : (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() ? "selected" : undefined}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        className={
                          current.density === "compact" ? "py-2" : "py-3"
                        }
                      >
                        <table.FlexRender cell={cell} />
                      </TableCell>
                    ))}
                  </TableRow>
                ),
              )
            ) : (
              <TableRow>
                <TableCell
                  colSpan={visibleColumns.length}
                  className="h-32 text-center text-muted-foreground"
                >
                  {empty}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">
          {count} {count === 1 ? "Record" : "Records"}
          {Object.values(selection).some(Boolean)
            ? ` · ${table.getFilteredSelectedRowModel().flatRows.length} Selected`
            : ""}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <SearchablePicker
            label="Rows Per Page"
            triggerLabel={`Rows: ${current.pageSize}`}
            values={[String(current.pageSize)]}
            options={[10, 25, 50].map((value) => ({
              value: String(value),
              label: String(value),
            }))}
            onValuesChange={(values) => {
              table.setPageSize(Number(values[0]));
              setPageIndex(0);
            }}
          />
          <span>
            Page {Math.min(pageIndex + 1, Math.max(1, table.getPageCount()))} Of{" "}
            {Math.max(1, table.getPageCount())}
          </span>
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="First Page"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.firstPage()}
          >
            <UiIcon icon={ChevronsLeft} />
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          >
            Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          >
            Next
          </Button>
          <Button
            size="icon-sm"
            variant="outline"
            aria-label="Last Page"
            disabled={!table.getCanNextPage()}
            onClick={() => table.lastPage()}
          >
            <UiIcon icon={ChevronsRight} />
          </Button>
        </div>
      </div>
    </div>
  );
}

/** Bounded prose presentation only; the accessor retains its full search/sort value. */
export function DataTableText({ value }: { value: string }) {
  if (value.length <= 72 && !value.includes("\n")) return <span>{value}</span>;
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          className="block w-64 max-w-[70vw] whitespace-normal break-words rounded-sm text-sm leading-5 outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="line-clamp-2">{value}</span>
        </span>
      </TooltipTrigger>
      <TooltipContent className="max-h-64 max-w-[min(24rem,85vw)] overflow-y-auto whitespace-pre-wrap break-words">
        {value}
      </TooltipContent>
    </Tooltip>
  );
}
