import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  followUpRepository,
  followUpStore,
  canReadFollowUp,
} from "../../apps/care/web/src/features/clinical/follow-up-repository";
import { followUpHandoverRepository as handovers } from "../../apps/care/web/src/features/clinical/follow-up-handover-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import { displayCapabilities } from "../../apps/care/web/src/config/workspace";
const doctor = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const lead = { ...doctor, actorId: "administrator" };
const receiver = { ...doctor, actorId: "reception" };
const initial = [
  followUpStore.read(),
  patientStore.read(),
  schedulingStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  followUpStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
  schedulingStore.write(structuredClone(initial[2]));
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000001",
  actionText: "Arrange The Requested Follow-Up",
  reasonText: "Patient Requested Coordination",
  maintainingFunction: "Reception",
  ownerId: "doctor",
  source: { kind: "patient" as const, id: "SVR-PAT-00000001" },
};
const nomination = {
  receiverId: "reception",
  reason: "Reception Can Coordinate The Requested Arrangement",
};
function open() {
  return followUpRepository.open(input, doctor, "open");
}
function current(publicId: string) {
  return followUpStore.read().items.find((row) => row.publicId === publicId)!;
}

it("keeps the original owner until the named receiver accepts and leaves independent work, appointments and clinical permissions intact", () => {
  const row = open();
  const other = followUpRepository.open(
    { ...input, actionText: "Obtain A Separate Document" },
    doctor,
    "other",
  );
  const appointments = structuredClone(schedulingStore.read());
  expect(canReadFollowUp(row, receiver)).toBe(false);
  const proposed = handovers.propose(
    row.publicId,
    1,
    nomination,
    lead,
    "nominate",
  );
  expect(proposed.outcome).toBe("pending");
  expect(current(row.publicId)).toMatchObject({
    ownerId: "doctor",
    state: "proposed",
    revision: 2,
  });
  expect(canReadFollowUp(current(row.publicId), receiver)).toBe(true);
  expect(() =>
    followUpRepository.record(
      row.publicId,
      2,
      "accepted",
      "",
      "",
      receiver,
      "early-work-accept",
    ),
  ).toThrow(/Intended Receiver/);
  expect(() =>
    handovers.respond(
      row.publicId,
      2,
      1,
      "accept",
      "",
      doctor,
      "wrong-receiver",
    ),
  ).toThrow(/Named Receiver/);
  const accepted = handovers.respond(
    row.publicId,
    2,
    1,
    "accept",
    "",
    receiver,
    "accept",
  );
  expect(accepted).toEqual({
    publicId: row.publicId,
    revision: 3,
    number: 1,
    outcome: "accepted",
  });
  expect(current(row.publicId)).toMatchObject({
    ownerId: "reception",
    state: "accepted",
    revision: 3,
    source: row.source,
  });
  expect(current(row.publicId).handovers![0]).toMatchObject({
    fromOwnerId: "doctor",
    fromState: "proposed",
    receiverId: "reception",
    state: "accepted",
  });
  expect(current(row.publicId).events.map((event) => event.kind)).toEqual([
    "proposed",
    "handover_proposed",
    "handover_accepted",
  ]);
  expect(() =>
    followUpRepository.record(
      row.publicId,
      3,
      "in_progress",
      "Old owner action",
      "",
      doctor,
      "old-owner",
    ),
  ).toThrow(/Intended Receiver/);
  followUpRepository.record(
    row.publicId,
    3,
    "in_progress",
    "Contact Details Being Checked",
    "",
    receiver,
    "progress",
  );
  expect(current(other.publicId)).toEqual(other);
  expect(schedulingStore.read()).toEqual(appointments);
  expect(displayCapabilities("reception").has("care.note.sign")).toBe(false);
});

it("requires fresh work and the exact proposal, preserving a stale nomination until its lead withdraws it", () => {
  const row = open();
  handovers.propose(row.publicId, 1, nomination, lead, "nominate");
  followUpRepository.record(
    row.publicId,
    2,
    "accepted",
    "",
    "",
    doctor,
    "owner-accept",
  );
  const before = structuredClone(followUpStore.read());
  expect(() =>
    handovers.respond(
      row.publicId,
      2,
      1,
      "accept",
      "",
      receiver,
      "stale-screen",
    ),
  ).toThrow(/Follow-Up Changed/);
  expect(() =>
    handovers.respond(
      row.publicId,
      3,
      1,
      "accept",
      "",
      receiver,
      "stale-material",
    ),
  ).toThrow(/Work Changed Since/);
  expect(followUpStore.read()).toEqual(before);
  handovers.withdraw(
    row.publicId,
    3,
    1,
    "Refresh The Changed Work Basis",
    lead,
    "withdraw",
  );
  expect(current(row.publicId)).toMatchObject({
    ownerId: "doctor",
    state: "accepted",
    revision: 4,
  });
  handovers.propose(row.publicId, 4, nomination, lead, "second-nomination");
  expect(() =>
    handovers.respond(
      row.publicId,
      5,
      1,
      "accept",
      "",
      receiver,
      "wrong-proposal",
    ),
  ).toThrow(/Named Receiver/);
  handovers.respond(
    row.publicId,
    5,
    2,
    "accept",
    "Reviewed New Handover",
    receiver,
    "second-accept",
  );
  expect(current(row.publicId).handovers!.map((item) => item.state)).toEqual([
    "withdrawn",
    "accepted",
  ]);
});

