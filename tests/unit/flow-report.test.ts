import { expect, it } from "vitest";
import {
  buildFlowReport,
  flowCohortRows,
  flowSourceFingerprint,
  type FlowSources,
} from "../../apps/care/web/src/features/reports/flow-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { civilDateAtInstant } from "../../packages/platform/values/src/instant";
const scope = { organizationId: "savera", facilityId: "north" },
  range = { from: "2026-12-02", through: "2026-12-02" },
  generated = "2026-12-02T10:00:00Z";
function sources(): FlowSources {
  const person = structuredClone(
    patientStore
      .read()
      .patients.find(
        (row) =>
          row.organizationId === scope.organizationId &&
          row.facilityIds.includes(scope.facilityId),
      )!,
  );
  return {
    patients: [person],
    appointments: [
      {
        ...scope,
        publicId: "APT-A",
        patientId: person.publicId,
        service: "Consultation",
        clinicianId: "doctor",
        localDate: "2026-12-02",
        localTime: "09:00",
        timezone: "Asia/Kolkata",
        revision: 1,
        state: "confirmed",
        changes: [],
      },
    ],
    attendances: [
      {
        ...scope,
        publicId: "ATT-A",
        patientId: person.publicId,
        entryRoute: "walk_in",
        recordedAt: "2026-12-01T20:00:00Z",
        reportedArrivalAt: "2026-12-01T02:00:00Z",
        recordedBy: "reception",
        destination: "Consultation",
        clinicianId: "doctor",
      },
    ],
    consultations: [
      {
        ...scope,
        publicId: "CON-A",
        patientId: person.publicId,
        attendanceId: "ATT-A",
        clinicianId: "doctor",
        startedAt: "2026-12-02T04:00:00Z",
        notes: [],
      },
    ],
  };
}
it("uses the site's calendar date rather than operator timezone or UTC prefix", () => {
  expect(civilDateAtInstant("2026-12-01T20:00:00Z", "Asia/Kolkata")).toBe(
    "2026-12-02",
  );
  expect(civilDateAtInstant("2026-12-02T02:00:00Z", "America/New_York")).toBe(
    "2026-12-01",
  );
  expect(() => civilDateAtInstant("invalid", "Asia/Kolkata")).toThrow(
    /Invalid/,
  );
});
it("counts independent record cohorts without inventing no-shows or a conversion funnel", () => {
  const data = sources(),
    before = structuredClone(data);
  data.appointments.push({
    ...data.appointments[0]!,
    publicId: "APT-B",
    state: "cancelled",
  });
  const result = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  expect(flowCohortRows(result, "appointments")).toHaveLength(1);
  expect(flowCohortRows(result, "cancelled")).toHaveLength(1);
  expect(flowCohortRows(result, "arrivals")).toHaveLength(1);
  expect(flowCohortRows(result, "consultations")).toHaveLength(1);
  expect(flowCohortRows(result, "unsigned")).toHaveLength(0);
  expect(
    result.rows.find((row) => row.kind === "consultation")?.noteNotRecorded,
  ).toBe(true);
  expect(data.patients).toEqual(before.patients);
  expect(data.attendances).toEqual(before.attendances);
});
it("filters appointments by their scheduled date and attendance by recorded time, not reported arrival", () => {
  const data = sources();
  data.appointments[0]!.localDate = "2026-12-03";
  const report = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  expect(flowCohortRows(report, "appointments")).toEqual([]);
  expect(flowCohortRows(report, "arrivals")).toHaveLength(1);
});
it("uses only the current latest note and preserves no-note as a different condition", () => {
  const data = sources(),
    contact = data.consultations[0]!;
  contact.notes = [
    {
      publicId: "NOTE-A",
      version: 1,
      kind: "consultation",
      bodyText: "Earlier Note",
      authorId: "doctor",
      authoredAt: generated,
      attestation: { actorId: "doctor", at: generated },
    },
    {
      publicId: "NOTE-B",
      version: 2,
      kind: "addendum",
      bodyText: "Later Draft",
      authorId: "doctor",
      authoredAt: generated,
    },
  ];
  const report = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  expect(flowCohortRows(report, "unsigned")).toHaveLength(1);
  expect(
    report.rows.find((row) => row.kind === "consultation")?.stateText,
  ).toBe("Latest Note Unsigned");
  contact.notes[1]!.attestation = { actorId: "doctor", at: generated };
  expect(
    flowCohortRows(
      buildFlowReport(scope, range, "Asia/Kolkata", data, generated),
      "unsigned",
    ),
  ).toEqual([]);
  expect(flowCohortRows(report, "unsigned")).toHaveLength(1);
});
it("excludes other sites and unavailable patient links without leaking another patient's name", () => {
  const data = sources();
  data.appointments.push({
    ...data.appointments[0]!,
    publicId: "OTHER-SITE",
    facilityId: "hospital",
  });
  data.consultations[0]!.patientId = "another-private-person";
  const report = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  expect(report.excludedLinks).toBe(1);
  expect(report.rows.some((row) => row.sourceId === "OTHER-SITE")).toBe(false);
  expect(
    report.rows.some((row) => row.patientId === "another-private-person"),
  ).toBe(false);
});
it("marks changed scoped sources while retaining snapshot rows and ignores outside-site changes", () => {
  const data = sources(),
    report = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  data.appointments.push({
    ...data.appointments[0]!,
    publicId: "OTHER",
    facilityId: "hospital",
  });
  expect(flowSourceFingerprint(scope, data)).toBe(report.sourceFingerprint);
  data.appointments[0]!.state = "cancelled";
  expect(flowSourceFingerprint(scope, data)).not.toBe(report.sourceFingerprint);
  expect(flowCohortRows(report, "appointments")).toHaveLength(1);
});
it("rejects invalid ranges and timezone and keeps unusable metric dates out of totals", () => {
  const data = sources();
  expect(() =>
    buildFlowReport(
      scope,
      { from: "2026-12-03", through: "2026-12-02" },
      "Asia/Kolkata",
      data,
      generated,
    ),
  ).toThrow(/End Date/);
  expect(() =>
    buildFlowReport(scope, range, "invalid-zone", data, generated),
  ).toThrow();
  data.attendances[0]!.recordedAt = "unknown";
  const report = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  expect(report.invalidDates).toBe(1);
  expect(flowCohortRows(report, "arrivals")).toEqual([]);
});
it("does not invalidate unchanged patient-flow results for observation corrections or draft-body changes", () => {
  const data = sources();
  data.consultations[0]!.notes = [
    {
      publicId: "NOTE-A",
      version: 1,
      kind: "consultation",
      bodyText: "Initial narrative",
      authorId: "doctor",
      authoredAt: generated,
    },
  ];
  const before = buildFlowReport(scope, range, "Asia/Kolkata", data, generated);
  data.consultations[0]!.observations = [
    {
      publicId: "OBS-A",
      versions: [
        {
          label: "Source observation",
          valueKind: "text",
          valueText: "Unknown-unit source value",
          sourceName: "Prior sheet",
          sourceTimingText: "Original time unknown",
          evidence: "Supplied source",
          version: 1,
          recordedAt: generated,
          recordedBy: "doctor",
        },
      ],
    },
  ];
  const observation = data.consultations[0]!.observations![0]!;
  observation.versions.push({
    ...observation.versions[0]!,
    version: 2,
    valueKind: "text",
    valueText: "Corrected source text",
    correctionReason: "Source transcription corrected",
  });
  data.consultations[0]!.notes[0]!.bodyText =
    "Changed draft narrative, still unsigned";
  expect(
    buildFlowReport(scope, range, "Asia/Kolkata", data, generated).rows,
  ).toEqual(before.rows);
  expect(flowSourceFingerprint(scope, data)).toBe(before.sourceFingerprint);
  data.consultations[0]!.notes[0]!.attestation = {
    actorId: "doctor",
    at: generated,
  };
  expect(flowSourceFingerprint(scope, data)).not.toBe(before.sourceFingerprint);
  const signed = flowSourceFingerprint(scope, data);
  data.consultations[0]!.patientId = "missing-patient";
  expect(flowSourceFingerprint(scope, data)).not.toBe(signed);
});
