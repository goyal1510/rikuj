import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { planStore } from "../../apps/care/web/src/features/clinical/plan-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const display = {
  capabilities: displayCapabilities("doctor"),
  modules: enabledModules("north"),
};
beforeEach(() => {
  const map = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
  });
  planStore.write({
    version: 1,
    next: 2,
    receipts: {},
    plans: [
      {
        publicId: "SVR-PLN-00000001",
        patientId: "SVR-PAT-00000001",
        organizationId: "savera",
        facilityId: "north",
        authorId: "doctor",
        versions: [
          {
            version: 1,
            title: "Original Plan",
            items: [
              { name: "Review", intentId: "intent-1", versionId: "item-1" },
            ],
            recordedAt: "2026-12-02T04:00:00Z",
            recordedBy: "doctor",
          },
          {
            version: 2,
            title: "Revised Plan",
            revisionReason: "Clarify intended work",
            items: [
              { name: "Review", intentId: "intent-1", versionId: "item-2" },
            ],
            recordedAt: "2026-12-03T04:00:00Z",
            recordedBy: "doctor",
          },
        ],
      },
    ],
  });
});
afterEach(() => vi.unstubAllGlobals());
it("uses a canonical plan URL while preserving a registered legacy redirect destination", () => {
  expect(
    pageRegistry.build("clinical.plan", { plan: "SVR-PLN-00000001" }),
  ).toBe("/clinical/plans/SVR-PLN-00000001");
  expect(
    pageRegistry.match("/clinical/plans/SVR-PLN-00000001/detail")?.key,
  ).toBe("clinical.planLegacy");
});
it("keeps plan overview, versions and actual work as distinct contextual sections", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.planWork",
    { plan: "SVR-PLN-00000001" },
    display,
  )!;
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Versions",
    "Related Work",
  ]);
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "clinical.planWork",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Treatment Plans > Revised Plan > Related Work",
  );
});
it("keeps the Versions section active on a specific historical version and exposes no generated ID as title", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.planVersion",
    { plan: "SVR-PLN-00000001", version: "1" },
    display,
  )!;
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "clinical.planVersions",
  ]);
  const view = resolveWorkspaceRecord(nav, context)!;
  expect(view.name).toBe("Revised Plan");
  expect(view.headerTitle).not.toContain("SVR-");
  expect(planStore.read().plans[0]!.versions[0]!.title).toBe("Original Plan");
});
it("resolves unavailable or cross-site records without retaining a previous plan title", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.plan",
    { plan: "SVR-PLN-00000001" },
    display,
  )!;
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "unknown" }, context),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "reception" }),
  ).toBeNull();
});
