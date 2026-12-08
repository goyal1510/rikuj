import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  assessmentSchema,
  type AssessmentInput,
} from "../../packages/contracts/care/src/clinical-assessment-view";
import {
  clinicalRepository as repo,
  clinicalStore,
} from "../../apps/care/web/src/features/clinical/local-repository";
import {
  schedulingRepository,
  schedulingStore,
} from "../../apps/care/web/src/features/scheduling/local-repository";
import { selectClinicalSource } from "../../apps/care/web/src/features/clinical/clinical-source-selection";
import { clinicalRecordedChanges } from "../../apps/care/web/src/features/setup/clinical-change-rows";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const reception = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "reception",
  },
  doctor = { ...reception, actorId: "doctor" };
const initial = structuredClone(clinicalStore.read()),
  schedules = structuredClone(schedulingStore.read());
const opinion: AssessmentInput = {
  assessmentText:
    "Source assessment remains uncertain; further review documented",
  certaintyText: "Provisional as documented",
  authorName: "Source clinician",
  sourceName: "Supplied consultation record",
  sourceTimingText: "Source date not supplied",
  evidence: "Assessment text supplied manually",
  observationRefs: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  clinicalStore.write(structuredClone(initial));
  schedulingStore.write(structuredClone(schedules));
});
afterEach(() => vi.unstubAllGlobals());
function contact(key = "arrival") {
  const arrival = schedulingRepository.arrive(
    {
      patientId: "SVR-PAT-00000001",
      clinicianId: "doctor",
      destination: "General Consultation",
    },
    reception,
    key,
  );
  schedulingRepository.route(arrival.publicId, reception);
  return repo.start(arrival.publicId, doctor);
}
function observed(id: string) {
  return repo.recordObservation(
    id,
    {
      label: "Source reading",
      valueKind: "text",
      valueText: "Supplied observation; unit unspecified",
      sourceName: "Earlier note",
      sourceTimingText: "Source date unknown",
      evidence: "Original source line",
    },
    0,
    doctor,
    "observation",
  );
}
it("records an attributed assessment without requiring a finding or code, separate from a signed note and retry-safe", () => {
  const c = contact();
  const note = repo.save(
    c.publicId,
    { kind: "consultation", bodyText: "Original narrative" },
    0,
    doctor,
    "note",
  );
  repo.sign(c.publicId, note.publicId, doctor, "sign");
  const before = structuredClone(clinicalStore.read().consultations[0]!.notes);
  const saved = repo.recordAssessment(
    c.publicId,
    opinion,
    0,
    doctor,
    "assessment",
  );
  const { observationRefs: _refs, ...fields } = opinion;
  expect(saved.versions[0]).toMatchObject({
    ...fields,
    observations: [],
    version: 1,
    recordedBy: "doctor",
  });
  expect(saved.versions[0]!.authorName).not.toBe(saved.versions[0]!.recordedBy);
  const state = structuredClone(clinicalStore.read());
  expect(
    repo.recordAssessment(c.publicId, opinion, 0, doctor, "assessment"),
  ).toEqual(saved);
  expect(clinicalStore.read()).toEqual(state);
  expect(clinicalStore.read().consultations[0]!.notes).toEqual(before);
  expect(() =>
    repo.recordAssessment(
      c.publicId,
      { ...opinion, assessmentText: "Different opinion" },
      0,
      doctor,
      "assessment",
    ),
  ).toThrow(/Different Changes/);
});
it("keeps exact supporting observations and original opinion after later observation changes, rejects stale selection", () => {
  const c = contact(),
    observation = observed(c.publicId),
    input = {
      ...opinion,
      observationRefs: [
        {
          observationId: observation.publicId,
          version: 1,
          expectedCurrentVersion: 1,
        },
      ],
      associationBasis: "Clinician explicitly linked the supplied finding",
    };
  const first = repo.recordAssessment(
    c.publicId,
    input,
    0,
    doctor,
    "assessment",
  );
  const version = observation.versions[0]!;
  const {
    version: _v,
    recordedAt: _at,
    recordedBy: _by,
    ...observationInput
  } = version;
  repo.recordObservation(
    c.publicId,
    {
      ...observationInput,
      valueKind: "text",
      valueText: "Source clarified; unit still unknown",
    },
    1,
    doctor,
    "obs-fix",
    { observationId: observation.publicId, reason: "Source clarification" },
  );
  expect(
    clinicalStore.read().consultations[0]!.assessments![0]!.versions[0],
  ).toEqual(first.versions[0]);
  const state = structuredClone(clinicalStore.read());
  expect(() =>
    repo.recordAssessment(c.publicId, input, 1, doctor, "stale-source", {
      assessmentId: first.publicId,
      reason: "Further assessment",
    }),
  ).toThrow(/Observation Changed/);
  expect(clinicalStore.read()).toEqual(state);
  const historical = repo.recordAssessment(
    c.publicId,
    {
      ...input,
      observationRefs: [
        {
          observationId: observation.publicId,
          version: 1,
          expectedCurrentVersion: 2,
        },
      ],
    },
    1,
    doctor,
    "retain-old-source",
    {
      assessmentId: first.publicId,
      reason: "Explicitly retaining the earlier observed finding",
    },
  );
  expect(historical.versions[1]!.observations[0]!.version.version).toBe(1);
  const second = repo.recordAssessment(
    c.publicId,
    {
      ...input,
      certaintyText: "Still provisional",
      observationRefs: [
        {
          observationId: observation.publicId,
          version: 2,
          expectedCurrentVersion: 2,
        },
      ],
    },
    2,
    doctor,
    "update",
    {
      assessmentId: first.publicId,
      reason: "Further assessment after source clarification",
    },
  );
  expect(second.versions).toHaveLength(3);
  expect(second.versions[0]).toEqual(first.versions[0]);
  expect(second.versions[2]!.observations[0]!.version.version).toBe(2);
  const current = clinicalStore.read().consultations[0]!;
  expect(
    selectClinicalSource(current, "assessment", first.publicId, "1"),
  ).toMatchObject({
    hasLaterVersion: true,
    value: {
      certaintyText: opinion.certaintyText,
      observations: [{ version: { version: 1 } }],
    },
  });
  for (const invalid of [undefined, "0", "01", "4", "9007199254740993"])
    expect(
      selectClinicalSource(current, "assessment", first.publicId, invalid),
    ).toBeUndefined();
  expect(
    selectClinicalSource(
      { ...current, assessments: [] },
      "assessment",
      first.publicId,
      "1",
    ),
  ).toBeUndefined();
});
it("rejects stale assessment changes, missing reasons, wrong staff/site/source and cross-operation replay without mutation", () => {
  const c = contact(),
    saved = repo.recordAssessment(c.publicId, opinion, 0, doctor, "assessment"),
    correction = {
      assessmentId: saved.publicId,
      reason: "Source clarification",
    };
  repo.recordAssessment(
    c.publicId,
    { ...opinion, assessmentText: "Revised source opinion" },
    1,
    doctor,
    "update",
    correction,
  );
  const other = contact("other-arrival"),
    foreignObservation = observed(other.publicId);
  const state = structuredClone(clinicalStore.read());
  expect(() =>
    repo.recordAssessment(c.publicId, opinion, 1, doctor, "stale", correction),
  ).toThrow(/Assessment Changed/);
  expect(() =>
    repo.recordAssessment(c.publicId, opinion, 2, doctor, "blank", {
      ...correction,
      reason: " ",
    }),
  ).toThrow();
  for (const context of [
    reception,
    { ...doctor, facilityId: "hospital" },
    { ...doctor, organizationId: "riverbend" },
    { ...doctor, actorId: "unknown" },
  ])
    expect(() =>
      repo.recordAssessment(
        c.publicId,
        opinion,
        2,
        context,
        "foreign",
        correction,
      ),
    ).toThrow();
  expect(() =>
    repo.recordAssessment(
      c.publicId,
      {
        ...opinion,
        observationRefs: [
          {
            observationId: foreignObservation.publicId,
            version: 1,
            expectedCurrentVersion: 1,
          },
        ],
        associationBasis: "Supplied link",
      },
      0,
      doctor,
      "foreign-observation",
    ),
  ).toThrow(/Unavailable/);
  expect(() =>
    repo.recordAssessment(c.publicId, opinion, 0, doctor, "missing", {
      assessmentId: "other",
      reason: "Source clarification",
    }),
  ).toThrow(/Unavailable/);
  expect(() =>
    repo.save(
      c.publicId,
      { kind: "consultation", bodyText: "Other payload" },
      0,
      doctor,
      "assessment",
    ),
  ).toThrow(/Different Changes/);
  expect(clinicalStore.read()).toEqual(state);
});
it("requires documented certainty and source, paired optional codes and an intentional unique observation relationship", () => {
  expect(assessmentSchema.safeParse(opinion).success).toBe(true);
  for (const changed of [
    { certaintyText: " " },
    { assessmentText: " " },
    { sourceName: " " },
    { authorName: " " },
    { diagnosisCode: "A" },
    { diagnosisCodeSystem: "Local source" },
    { diagnosisCodeVersion: "v1" },
    {
      observationRefs: [
        { observationId: "OBS", version: 1, expectedCurrentVersion: 1 },
      ],
    },
    {
      observationRefs: [
        { observationId: "OBS", version: 1, expectedCurrentVersion: 2 },
        { observationId: "OBS", version: 2, expectedCurrentVersion: 2 },
      ],
      associationBasis: "Duplicate source",
    },
  ])
    expect(assessmentSchema.safeParse({ ...opinion, ...changed }).success).toBe(
      false,
    );
  expect(
    assessmentSchema.safeParse({
      ...opinion,
      diagnosisCode: "A",
      diagnosisCodeSystem: "Supplied local classification",
      diagnosisCodeVersion: "Source edition",
    }).success,
  ).toBe(true);
});
it("projects assessment changes without narrative/code/author disclosure and rejects ambiguous version identity", () => {
  const c = contact(),
    saved = repo.recordAssessment(
      c.publicId,
      {
        ...opinion,
        diagnosisCode: "private-code",
        diagnosisCodeSystem: "private-system",
      },
      0,
      doctor,
      "assessment",
    );
  const current = clinicalStore.read().consultations[0]!;
  const rows = clinicalRecordedChanges(
    [current],
    patientStore.read().patients,
    { ...doctor, actorId: "administrator" },
  ).filter((row) => row.action.startsWith("Assessment"));
  expect(rows).toHaveLength(1);
  expect(rows[0]!.href).toBe(
    `/clinical/consultations/${c.publicId}/assessments/${saved.publicId}/versions/1`,
  );
  expect(JSON.stringify(rows)).not.toContain(opinion.assessmentText);
  expect(JSON.stringify(rows)).not.toContain("private-code");
  expect(JSON.stringify(rows)).not.toContain(opinion.authorName);
  const ambiguous = structuredClone(current);
  ambiguous.assessments!.push(structuredClone(saved));
  expect(
    selectClinicalSource(ambiguous, "assessment", saved.publicId, "1"),
  ).toBeUndefined();
  ambiguous.assessments!.pop();
  ambiguous.assessments![0]!.versions.push(structuredClone(saved.versions[0]!));
  expect(
    selectClinicalSource(ambiguous, "assessment", saved.publicId, "1"),
  ).toBeUndefined();
});
