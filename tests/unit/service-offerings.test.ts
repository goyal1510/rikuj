import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import { offeringChoices } from "../../apps/care/web/src/features/setup/offering-choice-labels";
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
  setupStore,
  setupRepository,
  offeredServices,
} from "../../apps/care/web/src/features/setup/local-repository";
import {
  directoryStore,
  directoryRepository,
} from "../../apps/care/web/src/features/directories/local-repository";
import {
  schedulingStore,
  schedulingRepository,
} from "../../apps/care/web/src/features/scheduling/local-repository";
import { calendarStore } from "../../apps/care/web/src/features/setup/calendar-repository";
import { directoryInput } from "../../packages/contracts/care/src/directory-view";
const admin = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
it("distinguishes repeated offering names by effective date without changing their saved service labels or exposing references", () => {
  const offers = [
    {
      publicId: "offer-original",
      serviceName: "General Consultation",
      effectiveFrom: "2026-12-01",
    },
    {
      publicId: "offer-later",
      serviceName: "General Consultation",
      effectiveFrom: "2026-12-04",
    },
    {
      publicId: "offer-dental",
      serviceName: "Dental Consultation",
      effectiveFrom: "2026-12-01",
    },
  ];
  const before = structuredClone(offers),
    options = offeringChoices(offers);
  expect(options.map((option) => option.label)).toEqual([
    "General Consultation · From 01 Dec 2026",
    "General Consultation · From 04 Dec 2026",
    "Dental Consultation",
  ]);
  expect(options.map((option) => option.value)).toEqual(
    offers.map((offer) => offer.publicId),
  );
  expect(new Set(options.map((option) => option.label)).size).toBe(3);
  expect(options.every((option) => !option.label.includes("offer-"))).toBe(
    true,
  );
  expect(offers).toEqual(before);
});
const initial = [
  setupStore.read(),
  directoryStore.read(),
  schedulingStore.read(),
  calendarStore.read(),
] as const;
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  setupStore.write(structuredClone(initial[0]));
  directoryStore.write(structuredClone(initial[1]));
  schedulingStore.write(structuredClone(initial[2]));
  calendarStore.write(structuredClone(initial[3]));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps catalogue definitions separate from bookable offerings and respects effective dates", () => {
  const service = directoryRepository.create(
    {
      kind: "services",
      name: "Extended Review",
      serviceType: "Consultation",
      status: "active",
      effectiveFrom: "2026-12-05",
    },
    admin,
    "service",
  );
  expect(
    offeredServices(admin, "2026-12-06").some(
      (item) => item.serviceId === service.publicId,
    ),
  ).toBe(false);
  const offer = setupRepository.offer(
    {
      serviceId: service.publicId,
      clinicianId: "doctor",
      effectiveFrom: "2026-12-03",
    },
    admin,
  );
  expect(
    offeredServices(admin, "2026-12-04").some(
      (item) => item.publicId === offer.publicId,
    ),
  ).toBe(false);
  expect(
    offeredServices(admin, "2026-12-05").some(
      (item) => item.publicId === offer.publicId,
    ),
  ).toBe(true);
  expect(
    setupRepository.offer(
      {
        serviceId: service.publicId,
        clinicianId: "doctor",
        effectiveFrom: "2026-12-03",
      },
      admin,
    ).publicId,
  ).toBe(offer.publicId);
  expect(() =>
    setupRepository.offer(
      {
        serviceId: service.publicId,
        clinicianId: "doctor",
        effectiveFrom: "2026-12-03",
      },
      { ...admin, facilityId: "hospital" },
    ),
  ).toThrow(/Active Service/);
});
it("preserves agreed appointment text when a catalogue changes and blocks new use of a disabled offering", () => {
  const offer = offeredServices(admin, "2026-12-02")[0]!;
  const input = {
    patientId: "SVR-PAT-00000001",
    service: "Caller Supplied Wrong Label",
    serviceOfferId: offer.publicId,
    serviceSessionId: calendarStore
      .read()
      .sessions.find((session) => session.offerId === offer.publicId)!.publicId,
    clinicianId: "doctor",
    localDate: "2026-12-02",
    localTime: "12:00",
  };
  const appointment = schedulingRepository.confirm(input, admin, "booking");
  expect(appointment.service).toBe("General Consultation");
  const service = directoryRepository.get("services", offer.serviceId, admin)!;
  directoryRepository.update(
    "services",
    service.publicId,
    { ...directoryInput(service), name: "New Catalogue Name" },
    service.revision,
    admin,
  );
  expect(
    schedulingStore
      .read()
      .appointments.find((item) => item.publicId === appointment.publicId)
      ?.service,
  ).toBe("General Consultation");
  const changed = schedulingRepository.change(
    appointment.publicId,
    1,
    { ...input, service: "New Catalogue Name", localTime: "12:30" },
    "",
    admin,
    "reschedule",
  );
  expect(changed.service).toBe("General Consultation");
  setupRepository.setActive(offer.publicId, false, admin);
  expect(schedulingRepository.confirm(input, admin, "booking").publicId).toBe(
    appointment.publicId,
  );
  expect(() =>
    schedulingRepository.confirm(input, admin, "new-disabled"),
  ).toThrow(/No Longer Available/);
  expect(
    schedulingStore
      .read()
      .appointments.find((item) => item.publicId === appointment.publicId)
      ?.state,
  ).toBe("confirmed");
});

it("resolves current offering names only in their own clinic and keeps linked sessions independent", () => {
  const row = setupStore
    .read()
    .offers.find((row) => row.facilityId === admin.facilityId)!;
  const display = {
    capabilities: displayCapabilities(admin.actorId),
    modules: enabledModules(admin.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "admin.serviceOfferSessions",
    { offering: row.publicId },
    display,
  )!;
  const sessions = structuredClone(calendarStore.read()),
    bookings = structuredClone(schedulingStore.read());
  expect(resolveWorkspaceRecord(nav, admin)?.name).toBe(
    "General Consultation · Dr Nandini Rao · From 01 Dec 2026",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...admin, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.service_offering).toEqual([
    setupStore,
    directoryStore,
  ]);
  setupRepository.setActive(row.publicId, false, admin);
  expect(resolveWorkspaceRecord(nav, admin)?.name).toBe(
    "General Consultation · Dr Nandini Rao · From 01 Dec 2026",
  );
  expect(calendarStore.read()).toEqual(sessions);
  expect(schedulingStore.read()).toEqual(bookings);
});
