import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  appointmentRequestStore,
  appointmentRequestRepository as requests,
} from "../../apps/care/web/src/features/scheduling/request-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import {
  patientStore,
  operatingDate,
} from "../../apps/care/web/src/features/patients/local-repository";
import {
  setupStore,
  offeredServices,
} from "../../apps/care/web/src/features/setup/local-repository";
import {
  calendarStore,
  availableSessions,
} from "../../apps/care/web/src/features/setup/calendar-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  appointmentRequestStore,
  schedulingStore,
  patientStore,
  setupStore,
  calendarStore,
] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, i) =>
    store.write(structuredClone(initial[i]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000001",
  requestedService: "Requested General Doctor",
  timingPreference: "Next Week Morning; Exact Time Not Agreed",
  bookerContext: "Patient Sister By Telephone",
  contactPurpose: "Sister Supplied Callback For This Booking Only",
  sourceContext: "Reception Telephone Note",
};
function appointment() {
  const offer = offeredServices(context, operatingDate)[0]!;
  const session = availableSessions(context, offer.publicId, operatingDate)[0]!;
  return {
    patientId: input.patientId,
    service: offer.serviceName,
    serviceOfferId: offer.publicId,
    serviceSessionId: session.publicId,
    clinicianId: offer.clinicianId,
    localDate: operatingDate,
    localTime: session.startsAt,
  };
}
it("preserves partial preferences and clarification without inventing a confirmed slot or communication delivery", () => {
  const before = schedulingStore.read();
  const row = requests.record(input, context, "request");
  expect(row.events).toEqual([]);
  expect(requests.record(input, context, "request")).toEqual(row);
  const next = requests.note(
    row.publicId,
    1,
    "clarification",
    "Waiting For Patient To Choose A Date",
    context,
    "clarify",
  );
  expect(next.timingPreference).toBe(input.timingPreference);
  expect(next.events).toHaveLength(1);
  expect(schedulingStore.read()).toEqual(before);
  expect(() =>
    requests.note(row.publicId, 1, "withdrawn", "Outdated", context, "stale"),
  ).toThrow(/Changed/);
});
it("arranges the same request exactly once, retaining source preferences and the real appointment link", () => {
  const row = requests.record(input, context, "request"),
    before = schedulingStore.read().appointments.length,
    data = appointment();
  const result = requests.arrange(
    row.publicId,
    1,
    data,
    "Patient Agreed This Offered Session",
    context,
  );
  expect(result.timingPreference).toBe(input.timingPreference);
  expect(schedulingStore.read().appointments).toHaveLength(before + 1);
  expect(result.events[0]!.appointmentId).toBe(
    schedulingStore.read().appointments.at(-1)!.publicId,
  );
  expect(
    requests.arrange(
      row.publicId,
      1,
      data,
      "Patient Agreed This Offered Session",
      context,
    ),
  ).toEqual(result);
  expect(schedulingStore.read().appointments).toHaveLength(before + 1);
  expect(() =>
    requests.arrange(
      row.publicId,
      1,
      { ...data, localTime: "11:30" },
      "Changed",
      context,
    ),
  ).toThrow(/Different/);
  expect(() =>
    requests.note(
      row.publicId,
      2,
      "withdrawn",
      "Cancel Instead",
      context,
      "withdraw",
    ),
  ).toThrow(/Disposition/);
});
it("rejects other-site/patient sources, missing confirmed sessions and withdrawn requests without creating bookings", () => {
  const row = requests.record(input, context, "request"),
    before = schedulingStore.read();
  expect(() =>
    requests.arrange(
      row.publicId,
      1,
      { ...appointment(), patientId: "unknown" },
      "Context",
      context,
    ),
  ).toThrow(/Own Patient/);
  expect(() =>
    requests.arrange(
      row.publicId,
      1,
      { ...appointment(), serviceSessionId: undefined },
      "Context",
      context,
    ),
  ).toThrow(/Session/);
  expect(() =>
    requests.note(
      row.publicId,
      1,
      "clarification",
      "Context",
      { ...context, facilityId: "hospital" },
      "other-site",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    requests.record(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow(/Not Available/);
  requests.note(
    row.publicId,
    1,
    "withdrawn",
    "Patient Withdrew The Request",
    context,
    "withdraw",
  );
  expect(() =>
    requests.arrange(row.publicId, 2, appointment(), "Context", context),
  ).toThrow(/Disposition/);
  expect(schedulingStore.read()).toEqual(before);
});