it("makes decline replay-safe without retaining access to the live work or returning its body", () => {
  const row = open();
  handovers.propose(row.publicId, 1, nomination, lead, "nominate");
  expect(() =>
    handovers.respond(
      row.publicId,
      2,
      1,
      "decline",
      "",
      receiver,
      "blank-decline",
    ),
  ).toThrow(/Record A Reason/);
  const result = handovers.respond(
    row.publicId,
    2,
    1,
    "decline",
    "Unable To Take This Work",
    receiver,
    "decline",
  );
  expect(result).toEqual({
    publicId: row.publicId,
    revision: 3,
    number: 1,
    outcome: "declined",
  });
  expect(canReadFollowUp(current(row.publicId), receiver)).toBe(false);
  expect(current(row.publicId)).toMatchObject({
    ownerId: "doctor",
    state: "proposed",
  });
  const after = structuredClone(followUpStore.read());
  expect(
    handovers.respond(
      row.publicId,
      2,
      1,
      "decline",
      "Unable To Take This Work",
      receiver,
      "decline",
    ),
  ).toEqual(result);
  expect(followUpStore.read()).toEqual(after);
  expect(() =>
    handovers.respond(
      row.publicId,
      2,
      1,
      "decline",
      "Different Reason",
      receiver,
      "decline",
    ),
  ).toThrow(/Save Reference/);
  expect(() =>
    handovers.respond(
      row.publicId,
      2,
      1,
      "decline",
      "Unable To Take This Work",
      doctor,
      "decline",
    ),
  ).toThrow(/Save Reference/);
});

it("does not duplicate nominations or acceptance and rejects out-of-scope, unauthorised and closed targets", () => {
  const row = open();
  expect(() =>
    handovers.propose(row.publicId, 1, nomination, receiver, "unprivileged"),
  ).toThrow(/Not Available/);
  expect(() =>
    handovers.propose(
      row.publicId,
      1,
      { ...nomination, receiverId: "nurse" },
      lead,
      "outside-site",
    ),
  ).toThrow(/Assigned To This Site/);
  expect(() =>
    handovers.propose(
      row.publicId,
      1,
      { ...nomination, receiverId: "doctor" },
      lead,
      "same-owner",
    ),
  ).toThrow(/Different From/);
  expect(() =>
    handovers.propose(
      row.publicId,
      1,
      nomination,
      { ...lead, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow(/Not Available/);
  const proposed = handovers.propose(
    row.publicId,
    1,
    nomination,
    lead,
    "nominate",
  );
  const afterPropose = structuredClone(followUpStore.read());
  expect(
    handovers.propose(row.publicId, 1, nomination, lead, "nominate"),
  ).toEqual(proposed);
  expect(followUpStore.read()).toEqual(afterPropose);
  expect(() =>
    handovers.propose(row.publicId, 2, nomination, lead, "duplicate-pending"),
  ).toThrow(/Existing Handover/);
  const accepted = handovers.respond(
    row.publicId,
    2,
    1,
    "accept",
    "",
    receiver,
    "accept",
  );
  const afterAccept = structuredClone(followUpStore.read());
  expect(
    handovers.respond(row.publicId, 2, 1, "accept", "", receiver, "accept"),
  ).toEqual(accepted);
  expect(followUpStore.read()).toEqual(afterAccept);
  followUpRepository.record(
    row.publicId,
    3,
    "resolved",
    "Coordination Finished",
    "Recorded Arrangement Account",
    receiver,
    "complete",
  );
  expect(() =>
    handovers.propose(
      row.publicId,
      4,
      { ...nomination, receiverId: "administrator" },
      lead,
      "closed",
    ),
  ).toThrow(/Closed Work/);
});

it("rejects missing or oversized handover input with concise feedback and no work/history/receipt mutation", async () => {
  const { validationMessage } =
    await import("../../packages/contracts/care/src/validation-message");
  const row = open(),
    before = structuredClone(followUpStore.read());
  for (const [input, message] of [
    [{ receiverId: "", reason: "" }, "Select The Intended Receiver"],
    [{ receiverId: "reception", reason: "  " }, "Record The Handover Reason"],
    [
      { receiverId: "reception", reason: "x".repeat(5001) },
      "Keep The Handover Reason Within 5000 Characters",
    ],
  ] as const) {
    let caught: unknown;
    try {
      handovers.propose(row.publicId, 1, input, lead, "invalid-handover");
    } catch (error) {
      caught = error;
    }
    expect(validationMessage(caught, "Unable To Record Handover")).toBe(
      message,
    );
    expect(followUpStore.read()).toEqual(before);
  }
});
