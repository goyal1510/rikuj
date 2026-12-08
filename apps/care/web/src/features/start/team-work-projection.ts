import type { WorkReportRow } from "../reports/work-projection";

export type TeamWorkFilters = {
  owner: string;
  kind: "all" | WorkReportRow["kind"];
  state: string;
};
export const initialTeamWorkFilters: TeamWorkFilters = {
  owner: "all",
  kind: "all",
  state: "active",
};

/** Presentation filters only; inputs retain their owning record's read rules. */
export function filterTeamWork(
  rows: WorkReportRow[],
  filters: TeamWorkFilters,
) {
  return rows.filter((row) => {
    if (filters.owner !== "all" && row.ownerId !== filters.owner) return false;
    if (filters.kind !== "all" && row.kind !== filters.kind) return false;
    if (filters.state === "all") return true;
    if (filters.state === "handover_pending") return Boolean(row.handover);
    if (filters.state !== "active") return row.state === filters.state;
    if (row.handover) return true;
    return row.kind === "conversation"
      ? row.state === "open"
      : !["resolved", "cancelled"].includes(row.state);
  });
}

export function teamWorkCounts(rows: WorkReportRow[]) {
  return {
    records: rows.length,
    pendingHandovers: rows.filter((row) => row.handover).length,
    proposed: rows.filter(
      (row) => row.kind === "followup" && row.state === "proposed",
    ).length,
    inProgress: rows.filter(
      (row) => row.kind === "followup" && row.state === "in_progress",
    ).length,
    deferred: rows.filter(
      (row) => row.kind === "followup" && row.state === "deferred",
    ).length,
  };
}
