import { sessionChangeLabel } from "../../apps/care/web/src/features/setup/session-presentation";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  calendarStore,
  calendarRepository,
  sessionContains,
} from "../../apps/care/web/src/features/setup/calendar-repository";
import { setupStore } from "../../apps/care/web/src/features/setup/local-repository";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import {
  schedulingStore,
  schedulingRepository,
} from "../../apps/care/web/src/features/scheduling/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = [
  calendarStore.read(),
  setupStore.read(),
  directoryStore.read(),
  schedulingStore.read(),
] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  calendarStore.write(structuredClone(initial[0]));
  setupStore.write(structuredClone(initial[1]));
  directoryStore.write(structuredClone(initial[2]));
  schedulingStore.write(structuredClone(initial[3]));
});
afterEach(() => vi.unstubAllGlobals());
it("records a cross-midnight session with exact inclusive start/exclusive end and validates range/capacity", () => {
  const input = {
    offerId: "SVR-OFR-00000001",
    startsOn: "2026-12-02",
    startsAt: "22:00",
    endsOn: "2026-12-03",
    endsAt: "02:00",
    bookingCapacity: 1,
  };
  const session = calendarRepository.create(input, context, "night");
  expect(calendarRepository.create(input, context, "night").publicId).toBe(
    session.publicId,
  );
  expect(sessionContains(session, "2026-12-03", "01:00")).toBe(true);
  expect(sessionContains(session, "2026-12-03", "02:00")).toBe(false);
  expect(() =>
    calendarRepository.create(
      { ...input, endsOn: "2026-12-02", endsAt: "21:00" },
      context,
      "backwards",
    ),
  ).toThrow(/End Must Follow/);
  expect(() =>
    calendarRepository.create(
      { ...input, bookingCapacity: 1.5 },
      context,
      "fraction",
    ),
  ).toThrow(/Whole Booking/);
  expect(() =>
    calendarRepository.setClosed(session.publicId, true, {
      ...context,
      facilityId: "hospital",
    }),
  ).toThrow(/Not Available/);
});
it("checks linked booking capacity, self-exclusion, cancellation, closure and retry without rewriting older appointments", () => {
  const session = calendarRepository.create(
    {
      offerId: "SVR-OFR-00000001",
      startsOn: "2026-12-02",
      startsAt: "13:00",
      endsOn: "2026-12-02",
      endsAt: "17:00",
      bookingCapacity: 1,
    },
    context,
    "afternoon",
  );
  const input = {
    patientId: "SVR-PAT-00000001",
    service: "General Consultation",
    serviceOfferId: session.offerId,
    serviceSessionId: session.publicId,
    clinicianId: "doctor",
    localDate: "2026-12-02",
    localTime: "14:00",
  };
  const first = schedulingRepository.confirm(input, context, "first");
  expect(() =>
    schedulingRepository.confirm(
      { ...input, patientId: "SVR-PAT-00000002" },
      context,
      "full",
    ),
  ).toThrow(/Capacity/);
  expect(
    schedulingRepository.change(
      first.publicId,
      1,
      { ...input, localTime: "15:00" },
      "",
      context,
      "move",
    ).localTime,
  ).toBe("15:00");
  calendarRepository.setClosed(session.publicId, true, context);
  expect(schedulingRepository.confirm(input, context, "first").publicId).toBe(
    first.publicId,
  );
  expect(() =>
    schedulingRepository.confirm(
      { ...input, patientId: "SVR-PAT-00000002" },
      context,
      "closed",
    ),
  ).toThrow(/Open Session/);
  expect(
    schedulingStore
      .read()
      .appointments.find((item) => item.publicId === first.publicId)?.state,
  ).toBe("confirmed");
  calendarRepository.setClosed(session.publicId, false, context);
  schedulingRepository.change(
    first.publicId,
    2,
    undefined,
    "",
    context,
    "cancel",
  );
  expect(
    schedulingRepository.confirm(
      { ...input, patientId: "SVR-PAT-00000002" },
      context,
      "second",
    ).state,
  ).toBe("confirmed");
  expect(() =>
    schedulingRepository.confirm(
      { ...input, localTime: "17:00" },
      context,
      "outside",
    ),
  ).toThrow(/Outside/);
  expect(
    calendarStore
      .read()
      .sessions.find((item) => item.publicId === session.publicId)?.history,
  ).toHaveLength(2);
});

it("resolves a session's current scoped offering context without borrowing another clinic", () => {
  const session = calendarStore
    .read()
    .sessions.find((row) => row.facilityId === context.facilityId)!;
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "admin.sessionHistory",
    { session: session.publicId },
    display,
  )!;
  const before = structuredClone(calendarStore.read());
  const record = resolveWorkspaceRecord(nav, context);
  expect(record?.name).toContain(session.startsAt);
  expect(record?.name).toContain("General Consultation");
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.service_session).toEqual([
    calendarStore,
    setupStore,
    directoryStore,
  ]);
  const offering = setupStore
    .read()
    .offers.find((row) => row.publicId === session.offerId)!;
  directoryStore.write({
    ...directoryStore.read(),
    entries: directoryStore
      .read()
      .entries.map((row) =>
        row.publicId === offering.serviceId
          ? { ...row, name: "Current Consultation Name" }
          : row,
      ),
  });
  expect(resolveWorkspaceRecord(nav, context)?.name).toContain(
    "Current Consultation Name",
  );
  expect(calendarStore.read()).toEqual(before);
});

it("labels recorded session toggles from the preserved prior state without rewriting history", () => {
  const session = calendarStore
    .read()
    .sessions.find((row) => row.facilityId === context.facilityId)!;
  const bookings = structuredClone(schedulingStore.read());
  calendarRepository.setClosed(session.publicId, true, context);
  calendarRepository.setClosed(session.publicId, false, context);
  const saved = calendarStore
    .read()
    .sessions.find((row) => row.publicId === session.publicId)!;
  const changes = saved.history.slice(session.history.length);
  expect(changes.map((change) => change.closed)).toEqual([false, true]);
  expect(changes.map(sessionChangeLabel)).toEqual([
    "Closed For Bookings",
    "Reopened For Bookings",
  ]);
  expect(saved.closed).toBe(false);
  expect(schedulingStore.read()).toEqual(bookings);
});
