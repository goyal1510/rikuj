import { expect, it } from "vitest";
import { recordedChanges } from "../../apps/care/web/src/features/setup/change-audit-projection";
import { directoryStore } from "../../apps/care/web/src/features/directories/local-repository";
import { tariffStore } from "../../apps/care/web/src/features/setup/tariff-repository";
import { calendarStore } from "../../apps/care/web/src/features/setup/calendar-repository";
import { setupStore } from "../../apps/care/web/src/features/setup/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
function fixture() {
  return structuredClone({
    directory: directoryStore.read().entries,
    tariffs: tariffStore.read().tariffs,
    sessions: calendarStore.read().sessions,
    offers: setupStore.read().offers,
    appointments: schedulingStore.read().appointments,
    patients: patientStore.read().patients,
  });
}
it("links rate events to their own saved versions after the tariff is revised", () => {
  const input = fixture(),
    tariff = input.tariffs.find((row) => row.facilityId === "north")!,
    original = tariff.versions[0]!;
  tariff.versions.push({
    ...original,
    publicId: "new-version",
    version: 2,
    name: "Revised Consultation Tariff",
    state: "draft",
    recordedAt: "2026-12-04T05:00:00Z",
  });
  const rows = recordedChanges(input, context).filter(
    (row) => row.area === "Rates",
  );
  expect(rows.find((row) => row.id === original.publicId)).toMatchObject({
    recordName: original.name,
    href: `/administration/rates/${tariff.publicId}/versions/1`,
  });
  expect(rows.find((row) => row.id === "new-version")).toMatchObject({
    recordName: "Revised Consultation Tariff",
    href: `/administration/rates/${tariff.publicId}/versions/2`,
  });
  expect(
    recordedChanges(input, { ...context, facilityId: "hospital" }).some(
      (row) => row.id === "new-version",
    ),
  ).toBe(false);
});
it("requires the actual scoped patient and preserves separate close/reopen changes without rewriting source data", () => {
  const input = fixture(),
    session = input.sessions.find((row) => row.facilityId === "north")!;
  session.history = [
    { at: "2026-12-03T04:00:00Z", actorId: "administrator", closed: false },
    { at: "2026-12-03T05:00:00Z", actorId: "administrator", closed: true },
  ];
  const patient = input.patients.find((row) =>
    row.facilityIds.includes("north"),
  )!;
  input.appointments.push({
    publicId: "appointment-check",
    organizationId: "savera",
    facilityId: "north",
    timezone: "Asia/Kolkata",
    revision: 1,
    state: "confirmed",
    patientId: patient.publicId,
    service: "Review",
    clinicianId: "doctor",
    localDate: "2026-12-04",
    localTime: "12:00",
    changes: [
      { at: "2026-12-04T06:30:00Z", actorId: "reception", kind: "confirmed" },
    ],
  });
  const before = structuredClone(input),
    rows = recordedChanges(input, context);
  expect(
    rows.find((row) => row.id === "appointment-check/0")?.recordName,
  ).toContain(patient.recordedName);
  expect(rows.find((row) => row.id === `${session.publicId}/0`)?.action).toBe(
    "Closed For Bookings",
  );
  expect(rows.find((row) => row.id === `${session.publicId}/1`)?.action).toBe(
    "Reopened For Bookings",
  );
  expect(input).toEqual(before);
  input.patients = input.patients.filter(
    (row) => row.publicId !== patient.publicId,
  );
  expect(
    recordedChanges(input, context).some(
      (row) => row.id === "appointment-check/0",
    ),
  ).toBe(false);
});

