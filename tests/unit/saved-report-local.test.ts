import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  savedReportStore,
  savedReportRepository,
  savedReportsFor,
} from "../../apps/care/web/src/features/reports/saved-view-repository";
import {
  savedReportHref,
  savedReportSelectionText,
} from "../../apps/care/web/src/features/reports/saved-view-link";
import {
  reportSelectionSchema,
  readReportChoice,
  type ReportSelection,
} from "../../packages/contracts/care/src/saved-report-view";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  initial = structuredClone(savedReportStore.read());
const selection: ReportSelection = {
  kind: "flow",
  range: { from: "2026-12-01", through: "2026-12-02" },
  cohort: "consultations",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  savedReportStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("saves only a named personal clinic selection without copying results or changing clinical and financial sources", () => {
  const money = structuredClone(financeStore.read()),
    clinical = structuredClone(clinicalStore.read());
  const row = savedReportRepository.save(
    "Clinic Consultation Review",
    selection,
    context,
    "save",
  );
  expect(row.actorId).toBe(context.actorId);
  expect(row.versions[0]?.selection).toEqual(selection);
  expect(Object.keys(row.versions[0]!.selection)).toEqual([
    "kind",
    "range",
    "cohort",
  ]);
  expect(financeStore.read()).toEqual(money);
  expect(clinicalStore.read()).toEqual(clinical);
  expect(() =>
    reportSelectionSchema.parse({
      ...selection,
      results: ["private-report-row"],
    }),
  ).toThrow();
});
it("retains rename, archive and restore history rather than deleting the saved view", () => {
  const row = savedReportRepository.save(
      "Original",
      selection,
      context,
      "save",
    ),
    named = savedReportRepository.revise(
      row.publicId,
      1,
      { name: "Renamed" },
      context,
      "rename",
    ),
    archived = savedReportRepository.revise(
      row.publicId,
      2,
      { archived: true },
      context,
      "archive",
    ),
    restored = savedReportRepository.revise(
      row.publicId,
      3,
      { archived: false },
      context,
      "restore",
    );
  expect(named.versions[0]).toEqual(row.versions[0]);
  expect(archived.versions.at(-1)?.archived).toBe(true);
  expect(
    restored.versions.map((version) => [
      version.version,
      version.name,
      version.archived,
    ]),
  ).toEqual([
    [1, "Original", false],
    [2, "Renamed", false],
    [3, "Renamed", true],
    [4, "Renamed", false],
  ]);
  expect(
    restored.versions.every(
      (version) =>
        JSON.stringify(version.selection) === JSON.stringify(selection),
    ),
  ).toBe(true);
});
it("does not return or revise another user's or clinic's saved selection", () => {
  const row = savedReportRepository.save(
    "Private View",
    selection,
    context,
    "save",
  );
  expect(
    savedReportsFor(savedReportStore.read(), { ...context, actorId: "doctor" }),
  ).toEqual([]);
  expect(
    savedReportsFor(savedReportStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    savedReportRepository.revise(
      row.publicId,
      1,
      { name: "Wrong Clinic" },
      { ...context, facilityId: "hospital" },
      "other",
    ),
  ).toThrow(/User And Clinic/);
  expect(() =>
    savedReportRepository.save(
      "Not Allowed",
      selection,
      { ...context, actorId: "doctor" },
      "doctor",
    ),
  ).toThrow(/Not Available/);
});
it("replays saves once and rejects changed retry payloads and stale revisions", () => {
  const row = savedReportRepository.save("View A", selection, context, "save");
  expect(
    savedReportRepository.save("View A", selection, context, "save"),
  ).toEqual(row);
  const named = savedReportRepository.revise(
    row.publicId,
    1,
    { name: "View B" },
    context,
    "rename",
  );
  expect(
    savedReportRepository.revise(
      row.publicId,
      1,
      { name: "View B" },
      context,
      "rename",
    ),
  ).toEqual(named);
  expect(() =>
    savedReportRepository.save("Other", selection, context, "save"),
  ).toThrow(/Different/);
  expect(() =>
    savedReportRepository.revise(
      row.publicId,
      1,
      { archived: true },
      context,
      "stale",
    ),
  ).toThrow(/Changed/);
  expect(savedReportStore.read().views).toHaveLength(1);
});
it("builds ordinary typed report URLs and readable selection labels rather than a separate result cache", () => {
  expect(savedReportHref(selection)).toBe(
    "/reports/patient-flow?from=2026-12-01&through=2026-12-02&cohort=consultations",
  );
  expect(savedReportSelectionText(selection)).toContain(
    "Consultations Started",
  );
  expect(savedReportHref({ kind: "finance", sourceKind: "claim" })).toBe(
    "/reports/finance?kind=claim",
  );
  expect(savedReportHref({ kind: "resource", cohort: "negative" })).toBe(
    "/reports/resources?cohort=negative",
  );
  expect(
    savedReportSelectionText({ kind: "work", cohort: "open_followup" }),
  ).toBe("Open Follow-Up Records");
});
it("rejects invalid dates and cross-family selections, and bounds arbitrary URL choices to the allowed family", () => {
  expect(() =>
    savedReportRepository.save("", selection, context, "name"),
  ).toThrow(/Name/);
  expect(() =>
    reportSelectionSchema.parse({
      kind: "flow",
      range: { from: "2026-12-03", through: "2026-12-01" },
      cohort: "all",
    }),
  ).toThrow(/End Date/);
  expect(() =>
    reportSelectionSchema.parse({ kind: "resource", cohort: "appointments" }),
  ).toThrow();
  expect(
    readReportChoice(
      { get: () => "arbitrary" },
      "cohort",
      ["all", "held"] as const,
      "all",
    ),
  ).toBe("all");
  expect(
    readReportChoice(
      { get: () => "held" },
      "cohort",
      ["all", "held"] as const,
      "all",
    ),
  ).toBe("held");
});

it("keeps an invalid pending date selection reviewable instead of crashing the save-view preview", () => {
  expect(
    savedReportSelectionText({
      kind: "flow",
      range: { from: "invalid", through: "2026-12-02" },
      cohort: "all",
    }),
  ).toBe("Selection Needs Review");
});

it("resolves exact personal view names without exposing them to another user or clinic", () => {
  const root = savedReportRepository.save(
    "Original Flow Selection",
    selection,
    context,
    "save",
  );
  savedReportRepository.revise(
    root.publicId,
    1,
    { name: "Renamed Flow Selection" },
    context,
    "rename",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "management.savedVersion",
      { view: root.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "Original Flow Selection · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Renamed Flow Selection · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.saved_report_view_version).toEqual([
    savedReportStore,
  ]);
  expect(savedReportStore.read().views[0]?.versions[0]).toEqual(
    root.versions[0],
  );
});
