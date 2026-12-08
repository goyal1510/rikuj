import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  followUpRepository,
  followUpStore,
} from "../../apps/care/web/src/features/clinical/follow-up-repository";
import { followUpHandoverRepository as handovers } from "../../apps/care/web/src/features/clinical/follow-up-handover-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { conversationStore } from "../../apps/care/web/src/features/coordination/local-repository";
import {
  inboxRows,
  inboxRepository,
  inboxReadStore,
  inboxSourceHref,
} from "../../apps/care/web/src/features/personal/inbox-repository";
const doctor = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const lead = { ...doctor, actorId: "administrator" };
const receiver = { ...doctor, actorId: "reception" };
const stores = [
  followUpStore,
  patientStore,
  conversationStore,
  inboxReadStore,
] as const;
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
function proposal() {
  const work = followUpRepository.open(
    {
      patientId: "SVR-PAT-00000001",
      actionText: "Coordinate Follow-Up",
      reasonText: "Requested Coordination",
      maintainingFunction: "Reception",
      ownerId: "doctor",
      source: { kind: "patient", id: "SVR-PAT-00000001" },
    },
    doctor,
    "open",
  );
  handovers.propose(
    work.publicId,
    1,
    { receiverId: "reception", reason: "Please Coordinate" },
    lead,
    "propose",
  );
  return work;
}
function rows(context: typeof doctor) {
  return inboxRows(context).filter((row) => row.source === "followup");
}
it("notifies only the named receiver of a readable proposal without exposing reason bodies or altering ownership", () => {
  const work = proposal();
  const before = structuredClone(followUpStore.read());
  const incoming = rows(receiver);
  expect(incoming).toHaveLength(1);
  expect(incoming[0]).toMatchObject({
    sourceId: work.publicId,
    kind: "handover_proposed",
    fromId: "administrator",
    read: false,
  });
  expect(incoming[0]).not.toHaveProperty("reason");
  expect(incoming[0]).not.toHaveProperty("body");
  expect(inboxSourceHref(incoming[0]!)).toBe(
    `/clinical/follow-up/${work.publicId}/handover`,
  );
  expect(rows(lead)).toEqual([]);
  expect(rows(doctor)).toEqual([]);
  expect(rows({ ...doctor, facilityId: "hospital" })).toEqual([]);
  expect(() => rows({ ...receiver, facilityId: "hospital" })).toThrow(
    /Not Available/,
  );
  inboxRepository.setRead(incoming[0]!.id, true, receiver);
  expect(rows(receiver)[0]!.read).toBe(true);
  expect(followUpStore.read()).toEqual(before);
});
it("delivers accepted decisions to the proposer and previous owner, with independent personal read state and no duplicate replay events", () => {
  const work = proposal();
  handovers.respond(work.publicId, 2, 1, "accept", "", receiver, "accept");
  handovers.respond(work.publicId, 2, 1, "accept", "", receiver, "accept");
  expect(rows(lead)).toHaveLength(1);
  expect(rows(doctor)).toHaveLength(1);
  expect(rows(lead)[0]!.kind).toBe("handover_accepted");
  expect(rows(receiver).map((row) => row.kind)).toEqual(["handover_proposed"]);
  inboxRepository.markAllRead(lead);
  expect(rows(lead)[0]!.read).toBe(true);
  expect(rows(doctor)[0]!.read).toBe(false);
});
it("removes stale receiver notifications when source visibility is lost and rejects changes using their old notification id", () => {
  const work = proposal();
  const incoming = rows(receiver)[0]!;
  handovers.respond(
    work.publicId,
    2,
    1,
    "decline",
    "Please Keep The Current Owner",
    receiver,
    "decline",
  );
  expect(rows(receiver)).toEqual([]);
  expect(() => inboxRepository.setRead(incoming.id, true, receiver)).toThrow(
    /Not Available/,
  );
  expect(rows(lead)[0]!.kind).toBe("handover_declined");
  expect(rows(doctor)[0]!.kind).toBe("handover_declined");
});
it("keeps withdrawn and later proposal identities separate and does not notify unrelated operations observers", () => {
  const work = proposal();
  const first = rows(receiver)[0]!.id;
  handovers.withdraw(
    work.publicId,
    2,
    1,
    "Use A Revised Coordination Request",
    lead,
    "withdraw",
  );
  expect(rows(doctor)[0]!.kind).toBe("handover_withdrawn");
  handovers.propose(
    work.publicId,
    3,
    { receiverId: "reception", reason: "Revised Request" },
    lead,
    "propose2",
  );
  const incoming = rows(receiver).filter(
    (row) => row.kind === "handover_proposed",
  );
  expect(incoming).toHaveLength(2);
  expect(new Set(incoming.map((row) => row.id)).size).toBe(2);
  expect(incoming.some((row) => row.id === first)).toBe(true);
  const source = structuredClone(
    followUpStore.read().items.find((row) => row.publicId === work.publicId)!,
  );
  source.handovers = source.handovers!.map((handover) => ({
    ...handover,
    proposedBy: "doctor",
    decidedBy: "doctor",
  }));
  expect(inboxRows(lead, [], inboxReadStore.read(), [source])).toEqual([]);
});
