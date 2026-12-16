"use client";
import { ActionIcon } from "./action-icon";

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
  SlidersHorizontal,
  Settings2,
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
import { Popover, PopoverContent, PopoverTrigger } from "./popover";
import { Input } from "./input";
import { Separator } from "./separator";
import { Checkbox } from "./checkbox";
import { UiIcon } from "./icon";
import { SearchablePicker } from "./searchable-picker";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "./dropdown-menu";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetTrigger,
} from "./sheet";

/** Optional staged feature filters; the table owns presentation, the feature owns values. */
export type TableFilterActions = {
  activeCount?: number;
  onOpen: () => void;
  onClear: () => void;
  onApply: () => void;
};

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
  filterActions,
  activeFilterCount,
  onResetFilters,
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
  filterActions?: TableFilterActions;
  /** Applied domain filters, including summary-card selections; independent of staged edits. */
  activeFilterCount?: number;
  onResetFilters?: () => void;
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
  const [filtersOpen, setFiltersOpen] = useState(false);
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
  const activeQueryCount =
    (activeFilterCount ?? filterActions?.activeCount ?? 0) +
    current.grouping.length;
  return (
    <div className="grid min-w-0 gap-4">
      <div
        role="toolbar"
        aria-label="Table Search And Filters"
        className="flex flex-wrap items-center gap-2"
      >
        <Input
          aria-label="Search Records"
          placeholder="Search Records..."
          value={search}
          onChange={(event) => table.setGlobalFilter(event.target.value)}
          className="min-w-32 flex-1 bg-card"
        />
        {(filters || groupable.length > 0) && (
          <Sheet
            open={filtersOpen}
            onOpenChange={(open) => {
              if (open) filterActions?.onOpen();
              setFiltersOpen(open);
            }}
          >
            <SheetTrigger asChild>
              <Button
                type="button"
                variant="outline"
                data-active={activeQueryCount > 0}
                className={`shrink-0 ${activeQueryCount > 0 ? "border-primary/40 bg-accent text-accent-foreground hover:bg-accent/80" : ""}`}
              >
                <UiIcon icon={SlidersHorizontal} size={16} />
                Filters &amp; Groups
                {activeQueryCount > 0 ? ` (${activeQueryCount})` : ""}
              </Button>
            </SheetTrigger>
            <SheetContent className="gap-0 overflow-hidden">
              <SheetHeader>
                <SheetTitle>Filters &amp; Groups</SheetTitle>
              </SheetHeader>
              <div className="grid min-h-0 flex-1 content-start gap-6 overflow-y-auto p-5 [&_label]:text-xs [&_label]:font-medium [&_label]:text-muted-foreground">
                {filters && (
                  <fieldset className="grid min-w-0 gap-4">
                    <legend className="mb-4 text-base font-semibold">
                      Filters
                    </legend>
                    {filters}
                  </fieldset>
                )}
                {filters && groupable.length > 0 && <Separator />}
                {groupable.length > 0 && (
                  <fieldset className="grid min-w-0 gap-4">
                    <legend className="mb-4 text-base font-semibold">
                      Grouping
                    </legend>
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
                  </fieldset>
                )}
              </div>
              <SheetFooter className="grid shrink-0 grid-cols-2 gap-3 border-t">
                <Button
                  type="button"
                  variant="soft-destructive"
                  onClick={() => {
                    table.setGrouping([]);
                    if (filterActions) filterActions.onClear();
                    else onResetFilters?.();
                  }}
                >
                  Reset
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    filterActions?.onApply();
                    setFiltersOpen(false);
                  }}
                >
                  {filterActions ? "Apply" : "Done"}
                </Button>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        )}
        <Button
          type="button"
          variant="soft-destructive"
          className="shrink-0"
          onClick={() => {
            setView(resetView);
            setSearch("");
            setSelection({});
            setPageIndex(0);
            onResetFilters?.();
          }}
        >
          Reset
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
                            <ActionIcon intent="ascending" />
                            Ascending
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => header.column.toggleSorting(true)}
                          >
                            <ActionIcon intent="descending" />
                            Descending
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            onSelect={() => header.column.clearSorting()}
                          >
                            <ActionIcon intent="clear" />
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
      <div
        role="group"
        aria-label="Table Controls"
        className="flex flex-wrap items-center gap-3 text-sm"
      >
        <span className="text-muted-foreground">
          {count} {count === 1 ? "Record" : "Records"}
          {Object.values(selection).some(Boolean)
            ? ` · ${table.getFilteredSelectedRowModel().flatRows.length} Selected`
            : ""}
        </span>
        <Popover>
          <PopoverTrigger asChild>
            <Button type="button" variant="outline" size="sm">
              <UiIcon icon={Settings2} size={16} />
              Table Options
            </Button>
          </PopoverTrigger>
          <PopoverContent
            align="start"
            side="top"
            aria-label="Table Options"
            className="grid w-64 max-w-[calc(100vw-2rem)] gap-3 [&>button]:w-full"
          >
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
            <SearchablePicker
              label="Row Density"
              triggerLabel={
                current.density === "compact"
                  ? "Compact Rows"
                  : "Comfortable Rows"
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
          </PopoverContent>
        </Popover>
        <div className="ml-auto flex flex-wrap items-center gap-2">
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
