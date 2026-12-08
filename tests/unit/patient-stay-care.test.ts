import { expect, it } from "vitest";
import { buildReviewData } from "../../apps/care/web/src/features/review-data";
import { patientStayCareRows } from "../../apps/care/web/src/features/hospital/patient-care-projection";
import { hospitalStateTone } from "../../apps/care/web/src/features/hospital/presentation";
const examples = buildReviewData(),
  context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "administrator",
  };
function fixture() {
  const cases = structuredClone(examples.hospitalStore.cases),
    patients = structuredClone(examples.patientStore.patients);
  const source = cases.find((row) => row.admission && !row.departure)!;
  return { cases, patients, source };
}
it("projects only the actual patient's admitted stays and source-record counts without copying clinical bodies", () => {
  const { cases, patients, source } = fixture();
  source.careNotes = [
    {
      id: "note",
      bodyText: "Private clinical body",
      sourceAuthor: "Source author",
      sourceTimingText: "Unknown source time",
      sourceContext: "Private evidence",
      recordedAt: "2026-12-08T12:00:00Z",
      recordedBy: "nurse",
    },
  ];
  source.observations = [
    {
      publicId: "OBS",
      versions: [
        {
          label: "Private finding",
          valueKind: "text",
          valueText: "Private finding text",
          sourceName: "Source",
          sourceTimingText: "Unknown",
          evidence: "Private evidence",
          version: 1,
          recordedAt: "2026-12-08T12:00:00Z",
          recordedBy: "nurse",
        },
      ],
    },
  ];
  source.assessments = [
    {
      publicId: "ASSESSMENT",
      versions: [
        {
          assessmentText: "Private assessment",
          certaintyText: "Provisional",
          authorName: "Source doctor",
          sourceName: "Source",
          sourceTimingText: "Unknown",
          evidence: "Private evidence",
          observations: [],
          version: 1,
          recordedAt: "2026-12-08T12:00:00Z",
          recordedBy: "doctor",
        },
      ],
    },
  ];
  const before = structuredClone({ cases, patients }),
    rows = patientStayCareRows(cases, patients, source.patientId, context),
    row = rows.find((row) => row.publicId === source.publicId)!;
  expect(row).toMatchObject({
    admissionAt: source.admission!.at,
    state: "Admitted",
    observations: 1,
    assessments: 1,
    noteEntries: 1,
  });
  expect(JSON.stringify(rows)).not.toContain("Private");
  expect({ cases, patients }).toEqual(before);
  source.observations[0]!.versions.push({
    ...source.observations[0]!.versions[0]!,
    version: 2,
    correctionReason: "Correction",
  });
  expect(
    patientStayCareRows(cases, patients, source.patientId, context).find(
      (row) => row.publicId === source.publicId,
    )!.observations,
  ).toBe(1);
});
it("denies missing parent/page authority, wrong clinic/business/patient and unknown account without relying on capability fallback", () => {
  const { cases, patients, source } = fixture();
  for (const denied of [
    { ...context, actorId: "unknown" },
    { ...context, actorId: "reception" },
    { ...context, actorId: "nurse" },
    { ...context, facilityId: "north" },
    { ...context, organizationId: "riverbend" },
  ])
    expect(
      patientStayCareRows(cases, patients, source.patientId, denied),
    ).toEqual([]);
  expect(patientStayCareRows(cases, [], source.patientId, context)).toEqual([]);
  expect(
    patientStayCareRows(cases, patients, "missing-patient", context),
  ).toEqual([]);
  const knownOther = patients.find(
    (row) =>
      row.organizationId === context.organizationId &&
      row.facilityIds.includes("hospital") &&
      row.publicId !== source.patientId,
  )!;
  expect(
    patientStayCareRows(
      [{ ...source, patientId: knownOther.publicId }],
      patients,
      source.patientId,
      context,
    ),
  ).toEqual([]);
  expect(
    patientStayCareRows(
      [{ ...source, facilityId: "north" }],
      patients,
      source.patientId,
      context,
    ),
  ).toEqual([]);
  expect(
    patientStayCareRows(cases, patients, source.patientId, {
      ...context,
      actorId: "doctor",
    }).length,
  ).toBeGreaterThan(0);
});
it("keeps departed care visible, excludes recommendations and preserves unknown timing without fabricating a date", () => {
  const { patients, source } = fixture(),
    unknown = {
      ...structuredClone(source),
      publicId: "UNKNOWN",
      admission: { at: "Source time not provided", actorId: "administrator" },
    },
    departed = {
      ...structuredClone(source),
      publicId: "DEPARTED",
      admission: { at: "2026-12-07T10:00:00+05:30", actorId: "administrator" },
      departure: { at: "2026-12-08T10:00:00Z", actorId: "administrator" },
    },
    later = {
      ...structuredClone(source),
      publicId: "LATER",
      admission: { at: "2026-12-07T05:00:00Z", actorId: "administrator" },
    },
    recommendation = {
      ...structuredClone(source),
      publicId: "PENDING",
      admission: undefined,
    };
  const rows = patientStayCareRows(
    [unknown, departed, later, recommendation],
    patients,
    source.patientId,
    context,
  );
  expect(rows.map((row) => row.publicId)).toEqual([
    "LATER",
    "DEPARTED",
    "UNKNOWN",
  ]);
  expect(rows[1]!.state).toBe("Departed");
  expect(rows[2]!.admissionAt).toBeUndefined();
  expect(unknown.admission.at).toBe("Source time not provided");
  expect(hospitalStateTone("Admitted")).toBe("success");
  expect(hospitalStateTone("Departed")).toBe("neutral");
});
