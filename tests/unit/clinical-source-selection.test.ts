import { expect, it } from "vitest";
import type { ConsultationView } from "../../packages/contracts/care/src/clinical-view";
import { selectClinicalSource } from "../../apps/care/web/src/features/clinical/clinical-source-selection";
const source = {
  sourceName: "Prior record",
  sourceTimingText: "Original time unknown",
  evidence: "Supplied evidence",
  recordedBy: "doctor",
  recordedAt: "2026-12-08T10:00:00Z",
};
function contact(): ConsultationView {
  return {
    publicId: "CONTACT",
    organizationId: "savera",
    facilityId: "north",
    patientId: "PATIENT",
    attendanceId: "ARRIVAL",
    clinicianId: "doctor",
    startedAt: source.recordedAt,
    notes: [],
    observations: [
      {
        publicId: "OBS",
        versions: [
          {
            ...source,
            label: "Temperature",
            valueKind: "quantity",
            valueDecimal: "36.800",
            unitText: "°C",
            dimensionlessBasis: "",
            version: 1,
          },
          {
            ...source,
            label: "Temperature",
            valueKind: "quantity",
            valueDecimal: "36.700",
            unitText: "°C",
            dimensionlessBasis: "",
            version: 2,
            correctionReason: "Transcription correction",
          },
        ],
      },
    ],
    historyStatements: [
      {
        publicId: "MED",
        category: "medicine",
        versions: [
          {
            ...source,
            category: "medicine",
            knowledgeState: "uncertain",
            medicineText: "Medicine A",
            useContext: "Prior list only",
            statementText: "Actual use unknown",
            version: 1,
          },
        ],
      },
    ],
    medicineReviews: [
      {
        publicId: "REVIEW",
        recordedAt: source.recordedAt,
        recordedBy: "doctor",
        scopeText: "Supplied list",
        resultText: "Uncertainty retained",
        remainingWork: "Clarification needed",
        statements: [
          {
            statementId: "MED",
            sourceConsultationId: "CONTACT",
            version: {
              ...source,
              category: "medicine",
              knowledgeState: "uncertain",
              medicineText: "Medicine A",
              useContext: "Prior list only",
              statementText: "Actual use unknown",
              version: 1,
            },
          },
        ],
      },
    ],
  };
}
it("selects an exact historical source version rather than the latest, without changing its data", () => {
  const c = contact(),
    before = structuredClone(c);
  expect(selectClinicalSource(c, "observation", "OBS", "1")).toMatchObject({
    kind: "observation",
    hasLaterVersion: true,
    value: { version: 1, valueDecimal: "36.800" },
  });
  expect(selectClinicalSource(c, "observation", "OBS", "2")).toMatchObject({
    hasLaterVersion: false,
    value: { valueDecimal: "36.700" },
  });
  expect(selectClinicalSource(c, "history", "MED", "1")).toMatchObject({
    kind: "history",
    value: { knowledgeState: "uncertain" },
  });
  expect(selectClinicalSource(c, "medicine-review", "REVIEW")).toMatchObject({
    kind: "medicine-review",
    value: { publicId: "REVIEW" },
  });
  expect(c).toEqual(before);
});
it("rejects malformed versions, wrong owning parents and missing records without fallback", () => {
  const c = contact();
  for (const version of [
    undefined,
    "0",
    "01",
    "1.0",
    "-1",
    "1junk",
    "9007199254740993",
    "3",
  ]) {
    expect(
      selectClinicalSource(c, "observation", "OBS", version),
    ).toBeUndefined();
  }
  expect(
    selectClinicalSource(
      { ...c, observations: [], historyStatements: [], medicineReviews: [] },
      "observation",
      "OBS",
      "1",
    ),
  ).toBeUndefined();
  expect(selectClinicalSource(c, "history", "OBS", "1")).toBeUndefined();
  expect(selectClinicalSource(c, "medicine-review", "OTHER")).toBeUndefined();
});
it("rejects ambiguous record and version identities instead of guessing", () => {
  const c = contact();
  c.observations!.push(structuredClone(c.observations![0]!));
  expect(selectClinicalSource(c, "observation", "OBS", "1")).toBeUndefined();
  c.observations!.pop();
  c.observations![0]!.versions.push(
    structuredClone(c.observations![0]!.versions[0]!),
  );
  expect(selectClinicalSource(c, "observation", "OBS", "1")).toBeUndefined();
  c.medicineReviews!.push(structuredClone(c.medicineReviews![0]!));
  expect(selectClinicalSource(c, "medicine-review", "REVIEW")).toBeUndefined();
});
