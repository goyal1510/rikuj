import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { buildReviewData } from "../../apps/care/web/src/features/review-data";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { stayClinicalRepository as repo } from "../../apps/care/web/src/features/hospital/clinical-record-repository";
import { stayHistory } from "../../apps/care/web/src/features/hospital/hospital-history";
import { selectStayClinicalSource } from "../../apps/care/web/src/features/hospital/clinical-source-selection";
const examples = buildReviewData(),
  nurse = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "nurse",
  },
  doctor = { ...nurse, actorId: "doctor" };
const observation = {
  label: "Temperature as supplied",
  valueKind: "quantity" as const,
  valueDecimal: "36.800",
  unitText: "°C",
  dimensionlessBasis: "",
  sourceName: "Supplied nursing sheet",
  sourceTimingText: "Source morning period; exact time not supplied",
  evidence: "Source observation entry retained",
};
const assessment = {
  assessmentText:
    "Supplied provisional assessment; further review remains documented",
  certaintyText: "Provisional as supplied",
  authorName: "Source consulting doctor",
  sourceName: "Ward assessment sheet",
  sourceTimingText: "Original source time not supplied",
  evidence: "Assessment transcription",
  observationRefs: [],
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  hospitalStore.write(structuredClone(examples.hospitalStore));
  patientStore.write(structuredClone(examples.patientStore));
});
afterEach(() => vi.unstubAllGlobals());
function stay() {
  return hospitalStore
    .read()
    .cases.find((row) => row.admission && !row.departure)!;
}
it("captures source observations on the actual stay, retaining precision, attribution and retry without other care or financial effects", () => {
  const source = stay(),
    before = structuredClone(source);
  const saved = repo.observation(
    source.publicId,
    observation,
    0,
    nurse,
    "observation",
  );
  expect(saved.versions[0]).toMatchObject({
    ...observation,
    recordedBy: "nurse",
    version: 1,
  });
  expect(saved.versions[0]!.recordedAt).not.toBe(observation.sourceTimingText);
  const after = structuredClone(hospitalStore.read());
  expect(
    repo.observation(source.publicId, observation, 0, nurse, "observation"),
  ).toEqual(saved);
  expect(hospitalStore.read()).toEqual(after);
  const current = after.cases.find((row) => row.publicId === source.publicId)!;
  const {
    observations: _obs,
    clinicalReceipts: _receipts,
    ...unchanged
  } = current;
  expect(unchanged).toEqual(before);
  expect(() =>
    repo.observation(
      source.publicId,
      { ...observation, valueDecimal: "37" },
      0,
      nurse,
      "observation",
    ),
  ).toThrow(/Different Changes/);
  expect(() =>
    repo.assessment(source.publicId, assessment, 0, nurse, "observation"),
  ).toThrow(/Different Changes/);
});
it("preserves original source and assessment snapshots when source changes, and requires explicit current-source selection", () => {
  const source = stay(),
    first = repo.observation(source.publicId, observation, 0, nurse, "first");
  const input = {
    ...assessment,
    observationRefs: [
      { observationId: first.publicId, version: 1, expectedCurrentVersion: 1 },
    ],
    associationBasis: "Explicitly considered source observation",
  };
  const opinion = repo.assessment(
    source.publicId,
    input,
    0,
    doctor,
    "assessment",
  );
  repo.observation(
    source.publicId,
    { ...observation, valueDecimal: "36.700" },
    1,
    nurse,
    "correction",
    { observationId: first.publicId, reason: "Source transcription clarified" },
  );
  const current = hospitalStore
    .read()
    .cases.find((row) => row.publicId === source.publicId)!;
  expect(current.assessments![0]!.versions[0]).toEqual(opinion.versions[0]);
  expect(
    current.assessments![0]!.versions[0]!.observations[0]!.version.valueKind,
  ).toBe("quantity");
  expect(
    selectStayClinicalSource(current, "observation", first.publicId, "1"),
  ).toMatchObject({ hasLaterVersion: true, value: { valueDecimal: "36.800" } });
  const before = structuredClone(hospitalStore.read());
  expect(() =>
    repo.assessment(source.publicId, input, 1, doctor, "stale-source", {
      assessmentId: opinion.publicId,
      reason: "Reconsideration",
    }),
  ).toThrow(/Observation Changed/);
  expect(hospitalStore.read()).toEqual(before);
  const updated = repo.assessment(
    source.publicId,
    {
      ...input,
      observationRefs: [
        {
          observationId: first.publicId,
          version: 2,
          expectedCurrentVersion: 2,
        },
      ],
    },
    1,
    doctor,
    "update",
    {
      assessmentId: opinion.publicId,
      reason: "Explicit source clarification review",
    },
  );
  expect(updated.versions[0]).toEqual(opinion.versions[0]);
  expect(updated.versions[1]!.observations[0]!.version.version).toBe(2);
  const history = stayHistory(
    hospitalStore.read().cases.find((row) => row.publicId === source.publicId)!,
    hospitalStore.read().beds,
  );
  expect(
    history.find((row) => row.id === `observation/${first.publicId}/1`)!
      .sourceHref,
  ).toBe(
    `/hospital/stays/${source.publicId}/observations/${first.publicId}/versions/1`,
  );
  expect(
    history.find((row) => row.id === `assessment/${opinion.publicId}/1`)!
      .actorId,
  ).toBe("doctor");
});
it("rejects unowned, stale, missing-reason, wrong-context, pre-admission and foreign-stay changes without mutation", () => {
  const source = stay(),
    first = repo.observation(source.publicId, observation, 0, nurse, "first"),
    correction = { observationId: first.publicId, reason: "Source correction" };
  const other = structuredClone(source);
  other.publicId = "OTHER-STAY";
  other.observations = [];
  const state = hospitalStore.read();
  hospitalStore.write({ ...state, cases: [...state.cases, other] });
  const foreignObservation = repo.observation(
    other.publicId,
    observation,
    0,
    nurse,
    "other-stay-observation",
  );
  const before = structuredClone(hospitalStore.read());
  expect(() =>
    repo.observation(
      source.publicId,
      observation,
      1,
      doctor,
      "other-recorder",
      correction,
    ),
  ).toThrow(/Own Recorded/);
  expect(() =>
    repo.observation(
      source.publicId,
      observation,
      0,
      nurse,
      "stale",
      correction,
    ),
  ).toThrow(/Source Changed/);
  expect(() =>
    repo.observation(source.publicId, observation, 1, nurse, "blank", {
      ...correction,
      reason: " ",
    }),
  ).toThrow();
  expect(() =>
    repo.observation(
      source.publicId,
      observation,
      0,
      nurse,
      "foreign-original",
      { observationId: "not-this-stay", reason: "Source correction" },
    ),
  ).toThrow(/Not In This Stay/);
  for (const context of [
    { ...nurse, actorId: "administrator" },
    { ...nurse, actorId: "unknown" },
    { ...nurse, facilityId: "north" },
    { ...nurse, organizationId: "riverbend" },
  ])
    expect(() =>
      repo.observation(source.publicId, observation, 0, context, "denied"),
    ).toThrow();
  expect(() =>
    repo.assessment(
      source.publicId,
      {
        ...assessment,
        observationRefs: [
          {
            observationId: foreignObservation.publicId,
            version: 1,
            expectedCurrentVersion: 1,
          },
        ],
        associationBasis: "Supplied reference",
      },
      0,
      doctor,
      "foreign-source",
    ),
  ).toThrow(/Unavailable/);
  expect(hospitalStore.read()).toEqual(before);
  const pending = { ...source, publicId: "PENDING", admission: undefined };
  hospitalStore.write({ ...before, cases: [...before.cases, pending] });
  expect(() =>
    repo.observation(
      pending.publicId,
      observation,
      0,
      nurse,
      "before-admission",
    ),
  ).toThrow(/Admission/);
});
it("allows later source capture after departure without rewriting summary, departure, occupancy or responsibility", () => {
  const source = stay(),
    departed = {
      ...source,
      departure: { at: "2026-12-08T10:00:00Z", actorId: "administrator" },
    };
  const state = hospitalStore.read();
  hospitalStore.write({
    ...state,
    cases: state.cases.map((row) =>
      row.publicId === source.publicId ? departed : row,
    ),
  });
  const result = repo.assessment(
    source.publicId,
    assessment,
    0,
    nurse,
    "late-source",
  );
  expect(result.versions[0]!.authorName).toBe(assessment.authorName);
  expect(result.versions[0]!.recordedBy).toBe("nurse");
  const after = hospitalStore
    .read()
    .cases.find((row) => row.publicId === source.publicId)!;
  expect(after.departure).toEqual(departed.departure);
  expect(after.summaries).toEqual(departed.summaries);
  expect(after.movements).toEqual(departed.movements);
  expect(after.nursingReceipts).toEqual(departed.nursingReceipts);
});
it("rejects ambiguous historical references and does not mutate a foreign scope with the same parent reference", () => {
  const source = stay(),
    foreign = {
      ...structuredClone(source),
      organizationId: "riverbend",
      facilityId: "riverbend",
    };
  const state = hospitalStore.read();
  hospitalStore.write({ ...state, cases: [...state.cases, foreign] });
  const first = repo.observation(
    source.publicId,
    observation,
    0,
    nurse,
    "first",
  );
  expect(
    hospitalStore
      .read()
      .cases.find(
        (row) =>
          row.organizationId === "riverbend" &&
          row.publicId === source.publicId,
      ),
  ).toEqual(foreign);
  const current = hospitalStore
    .read()
    .cases.find(
      (row) =>
        row.organizationId === "savera" && row.publicId === source.publicId,
    )!;
  for (const version of [undefined, "0", "01", "2", "1junk"])
    expect(
      selectStayClinicalSource(current, "observation", first.publicId, version),
    ).toBeUndefined();
  const ambiguous = {
    ...current,
    observations: [first, structuredClone(first)],
  };
  expect(
    selectStayClinicalSource(ambiguous, "observation", first.publicId, "1"),
  ).toBeUndefined();
  const before = hospitalStore.read();
  hospitalStore.write({
    ...before,
    cases: before.cases.map((row) =>
      row.publicId === current.publicId &&
      row.organizationId === current.organizationId
        ? ambiguous
        : row,
    ),
  });
  expect(() =>
    repo.observation(source.publicId, observation, 1, nurse, "ambiguous", {
      observationId: first.publicId,
      reason: "Source clarification",
    }),
  ).toThrow(/Not In This Stay/);
});
