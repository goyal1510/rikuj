import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  followUpStore,
  followUpRepository,
  canReadFollowUp,
} from "../../apps/care/web/src/features/clinical/follow-up-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
const receiver = { ...context, actorId: "reception" };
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
  reasonText: "The Patient Has Requested An Arrangement",
  maintainingFunction: "Reception",
  ownerId: "reception",
  source: { kind: "patient" as const, id: "SVR-PAT-00000001" },
};
it("keeps proposal, acceptance and evidence-backed resolution separate and leaves another item and all appointments unchanged", () => {
  const first = followUpRepository.open(input, context, "first");
  const other = followUpRepository.open(
    {
      ...input,
      actionText: "Review The Remaining Clinical Work",
      ownerId: "doctor",
      maintainingFunction: "Clinical",
    },
    context,
    "other",
  );
  expect(followUpRepository.open(input, context, "first").publicId).toBe(
    first.publicId,
  );
  expect(first.state).toBe("proposed");
  expect(canReadFollowUp(first, receiver)).toBe(true);
  expect(() =>
    followUpRepository.record(
      first.publicId,
      1,
      "accepted",
      "",
      "",
      context,
      "creator-accept",
    ),
  ).toThrow(/Intended Receiver/);
  expect(() =>
    followUpRepository.record(
      first.publicId,
      1,
      "resolved",
      "Done",
      "Source",
      receiver,
      "without-acceptance",
    ),
  ).toThrow(/Accept The Work/);
  const accepted = followUpRepository.record(
    first.publicId,
    1,
    "accepted",
    "",
    "",
    receiver,
    "accept",
  );
  expect(accepted.state).toBe("accepted");
  expect(
    followUpRepository.record(
      first.publicId,
      1,
      "accepted",
      "",
      "",
      receiver,
      "accept",
    ).events,
  ).toHaveLength(2);
  expect(() =>
    followUpRepository.record(
      first.publicId,
      2,
      "resolved",
      "Done",
      "",
      receiver,
      "without-evidence",
    ),
  ).toThrow(/Evidence Supporting Resolution/);
  const resolved = followUpRepository.record(
    first.publicId,
    2,
    "resolved",
    "The Requested Action Was Recorded",
    "Source Acknowledgement; No Booking Is Inferred",
    receiver,
    "resolve",
  );
  expect(resolved.state).toBe("resolved");
  expect(
    followUpStore.read().items.find((row) => row.publicId === other.publicId)!
      .state,
  ).toBe("proposed");
  expect(schedulingStore.read()).toEqual(initial[2]);
  expect(patientStore.read()).toEqual(initial[1]);
  const reopened = followUpRepository.record(
    first.publicId,
    3,
    "reopened",
    "Further Clarification Is Needed",
    "",
    context,
    "reopen",
  );
  expect(reopened.state).toBe("proposed");
  expect(reopened.events.map((event) => event.kind)).toEqual([
    "proposed",
    "accepted",
    "resolved",
    "reopened",
  ]);
});
it("requires current scoped source/receiver and rejects competing stale actions without overwriting history", () => {
  expect(() =>
    followUpRepository.open(
      { ...input, ownerId: "nurse" },
      context,
      "wrong-receiver",
    ),
  ).toThrow(/Assigned To This Site/);
  expect(() =>
    followUpRepository.open(
      { ...input, source: { kind: "patient", id: "SVR-PAT-00000002" } },
      context,
      "wrong-source",
    ),
  ).toThrow(/Does Not Match/);
  expect(() =>
    followUpRepository.open(
      { ...input, source: { ...input.source, version: 99 } },
      context,
      "fake-version",
    ),
  ).toThrow(/Does Not Match/);
  const first = followUpRepository.open(input, context, "first");
  followUpRepository.record(
    first.publicId,
    1,
    "accepted",
    "",
    "",
    receiver,
    "accept",
  );
  expect(() =>
    followUpRepository.record(
      first.publicId,
      1,
      "cancelled",
      "Stale Cancellation",
      "",
      context,
      "stale",
    ),
  ).toThrow(/Changed/);
  expect(() =>
    followUpRepository.record(
      first.publicId,
      2,
      "resolved",
      "Wrong Site",
      "Source",
      { ...context, facilityId: "hospital" },
      "site",
    ),
  ).toThrow(/Not Available/);
  expect(followUpStore.read().items[0]!.events).toHaveLength(2);
});

it("keeps readable source labels separate from internal link references without rewriting captured history", async () => {
  const { followUpSources } =
    await import("../../apps/care/web/src/features/clinical/follow-up-sources");
  const { followUpDisplaySource } =
    await import("../../apps/care/web/src/features/clinical/follow-up-source-label");
  const options = followUpSources(input.patientId, context);
  expect(options[0]?.label).toBe("Patient · Asha Sharma");
  expect(options[0]?.source.id).toBe(input.patientId);
  expect(
    followUpDisplaySource(`Investigation A · Report Version 2 · request-id`, {
      kind: "report",
      id: "request-id",
      itemId: "item-a",
      version: 2,
    }),
  ).toBe("Investigation A · Report Version 2");
  expect(
    followUpDisplaySource(
      "Prescription · prescription-id · Version 2 · Issued",
      { kind: "prescription", id: "prescription-id", version: 2 },
    ),
  ).toBe("Prescription · Version 2 · Issued");
  expect(
    followUpDisplaySource("Source request-id wording", {
      kind: "patient",
      id: "request-id",
    }),
  ).toBe("Source request-id wording");
  const row = followUpRepository.open(input, context, "readable-source");
  const sourceKey = JSON.stringify(row.source),
    label = row.sourceLabel;
  expect(followUpDisplaySource(label, row.source)).toBe(
    "Patient · Asha Sharma",
  );
  expect(JSON.stringify(followUpStore.read().items[0]!.source)).toBe(sourceKey);
  expect(followUpStore.read().items[0]!.sourceLabel).toBe(label);
});

it("shares scoped follow-up navigation across overview, history and separate action capture", async () => {
  const { pageRegistry } =
    await import("../../apps/care/web/src/config/navigation");
  const { displayCapabilities, enabledModules } =
    await import("../../apps/care/web/src/config/workspace");
  const { resolveWorkspaceRecord, recordContextSources } =
    await import("../../apps/care/web/src/features/workspace/record-context");
  const row = followUpRepository.open(input, context, "contextual-handoff");
  const nav = pageRegistry.recordNavigation(
    "clinical.followUpAction",
    { followup: row.publicId },
    {
      capabilities: displayCapabilities(receiver.actorId),
      modules: enabledModules(receiver.facilityId),
    },
  )!;
  expect(nav.sections.map((section) => section.key)).toEqual([
    "clinical.followUpDetail",
    "clinical.followUpHistory",
    "clinical.followUpHandover",
  ]);
  expect(resolveWorkspaceRecord(nav, receiver)?.name).toBe(row.actionText);
  expect(nav.ownerHref).toBe(`/clinical/follow-up/${row.publicId}`);
  expect(
    resolveWorkspaceRecord(nav, {
      ...receiver,
      actorId: "administrator",
      facilityId: "hospital",
    }),
  ).toBeNull();
  expect(recordContextSources.follow_up).toEqual([followUpStore, patientStore]);
  const state = patientStore.read();
  patientStore.write({
    ...state,
    patients: state.patients.filter(
      (patient) => patient.publicId !== row.patientId,
    ),
  });
  expect(resolveWorkspaceRecord(nav, receiver)).toBeNull();
});
