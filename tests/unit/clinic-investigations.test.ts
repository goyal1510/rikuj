import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  diagnosticsRepository as repo,
  diagnosticsStore,
  type InvestigationRequest,
} from "../../apps/care/web/src/features/diagnostics/local-repository";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import {
  directoryStore,
  directoryRepository,
} from "../../apps/care/web/src/features/directories/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { directoryInput } from "../../packages/contracts/care/src/directory-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "doctor",
  },
  admin = { ...context, actorId: "administrator" };
const stores = [diagnosticsStore, clinicalStore, directoryStore] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  stores.forEach((store, index) =>
    store.write(structuredClone(initial[index]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
function input() {
  const test = directoryRepository
    .list("tests", context)
    .find((row) => row.status === "active")!;
  return {
    patientId: "SVR-PAT-00000002",
    contextText: "Recorded consultation context",
    items: [
      {
        label: test.name,
        catalogueEntryId: test.publicId,
        catalogueRevision: test.revision,
        requestNote: "Requested item",
      },
      { label: "Separately Described Investigation" },
    ],
  };
}
it("captures clinic items without manufacturing a stay and preserves one request on save replay", () => {
  const data = input(),
    hospital = structuredClone(hospitalStore.read()),
    first = repo.capture(data, context, "clinic-request");
  expect(first.caseId).toBeUndefined();
  expect(first.sourceKind).toBe("patient");
  expect(first.items).toHaveLength(2);
  expect(first.items.every((item) => item.reports.length === 0)).toBe(true);
  expect(repo.capture(data, context, "clinic-request")).toEqual(first);
  expect(diagnosticsStore.read().requests).toHaveLength(1);
  expect(() =>
    repo.capture(
      { ...data, contextText: "changed" },
      context,
      "clinic-request",
    ),
  ).toThrow(/Different Changes/);
  expect(() => repo.capture(data, admin, "not-doctor")).toThrow();
  expect(hospitalStore.read()).toEqual(hospital);
});
it("requires the actual patient's own consultation and a current scoped catalogue revision", () => {
  const data = input();
  clinicalStore.write({
    ...clinicalStore.read(),
    consultations: [
      {
        publicId: "consultation",
        organizationId: "savera",
        facilityId: "north",
        patientId: data.patientId,
        attendanceId: "arrival",
        clinicianId: "doctor",
        startedAt: "2026-12-04T04:00:00Z",
        notes: [],
      },
    ],
  });
  expect(
    repo.capture({ ...data, consultationId: "consultation" }, context, "linked")
      .consultationId,
  ).toBe("consultation");
  expect(() =>
    repo.capture(
      {
        ...data,
        patientId: "SVR-PAT-00000001",
        consultationId: "consultation",
      },
      context,
      "wrong-patient",
    ),
  ).toThrow(/Patient's Consultation/);
  expect(() =>
    repo.capture(data, { ...context, facilityId: "hospital" }, "other-site"),
  ).toThrow(/Patient In This Workspace/);
  const test = directoryRepository.get(
    "tests",
    data.items[0]!.catalogueEntryId!,
    context,
  )!;
  directoryRepository.update(
    "tests",
    test.publicId,
    { ...directoryInput(test), name: "Revised Test Description" },
    test.revision,
    admin,
  );
  expect(() => repo.capture(data, context, "stale-catalogue")).toThrow(
    /Test Entry Changed/,
  );
  expect(
    repo.capture({ ...data, consultationId: "consultation" }, context, "linked")
      .items[0]!.label,
  ).toBe(test.name);
});
it("targets the exact clinic request for receipt/cancellation/review without changing another request or a stay", () => {
  const first = repo.capture(input(), context, "first"),
    second = repo.capture(input(), context, "second"),
    hospital = structuredClone(hospitalStore.read());
  repo.receive(first.publicId, first.items[0]!.id, "North Report A", admin);
  repo.receive(first.publicId, first.items[0]!.id, "North Report A", admin);
  repo.cancel(
    first.publicId,
    first.items[1]!.id,
    "Request withdrawn for this item",
    context,
  );
  expect(() =>
    repo.receive(first.publicId, first.items[1]!.id, "Unexpected", admin),
  ).toThrow(/Cancelled/);
  repo.review(
    first.publicId,
    first.items[0]!.id,
    1,
    "Recorded source review",
    context,
  );
  repo.receive(
    first.publicId,
    first.items[0]!.id,
    "North Report A Amended",
    admin,
  );
  const saved = diagnosticsStore
    .read()
    .requests.find((row) => row.publicId === first.publicId)!;
  expect(
    saved.items[0]!.reports.map((report) => Boolean(report.review)),
  ).toEqual([true, false]);
  expect(
    diagnosticsStore
      .read()
      .requests.find((row) => row.publicId === second.publicId),
  ).toEqual(second);
  expect(hospitalStore.read()).toEqual(hospital);
  expect(() =>
    repo.receive(first.publicId, first.items[0]!.id, "Cross Site", {
      ...admin,
      facilityId: "hospital",
    }),
  ).toThrow(/Not Found/);
});
it("preserves legacy browser rows without receipts when adding a new clinic capture", () => {
  const legacy: InvestigationRequest = {
    publicId: "legacy",
    caseId: "stay",
    patientId: "SVR-PAT-00000029",
    organizationId: "savera",
    facilityId: "hospital",
    requestedAt: "2026-12-01T04:00:00Z",
    requestedBy: "doctor",
    items: [{ id: "item-a", label: "Original Item", reports: [] }],
  };
  diagnosticsStore.write({ version: 1, next: 7, requests: [legacy] });
  const captured = repo.capture(input(), context, "after-legacy");
  expect(diagnosticsStore.read().requests[0]).toEqual(legacy);
  expect(diagnosticsStore.read().requests).toHaveLength(2);
  expect(repo.capture(input(), context, "after-legacy").publicId).toBe(
    captured.publicId,
  );
});
