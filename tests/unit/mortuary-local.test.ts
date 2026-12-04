import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  mortuaryRepository as repository,
  mortuaryStore as store,
  mortuaryFor,
} from "../../apps/care/web/src/features/mortuary/local-repository";
import {
  mortuaryFollowUp,
  type MortuaryActivityInput,
} from "../../packages/contracts/care/src/mortuary-view";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "administrator",
  },
  initial = structuredClone(store.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  store.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
const account = (
  kind: MortuaryActivityInput["kind"],
  relatedActivityId?: string,
): MortuaryActivityInput => ({
  kind,
  relatedActivityId,
  scopeText: "Exact source event",
  responsibleContext: "Named source function",
  remainingWork: "Separate next evidence",
  sourceName: "Institutional source",
  sourceTimingText: "Source event time not established",
  evidence: "Supplied administrative account",
  documentIds: [],
});
it("a preservation decision does not create receipt, release, civil certificate or change clinical records", () => {
  const row = initial.rows[0]!,
    before = [
      structuredClone(patientStore.read()),
      structuredClone(hospitalStore.read()),
    ];
  const next = repository.activity(
    row.publicId,
    {
      ...account("decision", row.events[0]!.publicId),
      directionContext:
        "Source preservation decision only; no release permission",
    },
    1,
    context,
    "decision",
  );
  expect(mortuaryFollowUp(next)).not.toContain(
    "Preservation Decision Not Linked",
  );
  expect(next.events.map((e) => e.kind)).toEqual([
    "preservation_request",
    "decision",
  ]);
  expect([patientStore.read(), hospitalStore.read()]).toEqual(before);
});
it("retains request, forwarding, decision and actual custody as independent accounts", () => {
  let row = initial.rows[0]!;
  row = repository.activity(
    row.publicId,
    account("forwarding", row.events[0]!.publicId),
    1,
    context,
    "forward",
  );
  expect(row.events.some((e) => e.kind === "decision")).toBe(false);
  expect(mortuaryFollowUp(row)).toContain("Preservation Decision Not Linked");
  expect(() =>
    repository.activity(
      row.publicId,
      account("custody_receipt"),
      2,
      context,
      "empty-custody",
    ),
  ).toThrow();
  row = repository.activity(
    row.publicId,
    {
      ...account("custody_receipt"),
      custodyContext: "Body tag and location as received",
      recipientContext: "Named sender and actual recipient acknowledgement",
    },
    2,
    context,
    "custody",
  );
  expect(row.events.at(-1)!.kind).toBe("custody_receipt");
  expect(row.events.some((e) => e.kind === "handover")).toBe(false);
});
it("requires an exact release direction for a separately recorded physical handover", () => {
  let row = initial.rows[0]!;
  const handover = {
    ...account("handover", row.events[0]!.publicId),
    custodyContext: "Body tag T-19",
    recipientContext: "Collector and actual acknowledgement",
  };
  expect(() =>
    repository.activity(row.publicId, handover, 1, context, "wrong"),
  ).toThrow("Correct Earlier");
  row = repository.activity(
    row.publicId,
    {
      ...account("release_direction"),
      directionContext:
        "Supplied source order with explicit scope; no platform release approval",
    },
    1,
    context,
    "direction",
  );
  expect(mortuaryFollowUp(row)).toContain("Physical Handover Not Linked");
  row = repository.activity(
    row.publicId,
    { ...handover, relatedActivityId: row.events[1]!.publicId },
    2,
    context,
    "handover",
  );
  expect(mortuaryFollowUp(row)).not.toContain("Physical Handover Not Linked");
  expect(row.events[0]).toEqual(initial.rows[0]!.events[0]);
});
it("keeps civil report, acceptance and certificate issue separate, and retains hold history", () => {
  let row = initial.rows[0]!;
  row = repository.activity(
    row.publicId,
    account("civil_report"),
    1,
    context,
    "report",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("certificate", row.events[1]!.publicId),
      2,
      context,
      "premature",
    ),
  ).toThrow("Correct Earlier");
  row = repository.activity(
    row.publicId,
    account("civil_acceptance", row.events[1]!.publicId),
    2,
    context,
    "accepted",
  );
  expect(row.events.some((e) => e.kind === "certificate")).toBe(false);
  row = repository.activity(
    row.publicId,
    { ...account("hold"), directionContext: "Source hold direction only" },
    3,
    context,
    "hold",
  );
  expect(mortuaryFollowUp(row)).toContain("Hold Update Not Linked");
  row = repository.activity(
    row.publicId,
    {
      ...account("hold_resolution", row.events[3]!.publicId),
      directionContext: "Source direction updated; text retains actual limits",
    },
    4,
    context,
    "update",
  );
  expect(row.events.filter((e) => e.kind === "hold")).toHaveLength(1);
  expect(row.events.filter((e) => e.kind === "hold_resolution")).toHaveLength(
    1,
  );
});
it("provides exact retry/stale checks and rejects cross-record links without losing history", () => {
  const row = initial.rows[0]!,
    payload = account("clarification");
  const next = repository.activity(row.publicId, payload, 1, context, "retry");
  expect(
    repository.activity(row.publicId, payload, 1, context, "retry"),
  ).toEqual(next);
  expect(() =>
    repository.activity(row.publicId, payload, 1, context, "stale"),
  ).toThrow("History Changed");
  expect(() =>
    repository.activity(
      row.publicId,
      { ...payload, relatedActivityId: "other-A1" },
      2,
      context,
      "other",
    ),
  ).toThrow("Does Not Belong");
  expect(store.read().rows[0]!.events).toHaveLength(2);
});
it("does not infer mortuary access from a doctor's clinical duty or from a different clinic", () => {
  const row = initial.rows[0]!;
  expect(mortuaryFor(store.read(), { ...context, actorId: "doctor" })).toEqual(
    [],
  );
  const display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("hospital"),
  };
  const nav = pageRegistry.recordNavigation(
    "specialty.deathDetail",
    { record: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(() =>
    repository.activity(
      row.publicId,
      account("clarification"),
      1,
      { ...context, actorId: "nurse" },
      "no-grant",
    ),
  ).toThrow();
});
