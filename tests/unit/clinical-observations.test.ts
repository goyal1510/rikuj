import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  observationSchema,
  observationValueLabel,
  type ObservationInput,
} from "../../packages/contracts/care/src/clinical-observation-view";
import {
  clinicalRepository as repo,
  clinicalStore,
} from "../../apps/care/web/src/features/clinical/local-repository";
import {
  schedulingRepository,
  schedulingStore,
} from "../../apps/care/web/src/features/scheduling/local-repository";
const reception = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "reception",
};
const doctor = { ...reception, actorId: "doctor" };
const initial = structuredClone(clinicalStore.read()),
  schedules = structuredClone(schedulingStore.read());
const quantity: ObservationInput = {
  label: "Temperature",
  valueKind: "quantity",
  valueDecimal: "36.800",
  unitText: "°C",
  dimensionlessBasis: "",
  sourceName: "Supplied nursing record",
  sourceTimingText:
    "8 December, 10:10 AM; source clock not independently verified",
  evidence: "Observation line on the supplied note",
  methodText: "As recorded",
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
      destination: "General Consultation",
    },
    reception,
    "arrival",
  );
  schedulingRepository.route(attendance.publicId, reception);
  return repo.start(attendance.publicId, doctor);
}
it("retains supplied precision and source timing independently from recording, retries without duplication or changing signed notes", () => {
  const c = contact();
  const note = repo.save(
    c.publicId,
    { kind: "consultation", bodyText: "Original signed narrative" },
    0,
    doctor,
    "note",
  );
  repo.sign(c.publicId, note.publicId, doctor, "sign");
  const before = structuredClone(
    clinicalStore
      .read()
      .consultations.find((row) => row.publicId === c.publicId)!.notes,
  );
  const result = repo.recordObservation(
    c.publicId,
    quantity,
    0,
    doctor,
    "observation",
  );
  const saved = structuredClone(clinicalStore.read());
  expect(result.versions[0]).toMatchObject({
    ...quantity,
    version: 1,
    recordedBy: "doctor",
  });
  expect(result.versions[0]!.recordedAt).not.toBe(quantity.sourceTimingText);
  expect(observationValueLabel(result.versions[0]!)).toBe("36.800 °C");
  expect(
    repo.recordObservation(c.publicId, quantity, 0, doctor, "observation"),
  ).toEqual(result);
  expect(clinicalStore.read()).toEqual(saved);
  expect(
    clinicalStore
      .read()
      .consultations.find((row) => row.publicId === c.publicId)!.notes,
  ).toEqual(before);
});
it("appends correction history, rejects stale/blank/foreign changes and preserves original representations", () => {
  const c = contact();
  const original = repo.recordObservation(
    c.publicId,
    quantity,
    0,
    doctor,
    "original",
  );
  const correction = {
    observationId: original.publicId,
    reason: "Supplied source transcribed incorrectly",
  };
  const fixed = repo.recordObservation(
    c.publicId,
    { ...quantity, valueDecimal: "36.700" },
    1,
    doctor,
    "fix",
    correction,
  );
  expect(fixed.versions).toHaveLength(2);
  expect(fixed.versions[0]).toEqual(original.versions[0]);
  expect(fixed.versions[1]!.correctionReason).toBe(correction.reason);
  const saved = structuredClone(clinicalStore.read());
  expect(() =>
    repo.recordObservation(
      c.publicId,
      quantity,
      1,
      doctor,
      "stale",
      correction,
    ),
  ).toThrow(/Changed/);
  expect(() =>
    repo.recordObservation(c.publicId, quantity, 2, doctor, "blank", {
      ...correction,
      reason: " ",
    }),
  ).toThrow();
  expect(() =>
    repo.recordObservation(
      c.publicId,
      quantity,
      2,
      reception,
      "foreign",
      correction,
    ),
  ).toThrow(/Doctor/);
  expect(() =>
    repo.recordObservation(
      c.publicId,
      quantity,
      2,
      { ...doctor, facilityId: "jaipur" },
      "site",
      correction,
    ),
  ).toThrow(/Workspace/);
  expect(() =>
    repo.recordObservation(
      c.publicId,
      quantity,
      0,
      doctor,
      "original-other-payload",
      { observationId: "missing", reason: "Source correction" },
    ),
  ).toThrow(/Unavailable/);
  expect(clinicalStore.read()).toEqual(saved);
});
it("keeps unavailable distinct from no and unknown-unit text distinct from interpreted quantities", () => {
  const base = {
    label: "Supplied observation",
    sourceName: "Prior note",
    sourceTimingText: "Original date not supplied",
    evidence: "Original source retained",
  };
  for (const value of [
    { ...base, valueKind: "text", valueText: "82; unit not stated" },
    { ...base, valueKind: "boolean", valueBoolean: false },
    {
      ...base,
      valueKind: "missing",
      missingReason: "Not recorded in supplied note",
    },
    {
      ...base,
      valueKind: "coded",
      valueCode: "A",
      codeSystem: "Supplied local scale, revision 1",
    },
    {
      ...base,
      valueKind: "quantity",
      valueDecimal: "-0.003",
      unitText: "",
      dimensionlessBasis: "Source explicitly labels this ratio dimensionless",
    },
  ])
    expect(observationSchema.safeParse(value).success).toBe(true);
  expect(
    observationSchema.safeParse({ ...quantity, unitText: "" }).success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({
      ...quantity,
      dimensionlessBasis: "Both cannot be selected",
    }).success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({ ...base, valueKind: "boolean" }).success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({ ...base, valueKind: "coded", valueCode: "A" })
      .success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({
      ...base,
      valueKind: "missing",
      missingReason: "",
    }).success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({ ...quantity, valueText: "mixed" }).success,
  ).toBe(false);
  expect(
    observationSchema.safeParse({ ...quantity, valueDecimal: "1e3" }).success,
  ).toBe(false);
});
it("does not reuse a save reference for different values and accepts legacy contacts without observations", () => {
  const c = contact();
  expect(c.observations).toBeUndefined();
  repo.recordObservation(c.publicId, quantity, 0, doctor, "same");
  const before = structuredClone(clinicalStore.read());
  expect(() =>
    repo.recordObservation(
      c.publicId,
      { ...quantity, valueDecimal: "37" },
      0,
      doctor,
      "same",
    ),
  ).toThrow(/Different Changes/);
  expect(() =>
    repo.recordObservation(c.publicId, quantity, NaN, doctor, "invalid"),
  ).toThrow();
  expect(clinicalStore.read()).toEqual(before);
});