it("uses actual recording actors and exact clinical sources without exposing clinical content", () => {
  const input = fixture(),
    patient = input.patients.find((row) => row.facilityIds.includes("north"))!;
  const fact = {
    recordedAt: "2026-12-08T10:00:00.123456Z",
    recordedBy: "reception",
  };
  const consultation = {
    ...context,
    publicId: "CLINICAL",
    patientId: patient.publicId,
    attendanceId: "ARRIVAL",
    clinicianId: "doctor",
    startedAt: "2026-12-02T04:00:00Z",
    notes: [
      {
        publicId: "NOTE",
        version: 1,
        kind: "consultation" as const,
        authorId: "doctor",
        authoredAt: "2026-12-01T04:00:00Z",
        bodyText: "Private clinical narrative",
        ...fact,
        attestation: {
          actorId: "doctor",
          at: "2026-12-01T05:00:00Z",
          recordedAt: "2026-12-08T10:00:00.123457Z",
          recordedBy: "administrator",
        },
      },
    ],
    observations: [
      {
        publicId: "OBS",
        versions: [
          {
            ...fact,
            label: "Private observation label",
            valueKind: "text" as const,
            valueText: "Private clinical value",
            sourceName: "Private source",
            sourceTimingText: "Yesterday",
            evidence: "Private evidence",
            version: 1,
          },
        ],
      },
    ],
    historyStatements: [
      {
        publicId: "HISTORY",
        category: "allergy" as const,
        versions: [
          {
            ...fact,
            category: "allergy" as const,
            knowledgeState: "reported" as const,
            substanceText: "Private substance",
            reactionText: "Private reaction",
            statementText: "Private statement",
            sourceName: "Private source",
            sourceTimingText: "Yesterday",
            evidence: "Private evidence",
            version: 1,
          },
        ],
      },
    ],
    medicineReviews: [],
  };
  const before = structuredClone(consultation),
    rows = recordedChanges(
      { ...input, consultations: [consultation] },
      context,
    ).filter((row) => row.area === "Clinical");
  expect(rows).toHaveLength(4);
  expect(
    rows.find((row) => row.action.startsWith("Note Recorded")),
  ).toMatchObject({
    actorId: "reception",
    at: fact.recordedAt,
    href: "/clinical/consultations/CLINICAL/notes/NOTE",
  });
  expect(rows.find((row) => row.action.startsWith("Signature"))).toMatchObject({
    actorId: "administrator",
    at: "2026-12-08T10:00:00.123457Z",
  });
  expect(rows[0]!.action).toMatch(/Signature/);
  expect(
    rows.some(
      (row) =>
        row.href ===
        "/clinical/consultations/CLINICAL/observations/OBS/versions/1",
    ),
  ).toBe(true);
  expect(
    rows.some(
      (row) =>
        row.href ===
        "/clinical/consultations/CLINICAL/history/HISTORY/versions/1",
    ),
  ).toBe(true);
  expect(JSON.stringify(rows)).not.toContain("Private");
  expect(consultation).toEqual(before);
  const legacy = {
    ...consultation,
    notes: consultation.notes.map(
      ({ recordedAt, recordedBy, attestation, ...note }) => ({
        ...note,
        attestation: { actorId: attestation.actorId, at: attestation.at },
      }),
    ),
    observations: [],
    historyStatements: [],
  };
  expect(
    recordedChanges({ ...input, consultations: [legacy] }, context).filter(
      (row) => row.area === "Clinical",
    ),
  ).toEqual([]);
  for (const denied of [
    { ...context, facilityId: "hospital" },
    { ...context, actorId: "reception" },
    { ...context, actorId: "unknown" },
  ])
    expect(
      recordedChanges(
        { ...input, consultations: [consultation] },
        denied,
      ).filter((row) => row.area === "Clinical"),
    ).toEqual([]);
  expect(
    recordedChanges(
      { ...input, patients: [], consultations: [consultation] },
      context,
    ).filter((row) => row.area === "Clinical"),
  ).toEqual([]);
  const invalid = {
    ...consultation,
    notes: [],
    historyStatements: [],
    observations: [
      {
        publicId: "BAD",
        versions: [
          {
            ...consultation.observations[0]!.versions[0]!,
            recordedAt: "2026-12-08",
          },
        ],
      },
    ],
  };
  expect(
    recordedChanges({ ...input, consultations: [invalid] }, context).filter(
      (row) => row.area === "Clinical",
    ),
  ).toEqual([]);
});
