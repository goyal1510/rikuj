import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import {
  appointmentRequestStore,
  appointmentRequestRepository,
} from "../../apps/care/web/src/features/scheduling/request-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("north"),
  };
const initial = structuredClone(schedulingStore.read());
beforeEach(() => {
  const map = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
  });
  schedulingStore.write(structuredClone(initial));
  appointmentRequestStore.write({
    version: 1,
    next: 1,
    rows: [],
    receipts: {},
  });
});
afterEach(() => vi.unstubAllGlobals());
const request = () =>
  appointmentRequestRepository.record(
    {
      patientId: "SVR-PAT-00000001",
      requestedService: "Requested Review",
      timingPreference: "Next week, exact time not agreed",
      bookerContext: "Relative calling",
      contactPurpose: "Appointment callback only",
      sourceContext: "Telephone request",
    },
    context,
    "request",
  );
it("keeps patient booking and walk-in actions inside the patient context with reception-only capture", () => {
  for (const key of ["patient.appointmentNew", "patient.walkIn"] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { patient: "SVR-PAT-00000001" },
      display,
    )!;
    expect(nav).toBeDefined();
    expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toContain(
      "Asha Sharma",
    );
    expect(nav.sections.find((row) => row.active)?.key).toBe(
      key === "patient.walkIn" ? "patient.arrivals" : "patient.appointments",
    );
    expect(
      pageRegistry.isVisible(key, {
        capabilities: displayCapabilities("doctor"),
        modules: enabledModules("north"),
      }),
    ).toBe(false);
    expect(
      pageRegistry.isVisible(key, { ...display, modules: new Set() }),
    ).toBe(false);
  }
});
it("keeps canonical appointment and request URLs distinct from their former detail links", () => {
  expect(
    pageRegistry.build("schedule.detail", { appointment: "SVR-APT-00000001" }),
  ).toBe("/appointments/SVR-APT-00000001");
  expect(pageRegistry.match("/appointments/SVR-APT-00000001/detail")?.key).toBe(
    "schedule.legacyDetail",
  );
  const r = request();
  expect(pageRegistry.build("schedule.request", { request: r.publicId })).toBe(
    "/appointments/requests/" + r.publicId,
  );
  expect(
    pageRegistry.match("/appointments/requests/" + r.publicId + "/detail")?.key,
  ).toBe("schedule.requestLegacy");
});
it("gives booking history and actual arrival separate contextual sections without checking in a patient", () => {
  const before = structuredClone(schedulingStore.read());
  const nav = pageRegistry.recordNavigation(
    "schedule.detailArrival",
    { appointment: "SVR-APT-00000001" },
    display,
  )!;
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Booking History",
    "Arrival",
  ]);
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "schedule.detailArrival",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Appointments > Asha Sharma > Arrival",
  );
  expect(schedulingStore.read()).toEqual(before);
  expect(recordContextSources.appointment).toContain(schedulingStore);
});
it("keeps an arrangement action within its request and hides update commands from the read-only doctor", () => {
  const row = request();
  const nav = pageRegistry.recordNavigation(
    "schedule.requestArrange",
    { request: row.publicId },
    display,
  )!;
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Request History",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Appointment Requests > Asha Sharma > Arrange Appointment",
  );
  const doctor = {
    capabilities: displayCapabilities("doctor"),
    modules: enabledModules("north"),
  };
  expect(
    pageRegistry.recordNavigation(
      "schedule.requestActivity",
      { request: row.publicId },
      doctor,
    ),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation(
      "schedule.requestHistory",
      { request: row.publicId },
      doctor,
    ),
  ).toBeDefined();
});
it("never retains a patient name after a missing appointment/request or changed clinic", () => {
  const row = request();
  const nav = pageRegistry.recordNavigation(
    "schedule.request",
    { request: row.publicId },
    display,
  )!;
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  const appointment = pageRegistry.recordNavigation(
    "schedule.detail",
    { appointment: "SVR-APT-00000001" },
    display,
  )!;
  expect(
    resolveWorkspaceRecord(appointment, { ...context, facilityId: "hospital" }),
  ).toBeNull();
});
