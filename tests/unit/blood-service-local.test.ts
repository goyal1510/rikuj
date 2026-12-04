import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  bloodRequestRepository as repository,
  bloodRequestStore as store,
  bloodRequestFor,
} from "../../apps/care/web/src/features/blood-service/local-repository";
import {
  bloodFollowUp,
  type BloodActivityInput,
} from "../../packages/contracts/care/src/blood-service-view";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { financeStore } from "../../apps/care/web/src/features/finance/local-repository";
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
};
const initial = structuredClone(store.read());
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
  kind: BloodActivityInput["kind"],
  relatedActivityId?: string,
): BloodActivityInput => ({
  kind,
  relatedActivityId,
  scopeText: "Exact recorded action",
  responsibleContext: "Supplied accountable team",
  remainingWork: "Pending clinical record",
  sourceName: "Supplying team",
  sourceTimingText: "Source event time uncertain",
  evidence: "Attributable account",
  documentIds: [],
});
it("links ward receipt to the issue, retains unit provenance and does not administer or post payment", () => {
  const row = initial.rows[0]!,
    before = [
      structuredClone(patientStore.read()),
      structuredClone(hospitalStore.read()),
      structuredClone(financeStore.read()),
    ];
  expect(bloodFollowUp(row)).toContain("Ward Receipt Not Linked");
  const next = repository.activity(
    row.publicId,
    account("ward_receipt", row.events[1]!.publicId),
    2,
    context,
    "receipt",
  );
  expect(bloodFollowUp(next)).not.toContain("Ward Receipt Not Linked");
  expect(next.events.slice(0, 2)).toEqual(row.events);
  expect(next.events.some((e) => e.kind === "administration")).toBe(false);
  expect([
    patientStore.read(),
    hospitalStore.read(),
    financeStore.read(),
  ]).toEqual(before);
});
it("requires the correct earlier event and rejects an account from another request", () => {
  const row = initial.rows[0]!;
  expect(() =>
    repository.activity(
      row.publicId,
      account("ward_receipt", row.events[0]!.publicId),
      2,
      context,
      "wrong-kind",
    ),
  ).toThrow("Correct Earlier");
  expect(() =>
    repository.activity(
      row.publicId,
      account("ward_receipt", "other-A1"),
      2,
      context,
      "other",
    ),
  ).toThrow("Does Not Belong");
  expect(() =>
    repository.activity(
      row.publicId,
      account("ward_receipt"),
      2,
      context,
      "missing",
    ),
  ).toThrow();
  expect(store.read()).toEqual(initial);
});
it("replays the same save once and rejects changed retry or stale history", () => {
  const row = initial.rows[0]!,
    payload = account("ward_receipt", row.events[1]!.publicId);
  const next = repository.activity(row.publicId, payload, 2, context, "retry");
  expect(
    repository.activity(row.publicId, payload, 2, context, "retry"),
  ).toEqual(next);
  expect(() =>
    repository.activity(
      row.publicId,
      { ...payload, scopeText: "Different" },
      2,
      context,
      "retry",
    ),
  ).toThrow("Different Changes");
  expect(() =>
    repository.activity(row.publicId, payload, 2, context, "stale"),
  ).toThrow("History Changed");
  expect(store.read().rows[0]!.events).toHaveLength(3);
});
it("keeps unused return request, actual return receipt and disposition separate", () => {
  let row = initial.rows[0]!;
  row = repository.activity(
    row.publicId,
    account("return_request", row.events[1]!.publicId),
    2,
    context,
    "return",
  );
  expect(bloodFollowUp(row)).toContain("Return Receipt Not Linked");
  row = repository.activity(
    row.publicId,
    account("return_receipt", row.events[2]!.publicId),
    3,
    context,
    "returned",
  );
  expect(bloodFollowUp(row)).not.toContain("Return Receipt Not Linked");
  expect(row.events.some((e) => e.kind === "disposition")).toBe(false);
});
it("requires supplier-scoped unit identification, while notification acknowledgement is not investigation closure", () => {
  const row = initial.rows[0]!;
  expect(() =>
    repository.activity(
      row.publicId,
      account("unit_reference"),
      2,
      context,
      "label",
    ),
  ).toThrow();
  const notice = repository.activity(
    row.publicId,
    account("reaction_notice", row.events[0]!.publicId),
    2,
    context,
    "notice",
  );
  expect(bloodFollowUp(notice)).toContain("Notification Receipt Not Linked");
  const acknowledged = repository.activity(
    row.publicId,
    account("reaction_ack", notice.events[2]!.publicId),
    3,
    context,
    "ack",
  );
  expect(bloodFollowUp(acknowledged)).not.toContain(
    "Notification Receipt Not Linked",
  );
  expect(acknowledged.events.at(-1)!.kind).toBe("reaction_ack");
});
it("isolates clinic and actor scope and resolves the approved contextual record shell", () => {
  const row = initial.rows[0]!,
    display = {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("hospital"),
    };
  const nav = pageRegistry.recordNavigation(
    "specialty.bloodHistory",
    { record: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Blood Centre > Component Receipt Follow-Up > Activity History",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(
    bloodRequestFor(store.read(), { ...context, actorId: "doctor" }),
  ).toEqual([]);
  expect(() =>
    repository.activity(
      row.publicId,
      account("clarification"),
      2,
      { ...context, actorId: "doctor" },
      "denied",
    ),
  ).toThrow();
});
