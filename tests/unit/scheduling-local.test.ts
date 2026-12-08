import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  schedulingRepository as repo,
  schedulingStore,
} from "../../apps/care/web/src/features/scheduling/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "reception",
};
const input = {
  patientId: "SVR-PAT-00000001",
  service: "General Consultation",
  clinicianId: "doctor",
  localDate: "2026-12-02",
  localTime: "10:30",
};
const initial = schedulingStore.read();
beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  });
  schedulingStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps contextual booking on the open patient and retries without a second booking", () => {
  const before = structuredClone(schedulingStore.read());
  expect(() =>
    repo.confirmForPatient("another-patient", input, context, "wrong-context"),
  ).toThrow(/Open Patient/);
  expect(schedulingStore.read()).toEqual(before);
  const saved = repo.confirmForPatient(
    input.patientId,
    input,
    context,
    "context-book",
  );
  expect(
    repo.confirmForPatient(input.patientId, input, context, "context-book"),
  ).toEqual(saved);
  expect(schedulingStore.read().appointments).toHaveLength(
    before.appointments.length + 1,
  );
});
it("records a contextual walk-in independently of an injected booking or patient and replays once", () => {
  const before = structuredClone(schedulingStore.read());
  const supplied = {
    clinicianId: "doctor",
    destination: input.service,
    patientId: "another-patient",
    appointmentId: "SVR-APT-00000001",
  };
  const saved = repo.arriveForPatient(
    input.patientId,
    supplied,
    context,
    "context-arrival",
  );
  expect(saved.patientId).toBe(input.patientId);
  expect(saved.entryRoute).toBe("walk_in");
  expect(saved.appointmentId).toBeUndefined();
  expect(
    repo.arriveForPatient(
      input.patientId,
      supplied,
      context,
      "context-arrival",
    ),
  ).toEqual(saved);
  expect(schedulingStore.read().appointments).toEqual(before.appointments);
  expect(schedulingStore.read().attendances).toHaveLength(
    before.attendances.length + 1,
  );
});
it("preserves contextual arrival state when the actor or clinic is unavailable", () => {
  const before = structuredClone(schedulingStore.read());
  for (const scope of [
    { ...context, actorId: "doctor" },
    { ...context, facilityId: "hospital", actorId: "administrator" },
  ]) {
    expect(() =>
      repo.arriveForPatient(
        input.patientId,
        { clinicianId: "doctor", destination: input.service },
        scope,
        "denied-arrival",
      ),
    ).toThrow();
    expect(schedulingStore.read()).toEqual(before);
  }
});
it("retains original booking times through reschedule/cancel and rejects stale changes", () => {
  const first = repo.confirm(input, context, "confirm");
  expect(repo.confirm(input, context, "confirm").publicId).toBe(first.publicId);
  const changed = repo.change(
    first.publicId,
    1,
    { ...input, localTime: "11:00" },
    "Patient Requested",
    context,
    "change",
  );
  expect(changed.localTime).toBe("11:00");
  expect(changed.changes[1]?.previous?.localTime).toBe("10:30");
  expect(() =>
    repo.change(first.publicId, 1, input, "", context, "stale"),
  ).toThrow(/Changed/);
  const cancelled = repo.change(
    first.publicId,
    2,
    undefined,
    "",
    context,
    "cancel",
  );
  expect(cancelled.state).toBe("cancelled");
  expect(() =>
    repo.arrive(
      {
        patientId: input.patientId,
        appointmentId: first.publicId,
        clinicianId: "doctor",
        destination: input.service,
      },
      context,
      "cancelled-checkin",
    ),
  ).toThrow(/Not Available/);
});
it("keeps check-in and routing separate and retry-safe without booking a walk-in", () => {
  const appointment = repo.confirm(input, context, "book");
  const checkin = {
    patientId: input.patientId,
    appointmentId: appointment.publicId,
    clinicianId: "doctor",
    destination: input.service,
  };
  const attendance = repo.arrive(checkin, context, "checkin");
  expect(attendance.routedAt).toBeUndefined();
  expect(repo.arrive(checkin, context, "checkin").publicId).toBe(
    attendance.publicId,
  );
  expect(repo.arrive(checkin, context, "another-click").publicId).toBe(
    attendance.publicId,
  );
  expect(() =>
    repo.change(appointment.publicId, 1, input, "", context, "late-edit"),
  ).toThrow(/No Longer/);
  const routed = repo.route(attendance.publicId, context);
  expect(repo.route(attendance.publicId, context).routedAt).toBe(
    routed.routedAt,
  );
  const walkin = repo.arrive(
    {
      patientId: input.patientId,
      clinicianId: "doctor",
      destination: input.service,
    },
    context,
    "walkin",
  );
  expect(walkin.entryRoute).toBe("walk_in");
  expect(walkin.appointmentId).toBeUndefined();
  expect(schedulingStore.read().appointments).toHaveLength(2);
  expect(schedulingStore.read().attendances).toHaveLength(2);
});
it("blocks wrong site/patient and simulated users without reception duty", () => {
  expect(() =>
    repo.confirm(input, { ...context, actorId: "doctor" }, "wrong-duty"),
  ).toThrow(/Not Available/);
  expect(() =>
    repo.confirm(
      input,
      { ...context, facilityId: "hospital", actorId: "administrator" },
      "wrong-patient",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    repo.confirm({ ...input, localTime: "25:90" }, context, "invalid-time"),
  ).toThrow();
});

it("keeps arrival timing distinct and resolves only the actual scoped patient in its record context", async () => {
  const { arrivalRows, arrivalState } =
    await import("../../apps/care/web/src/features/scheduling/arrival-presentation");
  const { patientStore } =
    await import("../../apps/care/web/src/features/patients/local-repository");
  const { pageRegistry } =
    await import("../../apps/care/web/src/config/navigation");
  const { displayCapabilities, enabledModules } =
    await import("../../apps/care/web/src/config/workspace");
  const { resolveWorkspaceRecord, recordContextSources } =
    await import("../../apps/care/web/src/features/workspace/record-context");
  const row = repo.arrive(
    {
      patientId: input.patientId,
      clinicianId: "doctor",
      destination: "General Consultation",
    },
    context,
    "arrival-context",
  );
  const reported = { ...row, reportedArrivalAt: "2026-12-02T04:00:00Z" };
  const patients = patientStore.read().patients;
  expect(arrivalRows([reported], patients, context)[0]).toMatchObject({
    patientName: "Asha Sharma",
    reportedArrivalAt: reported.reportedArrivalAt,
    recordedAt: row.recordedAt,
    stateLabel: "Routing Needed",
  });
  expect(
    arrivalRows([{ ...reported, patientId: "missing" }], patients, context),
  ).toEqual([]);
  expect(
    arrivalRows([reported], patients, { ...context, facilityId: "hospital" }),
  ).toEqual([]);
  expect(
    arrivalState({
      ...reported,
      routedAt: row.recordedAt,
      departedAt: row.recordedAt,
    }).label,
  ).toBe("Departed");
  const nav = pageRegistry.recordNavigation(
    "schedule.arrivalDetail",
    { attendance: row.publicId },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("Asha Sharma");
  expect(
    resolveWorkspaceRecord(nav, {
      ...context,
      actorId: "administrator",
      facilityId: "hospital",
    }),
  ).toBeNull();
  expect(recordContextSources.arrival).toEqual([schedulingStore, patientStore]);
});
