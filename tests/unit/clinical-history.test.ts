import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  clinicalHistorySchema,
  medicineReviewVersionsChanged,
  medicineReviewSchema,
  type ClinicalHistoryInput,
} from "../../packages/contracts/care/src/clinical-history-view";
import { clinicalHistoryRepository as repo } from "../../apps/care/web/src/features/clinical/history-repository";
import {
  clinicalStore,
  clinicalRepository,
} from "../../apps/care/web/src/features/clinical/local-repository";
import {
  schedulingStore,
  schedulingRepository,
} from "../../apps/care/web/src/features/scheduling/local-repository";
const reception = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "reception",
  },
  doctor = { ...reception, actorId: "doctor" };
const initial = structuredClone(clinicalStore.read()),
  schedules = structuredClone(schedulingStore.read());
const source = {
  sourceName: "Patient-supplied prior list",
  sourceTimingText: "Original list date not supplied",
  evidence: "Supplied list, current use not established",
};
const medicine: ClinicalHistoryInput = {
  ...source,
  category: "medicine",
  knowledgeState: "uncertain",
  medicineText: "Medicine A",
  useContext:
    "Appears on the older list; actual amount and current use unknown",
  statementText: "This is prior reported information, not a new instruction.",
};
const allergy: ClinicalHistoryInput = {
  ...source,
  category: "allergy",
  knowledgeState: "not_asked",
  substanceText: "",
  reactionText: "",
  statementText: "Allergy questions have not been asked in this context.",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  clinicalStore.write(structuredClone(initial));
  schedulingStore.write(structuredClone(schedules));
});
afterEach(() => vi.unstubAllGlobals());
function contact() {
  const attendance = schedulingRepository.arrive(
    {
      patientId: "SVR-PAT-00000001",
      clinicianId: "doctor",
      destination: "Consultation",
    },
    reception,
    "arrival",
  );
  schedulingRepository.route(attendance.publicId, reception);
  return clinicalRepository.start(attendance.publicId, doctor);
}
it("records source-attributed uncertainty without treating an empty list, not-asked or unknown as none", () => {
  const c = contact();
  expect(c.historyStatements).toBeUndefined();
  const original = repo.record(c.publicId, allergy, 0, doctor, "allergy");
  expect(original.versions[0]).toMatchObject({
    ...allergy,
    version: 1,
    recordedBy: "doctor",
  });
  const current = structuredClone(clinicalStore.read());
  expect(repo.record(c.publicId, allergy, 0, doctor, "allergy")).toEqual(
    original,
  );
  expect(clinicalStore.read()).toEqual(current);
  const none = repo.record(
    c.publicId,
    {
      ...allergy,
      knowledgeState: "none_reported",
      statementText:
        "This source explicitly reports no known allergies; this is not a universal clearance.",
    },
    1,
    doctor,
    "none",
    {
      statementId: original.publicId,
      reason: "Recorded the later source statement",
    },
  );
  expect(none.versions[0]!.knowledgeState).toBe("not_asked");
  expect(none.versions[1]!.knowledgeState).toBe("none_reported");
  expect(
    clinicalHistorySchema.safeParse({
      ...allergy,
      knowledgeState: "none_reported",
      substanceText: "Named substance",
    }).success,
  ).toBe(false);
  expect(
    clinicalHistorySchema.safeParse({
      ...medicine,
      knowledgeState: "none_reported",
    }).success,
  ).toBe(false);
  expect(
    clinicalHistorySchema.safeParse({ ...allergy, knowledgeState: "" }).success,
  ).toBe(false);
});
it("reviews exact medicine statement snapshots, preserves later corrections and keeps signed notes independent", () => {
  const c = contact();
  const note = clinicalRepository.save(
    c.publicId,
    { kind: "consultation", bodyText: "Original signed narrative" },
    0,
    doctor,
    "note",
  );
  clinicalRepository.sign(c.publicId, note.publicId, doctor, "sign");
  const notes = structuredClone(clinicalStore.read().consultations[0]!.notes);
  const statement = repo.record(c.publicId, medicine, 0, doctor, "medicine");
  const input = {
    statements: [{ statementId: statement.publicId, version: 1 }],
    scopeText:
      "Compared the supplied list, not a dispensing or administration record",
    resultText: "Actual current use remains unconfirmed",
    remainingWork: "Clarify the stated use with the patient",
  };
  const review = repo.reviewMedicines(c.publicId, input, 0, doctor, "review");
  expect(review.statements[0]!.version).toEqual(statement.versions[0]);
  const before = structuredClone(clinicalStore.read());
  expect(repo.reviewMedicines(c.publicId, input, 0, doctor, "review")).toEqual(
    review,
  );
  expect(clinicalStore.read()).toEqual(before);
  repo.record(
    c.publicId,
    {
      ...medicine,
      useContext: "Source list annotation clarified; current use still unknown",
    },
    1,
    doctor,
    "fix",
    { statementId: statement.publicId, reason: "Source clarification" },
  );
  const current = clinicalStore.read().consultations[0]!;
  expect(current.medicineReviews![0]!.statements[0]!.version).toEqual(
    statement.versions[0],
  );
  expect(current.notes).toEqual(notes);
  expect(
    medicineReviewVersionsChanged(review, current.historyStatements!),
  ).toBe(true);
  expect(() =>
    repo.reviewMedicines(c.publicId, input, 1, doctor, "stale-statement"),
  ).toThrow(/Statement Changed/);
  const second = repo.reviewMedicines(
    c.publicId,
    { ...input, statements: [{ statementId: statement.publicId, version: 2 }] },
    1,
    doctor,
    "review-2",
  );
  expect(second.statements[0]!.version.version).toBe(2);
  expect(
    medicineReviewVersionsChanged(
      second,
      clinicalStore.read().consultations[0]!.historyStatements!,
    ),
  ).toBe(false);
  expect(current.medicineReviews![0]!.statements[0]!.version.version).toBe(1);
});
it("rejects allergy, foreign, repeated and stale review selections and empty findings without mutation", () => {
  const c = contact(),
    statement = repo.record(c.publicId, medicine, 0, doctor, "medicine"),
    a = repo.record(c.publicId, allergy, 0, doctor, "allergy");
  const input = {
    statements: [{ statementId: statement.publicId, version: 1 }],
    scopeText: "Supplied list scope",
    resultText: "Review findings and limits",
    remainingWork: "Open uncertainty retained",
  };
  const saved = structuredClone(clinicalStore.read());
  for (const statements of [
    [],
    [{ statementId: a.publicId, version: 1 }],
    [{ statementId: "foreign-statement", version: 1 }],
    [input.statements[0]!, input.statements[0]!],
    [{ statementId: statement.publicId, version: 2 }],
  ])
    expect(() =>
      repo.reviewMedicines(
        c.publicId,
        { ...input, statements },
        0,
        doctor,
        "bad",
      ),
    ).toThrow();
  expect(() =>
    repo.reviewMedicines(
      c.publicId,
      { ...input, resultText: "" },
      0,
      doctor,
      "empty",
    ),
  ).toThrow();
  expect(
    medicineReviewSchema.safeParse({ ...input, recordedBy: "someone-else" })
      .success,
  ).toBe(false);
  expect(() =>
    repo.reviewMedicines(c.publicId, input, 1, doctor, "stale"),
  ).toThrow(/Changed/);
  expect(clinicalStore.read()).toEqual(saved);
});
it("guards same-contact corrections, role/clinic scope, expected versions and replay payloads", () => {
  const c = contact(),
    statement = repo.record(c.publicId, medicine, 0, doctor, "medicine"),
    before = structuredClone(clinicalStore.read());
  const correction = {
    statementId: statement.publicId,
    reason: "Source clarification",
  };
  expect(() =>
    repo.record(c.publicId, allergy, 1, doctor, "category", correction),
  ).toThrow(/Category/);
  expect(() =>
    repo.record(c.publicId, medicine, 0, doctor, "stale", correction),
  ).toThrow(/Changed/);
  expect(() =>
    repo.record(c.publicId, medicine, 1, doctor, "blank", {
      ...correction,
      reason: " ",
    }),
  ).toThrow();
  expect(() =>
    repo.record(c.publicId, medicine, 1, reception, "role", correction),
  ).toThrow(/Doctor/);
  expect(() =>
    repo.record(
      c.publicId,
      medicine,
      1,
      { ...doctor, facilityId: "jaipur" },
      "site",
      correction,
    ),
  ).toThrow(/Workspace/);
  expect(() =>
    repo.record(
      c.publicId,
      { ...medicine, statementText: "Different content" },
      0,
      doctor,
      "medicine",
    ),
  ).toThrow(/Different Changes/);
  expect(() => repo.record(c.publicId, medicine, NaN, doctor, "bad")).toThrow();
  expect(clinicalStore.read()).toEqual(before);
});
it("reuses an earlier consultation's medicine for the same patient without cloning or changing its source owner", () => {
  const current = contact();
  const priorStatement = {
    publicId: "PRIOR-MEDICINE",
    category: "medicine" as const,
    versions: [
      {
        ...medicine,
        version: 1,
        recordedAt: "2026-12-01T04:00:00Z",
        recordedBy: "doctor",
      },
    ],
  };
  const origin = {
    ...current,
    publicId: "PRIOR-CONTACT",
    clinicianId: "historical-doctor",
    startedAt: "2026-12-01T04:00:00Z",
    historyStatements: [priorStatement],
  };
  const state = clinicalStore.read();
  clinicalStore.write({
    ...state,
    consultations: [origin, ...state.consultations],
  });
  const review = repo.reviewMedicines(
    current.publicId,
    {
      statements: [{ statementId: priorStatement.publicId, version: 1 }],
      scopeText: "Review of this patient's prior consultation statement",
      resultText: "Current use still needs clarification",
      remainingWork: "Retain uncertainty",
    },
    0,
    doctor,
    "prior-review",
  );
  expect(review.statements[0]).toMatchObject({
    statementId: priorStatement.publicId,
    sourceConsultationId: origin.publicId,
    version: priorStatement.versions[0],
  });
  const after = clinicalStore.read();
  expect(
    after.consultations.find((row) => row.publicId === current.publicId)!
      .historyStatements,
  ).toBeUndefined();
  expect(
    after.consultations.find((row) => row.publicId === origin.publicId),
  ).toEqual(origin);
  expect(() =>
    repo.record(
      origin.publicId,
      medicine,
      1,
      doctor,
      "cannot-reassign-origin",
      {
        statementId: priorStatement.publicId,
        reason: "Attempt to alter another clinician's source",
      },
    ),
  ).toThrow(/Another Doctor/);
  const before = structuredClone(after);
  const foreign = {
    ...origin,
    publicId: "FOREIGN-CONTACT",
    patientId: "ANOTHER-PATIENT",
    historyStatements: [{ ...priorStatement, publicId: "FOREIGN-MEDICINE" }],
  };
  const otherSite = {
    ...origin,
    publicId: "OTHER-SITE",
    facilityId: "jaipur",
    historyStatements: [{ ...priorStatement, publicId: "OTHER-SITE-MEDICINE" }],
  };
  clinicalStore.write({
    ...after,
    consultations: [...after.consultations, foreign, otherSite],
  });
  const foreignState = structuredClone(clinicalStore.read());
  for (const id of ["FOREIGN-MEDICINE", "OTHER-SITE-MEDICINE"])
    expect(() =>
      repo.reviewMedicines(
        current.publicId,
        {
          statements: [{ statementId: id, version: 1 }],
          scopeText: "Scope",
          resultText: "Findings",
          remainingWork: "Uncertainty",
        },
        1,
        doctor,
        id,
      ),
    ).toThrow(/Unavailable/);
  expect(clinicalStore.read()).toEqual(foreignState);
  expect(
    before.consultations.find((row) => row.publicId === current.publicId)!
      .medicineReviews,
  ).toHaveLength(1);
});

it("rejects an ambiguous statement reference rather than guessing a source consultation", () => {
  const current = contact(),
    statement = repo.record(current.publicId, medicine, 0, doctor, "statement");
  const state = clinicalStore.read(),
    source = state.consultations.find(
      (row) => row.publicId === current.publicId,
    )!;
  clinicalStore.write({
    ...state,
    consultations: [
      ...state.consultations,
      { ...source, publicId: "DUPLICATE-SOURCE" },
    ],
  });
  const before = structuredClone(clinicalStore.read());
  expect(() =>
    repo.reviewMedicines(
      current.publicId,
      {
        statements: [{ statementId: statement.publicId, version: 1 }],
        scopeText: "Scope",
        resultText: "Result",
        remainingWork: "Remaining context",
      },
      0,
      doctor,
      "ambiguous",
    ),
  ).toThrow(/Unavailable/);
  expect(clinicalStore.read()).toEqual(before);
});
