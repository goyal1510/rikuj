import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  personalPreferencesStore,
  personalPreferencesRepository,
  userTableDefaults,
} from "../../apps/care/web/src/features/personal/preferences-repository";
import {
  inboxReadStore,
  inboxRows,
  inboxRepository,
} from "../../apps/care/web/src/features/personal/inbox-repository";
import {
  conversationStore,
  conversationRepository,
} from "../../apps/care/web/src/features/coordination/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const recipient = { ...context, actorId: "reception" };
const observer = { ...context, actorId: "administrator" };
const stores = [
  personalPreferencesStore,
  inboxReadStore,
  conversationStore,
  patientStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, index) =>
    store.write(structuredClone(initial[index]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
function request() {
  return conversationRepository.open(
    {
      patientId: "SVR-PAT-00000001",
      subject: "Confirm Patient Contact",
      ownerId: "reception",
      contextKind: "patient",
      body: "Please Confirm The Supplied Contact Details",
      documentIds: [],
    },
    context,
    "request",
  );
}
it("stores only the current user's bounded presentation defaults and detects stale changes", () => {
  const first = personalPreferencesRepository.save(
    { pageSize: 25, density: "compact" },
    0,
    context,
    "prefs",
  );
  expect(first.revision).toBe(1);
  expect(
    personalPreferencesRepository.save(
      { pageSize: 25, density: "compact" },
      0,
      context,
      "prefs",
    ),
  ).toEqual(first);
  expect(
    userTableDefaults(personalPreferencesStore.read(), recipient.actorId)
      .pageSize,
  ).toBe(10);
  expect(() =>
    personalPreferencesRepository.save(
      { pageSize: 50, density: "comfortable" },
      0,
      context,
      "stale",
    ),
  ).toThrow(/Changed/);
  expect(() =>
    personalPreferencesRepository.save(
      { pageSize: 1000 as 10, density: "compact" },
      1,
      context,
      "too-many",
    ),
  ).toThrow();
  expect(() =>
    personalPreferencesRepository.save(
      { pageSize: 25, density: "compact" },
      0,
      { ...context, actorId: "missing" },
      "unknown",
    ),
  ).toThrow(/Not Available/);
  expect(
    userTableDefaults(
      {
        ...personalPreferencesStore.read(),
        byActor: {
          doctor: { revision: 1, pageSize: 1000, density: "compact" } as never,
        },
      },
      "doctor",
    ).pageSize,
  ).toBe(10);
});
it("projects only counterpart messages for actual request participants, never an operations observer or another site", () => {
  const row = request();
  expect(inboxRows(context)).toEqual([]);
  const recipientRows = inboxRows(recipient);
  expect(recipientRows).toHaveLength(1);
  expect(recipientRows[0]!.requestId).toBe(row.publicId);
  expect(inboxRows(observer)).toEqual([]);
  expect(inboxRows({ ...context, facilityId: "hospital" })).toEqual([]);
  const replied = conversationRepository.record(
    row.publicId,
    1,
    "reply",
    "Details Confirmed",
    [],
    recipient,
    "reply",
  );
  const creatorRows = inboxRows(context);
  expect(creatorRows).toHaveLength(1);
  expect(creatorRows[0]!.messageId).toBe(replied.messages[1]!.publicId);
  expect(creatorRows[0]!.kind).toBe("reply");
  expect(creatorRows[0]).not.toHaveProperty("body");
});
it("keeps read state personal, leaves source messages intact and makes a later message unread independently", () => {
  const row = request();
  const incoming = inboxRows(recipient)[0]!;
  const original = conversationStore.read();
  inboxRepository.setRead(incoming.id, true, recipient);
  expect(inboxRows(recipient)[0]!.read).toBe(true);
  expect(conversationStore.read()).toEqual(original);
  inboxRepository.setRead(incoming.id, false, recipient);
  expect(inboxRows(recipient)[0]!.read).toBe(false);
  expect(() => inboxRepository.setRead(incoming.id, true, observer)).toThrow(
    /Not Available/,
  );
  conversationRepository.record(
    row.publicId,
    1,
    "reply",
    "Confirmed",
    [],
    recipient,
    "reply",
  );
  const first = inboxRows(context)[0]!;
  inboxRepository.markAllRead(context);
  expect(inboxRows(context)[0]!.read).toBe(true);
  conversationRepository.record(
    row.publicId,
    2,
    "reply",
    "Additional Context",
    [],
    recipient,
    "reply-two",
  );
  const rows = inboxRows(context);
  expect(rows).toHaveLength(2);
  expect(rows[0]!.id).not.toBe(first.id);
  expect(rows.find((row) => row.id === first.id)!.read).toBe(true);
  expect(rows.find((row) => row.id !== first.id)!.read).toBe(false);
  expect(inboxRows(recipient)[0]!.read).toBe(false);
});

it("uses current scoped patient names without rewriting notification identity, read state or source messages", () => {
  request();
  const first = inboxRows(recipient)[0]!;
  expect(first.patientName).toBe("Asha Sharma");
  inboxRepository.setRead(first.id, true, recipient);
  const original = structuredClone(conversationStore.read());
  const patients = patientStore.read();
  patientStore.write({
    ...patients,
    patients: patients.patients.map((row) =>
      row.publicId === "SVR-PAT-00000001"
        ? { ...row, recordedName: "Asha Sharma Rao" }
        : row,
    ),
  });
  expect(inboxRows(recipient)[0]).toMatchObject({
    id: first.id,
    patientName: "Asha Sharma Rao",
    read: true,
  });
  expect(conversationStore.read()).toEqual(original);
  patientStore.write({
    ...patients,
    patients: patients.patients.filter(
      (row) => row.publicId !== "SVR-PAT-00000001",
    ),
  });
  expect(inboxRows(recipient)).toEqual([]);
});
