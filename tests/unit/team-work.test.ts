import { expect, it } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  displayPresets,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import type { WorkReportRow } from "../../apps/care/web/src/features/reports/work-projection";
import {
  filterTeamWork,
  initialTeamWorkFilters,
  teamWorkCounts,
} from "../../apps/care/web/src/features/start/team-work-projection";

function item(
  state: string,
  kind: WorkReportRow["kind"] = "followup",
  ownerId = "doctor",
): WorkReportRow {
  return {
    id: `${kind}/${state}/${ownerId}`,
    sourceId: `source-${state}-${ownerId}`,
    kind,
    patientId: "patient-a",
    patientName: "Mira Shah",
    title: "Review The Supplied Record",
    ownerId,
    state,
    stateLabel: state,
    revision: 1,
  };
}

it("keeps proposed, accepted, ongoing, deferred and open requests distinct from closed work", () => {
  const rows = [
    ...[
      "proposed",
      "accepted",
      "in_progress",
      "deferred",
      "resolved",
      "cancelled",
    ].map((state) => item(state)),
    item("open", "conversation"),
    item("closed", "conversation"),
  ];
  const before = structuredClone(rows);
  expect(
    filterTeamWork(rows, initialTeamWorkFilters).map((row) => row.state),
  ).toEqual(["proposed", "accepted", "in_progress", "deferred", "open"]);
  expect(
    filterTeamWork(rows, { ...initialTeamWorkFilters, state: "all" }),
  ).toEqual(rows);
  expect(rows).toEqual(before);
});

it("applies owner, work type and source state together without reassigning or merging records", () => {
  const rows = [
    item("proposed"),
    item("proposed", "followup", "administrator"),
    item("open", "conversation"),
  ];
  const before = structuredClone(rows);
  const selected = filterTeamWork(rows, {
    owner: "doctor",
    kind: "followup",
    state: "proposed",
  });
  expect(selected).toEqual([rows[0]]);
  expect(selected[0]).toBe(rows[0]);
  expect(
    filterTeamWork(rows, {
      owner: "doctor",
      kind: "conversation",
      state: "active",
    }),
  ).toEqual([rows[2]]);
  expect(
    filterTeamWork(rows, {
      ...initialTeamWorkFilters,
      owner: "unavailable-owner",
    }),
  ).toEqual([]);
  expect(rows).toEqual(before);
});

it("calculates cards from the selected rows without treating acceptance as progress or an open request as clinical work", () => {
  const rows = [
    item("proposed"),
    item("accepted"),
    item("in_progress"),
    item("deferred"),
    item("open", "conversation"),
  ];
  expect(teamWorkCounts(rows)).toEqual({
    records: 5,
    pendingHandovers: 0,
    proposed: 1,
    inProgress: 1,
    deferred: 1,
  });
  expect(
    teamWorkCounts(
      filterTeamWork(rows, { ...initialTeamWorkFilters, kind: "conversation" }),
    ),
  ).toEqual({
    records: 1,
    pendingHandovers: 0,
    proposed: 0,
    inProgress: 0,
    deferred: 0,
  });
  expect(teamWorkCounts([])).toEqual({
    records: 0,
    pendingHandovers: 0,
    proposed: 0,
    inProgress: 0,
    deferred: 0,
  });
});

it("registers Team Work as a lead-only fixture destination while preserving My Work access", () => {
  const context = (actor: string) => ({
    development: false,
    modules: enabledModules("north"),
    capabilities: displayCapabilities(actor),
    presets: displayPresets(actor),
  });
  expect(pageRegistry.build("start.team")).toBe("/team-work");
  expect(pageRegistry.match("/team-work")?.key).toBe("start.team");
  expect(pageRegistry.isVisible("start.team", context("administrator"))).toBe(
    true,
  );
  for (const actor of ["doctor", "nurse", "reception"]) {
    expect(pageRegistry.isVisible("start.team", context(actor))).toBe(false);
    expect(pageRegistry.isVisible("start.work", context(actor))).toBe(true);
  }
});

it("keeps an unresolved handover visible after its work closes without reopening the source", () => {
  const closed = {
    ...item("cancelled"),
    handover: { receiverId: "administrator", unchanged: false },
  };
  const before = structuredClone(closed);
  expect(filterTeamWork([closed], initialTeamWorkFilters)).toEqual([closed]);
  expect(
    filterTeamWork([closed], {
      ...initialTeamWorkFilters,
      state: "handover_pending",
    }),
  ).toEqual([closed]);
  expect(teamWorkCounts([closed]).pendingHandovers).toBe(1);
  expect(closed).toEqual(before);
});
