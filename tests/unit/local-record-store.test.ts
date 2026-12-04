import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { createLocalRecordStore } from "../../apps/care/web/src/features/local/record-store";
import { inLocalScope } from "../../apps/care/web/src/features/local/action-context";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
type Row = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  meaning: string;
};
const records = createLocalRecordStore<Row>({
  storageKey: "fixture.records",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Record Is Unavailable",
});
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  records.store.write({ version: 1, next: 1, rows: [], receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
const row: Row = {
  publicId: "REC-1",
  organizationId: "savera",
  facilityId: "north",
  meaning: "Source observation",
};
it("commits the owner-prepared record and receipt together and replays without preparing again", () => {
  const prepare = vi.fn(() => row);
  expect(
    records.transact(
      context,
      "save",
      { purpose: "capture" },
      undefined,
      prepare,
    ),
  ).toEqual(row);
  expect(
    records.transact(
      context,
      "save",
      { purpose: "capture" },
      undefined,
      prepare,
    ),
  ).toEqual(row);
  expect(prepare).toHaveBeenCalledTimes(1);
  expect(records.store.read().next).toBe(2);
  expect(records.store.read().rows).toEqual([row]);
});
it("retains prior state and save reference availability when an owner validation throws", () => {
  const before = structuredClone(records.store.read());
  expect(() =>
    records.transact(context, "save", { purpose: "capture" }, undefined, () => {
      throw new Error("Source Needs Review");
    }),
  ).toThrow("Source Needs Review");
  expect(records.store.read()).toEqual(before);
  expect(
    records.transact(
      context,
      "save",
      { purpose: "capture" },
      undefined,
      () => row,
    ),
  ).toEqual(row);
});
it("checks fixture duty before receipt replay and rejects changed payloads without a write", () => {
  records.transact(
    context,
    "save",
    { purpose: "capture" },
    undefined,
    () => row,
  );
  const before = structuredClone(records.store.read());
  expect(() =>
    records.transact(
      { ...context, actorId: "doctor" },
      "save",
      { purpose: "capture" },
      undefined,
      () => row,
    ),
  ).toThrow("Not Available");
  expect(() =>
    records.transact(
      context,
      "save",
      { purpose: "different" },
      undefined,
      () => row,
    ),
  ).toThrow("Different Changes");
  expect(records.store.read()).toEqual(before);
});
it("rejects owner results and overwrites outside readable scope without storing a receipt", () => {
  expect(() =>
    records.transact(context, "outside", {}, undefined, () => ({
      ...row,
      facilityId: "hospital",
    })),
  ).toThrow("Unavailable");
  const state = records.store.read();
  records.store.write({ ...state, rows: [{ ...row, facilityId: "hospital" }] });
  expect(() =>
    records.transact(context, "overwrite", {}, undefined, () => row),
  ).toThrow("Unavailable");
  expect(records.store.read().receipts).toEqual({});
  expect(records.store.read().rows[0]?.facilityId).toBe("hospital");
});
