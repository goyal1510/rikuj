import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  helpRequestRepository as repo,
  helpRequestStore,
  helpRequestsFor,
  helpRequestPages,
} from "../../apps/care/web/src/features/personal/help-request-repository";
import { createLocalRecordStore } from "../../apps/care/web/src/features/local/record-store";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "reception",
};
const input = {
  subject: "Finding the arrival list",
  kind: "question" as const,
  bodyText: "Which page keeps a walk-in separate from an appointment?",
  pageKey: "personal.help",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  helpRequestStore.write({ version: 1, next: 1, rows: [], receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
it("saves an own request for a valid staff context, replays once and isolates user and clinic", () => {
  const row = repo.save(input, context, "save");
  const before = structuredClone(helpRequestStore.read());
  expect(repo.save(input, context, "save")).toEqual(row);
  expect(helpRequestStore.read()).toEqual(before);
  expect(helpRequestsFor(before, context)).toHaveLength(1);
  expect(helpRequestsFor(before, { ...context, actorId: "doctor" })).toEqual(
    [],
  );
  expect(() =>
    helpRequestsFor(before, { ...context, facilityId: "hospital" }),
  ).toThrow(/Not Available/);
  expect(() =>
    repo.save(input, { ...context, actorId: "not-a-profile" }, "bad"),
  ).toThrow();
  expect(() =>
    repo.save({ ...input, bodyText: "Different" }, context, "save"),
  ).toThrow(/Different Changes/);
  expect(helpRequestStore.read()).toEqual(before);
});
it("keeps notes, withdrawal and reopening history, with stale and replay-safe commands", () => {
  const row = repo.save(input, context, "save");
  const note = repo.activity(
    row.publicId,
    "note",
    "Additional navigation context",
    1,
    context,
    "note",
  );
  expect(note.revision).toBe(2);
  expect(note.events).toHaveLength(2);
  const before = structuredClone(helpRequestStore.read());
  expect(() =>
    repo.activity(
      row.publicId,
      "withdraw",
      "No longer needed",
      1,
      context,
      "stale",
    ),
  ).toThrow(/Request Changed/);
  expect(helpRequestStore.read()).toEqual(before);
  const withdrawn = repo.activity(
    row.publicId,
    "withdraw",
    "Found the linked page",
    2,
    context,
    "withdraw",
  );
  expect(withdrawn.state).toBe("withdrawn");
  expect(() =>
    repo.activity(
      row.publicId,
      "note",
      "Not yet reopened",
      3,
      context,
      "blocked-note",
    ),
  ).toThrow(/Reopen This Request/);
  const reopened = repo.activity(
    row.publicId,
    "reopen",
    "Need further clarification",
    3,
    context,
    "reopen",
  );
  expect(reopened.state).toBe("open");
  expect(reopened.events.map((event) => event.kind)).toEqual([
    "created",
    "note",
    "withdrawn",
    "reopened",
  ]);
  const after = structuredClone(helpRequestStore.read());
  expect(
    repo.activity(
      row.publicId,
      "withdraw",
      "Found the linked page",
      2,
      context,
      "withdraw",
    ).publicId,
  ).toBe(row.publicId);
  expect(helpRequestStore.read()).toEqual(after);
  expect(reopened.bodyText).toBe(input.bodyText);
});
it("rejects empty details, arbitrary or unavailable pages and foreign-owner changes without mutation", () => {
  const before = structuredClone(helpRequestStore.read());
  for (const data of [
    { ...input, subject: "" },
    { ...input, bodyText: "" },
    { ...input, pageKey: "https://example.com" },
    { ...input, pageKey: "patient.detail" },
    { ...input, pageKey: "hospital.nursing" },
  ]) {
    expect(() => repo.save(data, context, "bad")).toThrow();
    expect(helpRequestStore.read()).toEqual(before);
  }
  expect(
    helpRequestPages(context).every((page) => !page.path.includes("[")),
  ).toBe(true);
  const row = repo.save(input, context, "save"),
    saved = structuredClone(helpRequestStore.read());
  expect(() =>
    repo.activity(
      row.publicId,
      "note",
      "Other actor",
      1,
      { ...context, actorId: "doctor" },
      "other",
    ),
  ).toThrow(/Unavailable/);
  expect(() =>
    repo.activity(row.publicId, "note", "", 1, context, "blank"),
  ).toThrow();
  expect(() =>
    repo.activity(
      row.publicId,
      "invalid" as "note",
      "Invalid command",
      1,
      context,
      "invalid-action",
    ),
  ).toThrow();
  expect(() =>
    repo.activity(
      row.publicId,
      "note",
      "Invalid revision",
      Number.NaN,
      context,
      "invalid-revision",
    ),
  ).toThrow();
  expect(helpRequestStore.read()).toEqual(saved);
});
it("keeps required duty enforcement on existing record owners while explicitly allowing valid-context own records", () => {
  type Row = { publicId: string; actorId: string };
  const protectedOwner = createLocalRecordStore<Row>({
    storageKey: "test.protected",
    duty: "operations",
    canRead: (row, scope) => row.actorId === scope.actorId,
    unavailable: "Unavailable",
  });
  expect(() =>
    protectedOwner.transact(context, "save", {}, undefined, () => ({
      publicId: "row",
      actorId: context.actorId,
    })),
  ).toThrow(/Not Available/);
  const ownOwner = createLocalRecordStore<Row>({
    storageKey: "test.context-only",
    duty: null,
    canRead: (row, scope) => row.actorId === scope.actorId,
    unavailable: "Unavailable",
  });
  expect(
    ownOwner.transact(context, "save", {}, undefined, () => ({
      publicId: "row",
      actorId: context.actorId,
    })).actorId,
  ).toBe(context.actorId);
  expect(() =>
    ownOwner.transact(context, "foreign", {}, undefined, () => ({
      publicId: "foreign",
      actorId: "doctor",
    })),
  ).toThrow(/Unavailable/);
});

it("isolates an otherwise valid same account across its permitted clinics", () => {
  const admin = { ...context, actorId: "administrator" };
  repo.save(input, admin, "admin-own");
  expect(helpRequestsFor(helpRequestStore.read(), admin)).toHaveLength(1);
  expect(
    helpRequestsFor(helpRequestStore.read(), {
      ...admin,
      facilityId: "hospital",
    }),
  ).toEqual([]);
});
