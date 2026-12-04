export type TableView = {
  version: 1;
  pageSize: number;
  density: "comfortable" | "compact";
  sorting: { id: string; desc: boolean }[];
  visibility: Record<string, boolean>;
  grouping: string[];
};
export const defaultTableView: TableView = {
  version: 1,
  pageSize: 10,
  density: "comfortable",
  sorting: [],
  visibility: {},
  grouping: [],
};
/** Persist only recognised layout choices. Selection and record content are never preferences. */
export function parseTableView(
  value: unknown,
  columns: readonly string[],
  groupable: readonly string[] = [],
  defaults: Pick<TableView, "pageSize" | "density"> = defaultTableView,
): TableView {
  const fallback: TableView = {
    ...defaultTableView,
    pageSize: [10, 25, 50].includes(defaults.pageSize) ? defaults.pageSize : 10,
    density: defaults.density === "compact" ? "compact" : "comfortable",
  };
  if (!value || typeof value !== "object" || Array.isArray(value))
    return fallback;
  const item = value as Partial<TableView>;
  if (item.version !== 1) return fallback;
  return {
    version: 1,
    pageSize: [10, 25, 50].includes(item.pageSize ?? 0)
      ? item.pageSize!
      : fallback.pageSize,
    density:
      item.density === "compact" || item.density === "comfortable"
        ? item.density
        : fallback.density,
    sorting: Array.isArray(item.sorting)
      ? item.sorting
          .filter(
            (row) =>
              row && columns.includes(row.id) && typeof row.desc === "boolean",
          )
          .slice(0, 3)
      : [],
    visibility:
      item.visibility && typeof item.visibility === "object"
        ? Object.fromEntries(
            Object.entries(item.visibility).filter(
              ([id, visible]) =>
                columns.includes(id) && typeof visible === "boolean",
            ),
          )
        : {},
    grouping: Array.isArray(item.grouping)
      ? item.grouping.filter((id) => groupable.includes(id)).slice(0, 1)
      : [],
  };
}

/** Column visibility is presentation only. Mandatory primary links remain reachable after older saved layouts. */
export function resolveTableVisibility(
  columns: readonly { id: string; required?: boolean }[],
  visibility: Record<string, boolean>,
  referenceColumnIds: readonly string[] = [],
) {
  return Object.fromEntries(
    columns.map((column) => [
      column.id,
      column.required
        ? true
        : (visibility[column.id] ?? !referenceColumnIds.includes(column.id)),
    ]),
  );
}

/** Technical record pointers, distinct from source-issued operational reference fields. */
export const defaultReferenceColumnIds = [
  "publicId",
  "sourceId",
  "patientId",
  "requestId",
  "recordId",
  "caseId",
  "supplyId",
  "receiptId",
  "orderId",
  "collectionId",
] as const;

/** Selection controls speak the readable record meaning rather than repeating a hidden technical pointer. */
export function recordSelectionLabel(
  label: string,
  references: readonly unknown[],
  primary: unknown,
) {
  return references.includes(label)
    ? typeof primary === "string" && primary.trim()
      ? primary
      : "Record"
    : label;
}
