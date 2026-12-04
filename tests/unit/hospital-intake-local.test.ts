import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { recordHospitalIntake } from "../../apps/care/web/src/features/hospital/intake-repository";
import {
  hospitalStore,
  hospitalRepository,
} from "../../apps/care/web/src/features/hospital/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "hospital",
  actorId: "administrator",
};
const stores = [hospitalStore, patientStore] as const;
const initial = stores.map((store) => structuredClone(store.read()));
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  stores.forEach((store, i) =>
    store.write(structuredClone(initial[i]) as never),
  );
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000030",
  recommendationText:
    "Supplied Recommendation For Hospital Review; Actual Admission Not Established",
  sourceName: "Supplied Referring Doctor Note",
  sourceTimingText: "Source Morning",
  evidence: "Fictional Referral Document A",
};
it("records only a source recommendation, preserves existing stays and retries without another intake", () => {
  const before = hospitalStore.read(),
    patients = patientStore.read();
  const row = recordHospitalIntake(input, context, "intake");
  expect(row.publicId).toBe("SVR-STY-00000002");
  expect(row.recommendation.source).toBe(input.recommendationText);
  expect(row.recommendation.sourceTimingText).toBe(input.sourceTimingText);
  expect(row.admission).toBeUndefined();
  expect(row.bedAllocations).toEqual([]);
  expect(row.movements).toEqual([]);
  expect(row.nursingReceipts).toEqual([]);
  expect(recordHospitalIntake(input, context, "intake")).toEqual(row);
  expect(hospitalStore.read().cases).toHaveLength(before.cases.length + 1);
  expect(hospitalStore.read().cases[0]).toEqual(before.cases[0]);
  expect(patientStore.read()).toEqual(patients);
  expect(() =>
    recordHospitalIntake(
      { ...input, evidence: "Different Note" },
      context,
      "intake",
    ),
  ).toThrow(/Different/);
});
it("continues on the same intake through independent actual admission and bed allocation without treating allocation as occupancy", () => {
  const row = recordHospitalIntake(input, context, "intake");
  expect(() =>
    hospitalRepository.allocate(row.publicId, "GW-01", context),
  ).toThrow(/Active Admission/);
  const admitted = hospitalRepository.admit(row.publicId, context);
  expect(admitted.publicId).toBe(row.publicId);
  expect(admitted.admission).toBeDefined();
  const allocated = hospitalRepository.allocate(row.publicId, "GW-01", context);
  expect(allocated.bedAllocations).toHaveLength(1);
  expect(allocated.movements).toEqual([]);
  expect(allocated.recommendation).toEqual(row.recommendation);
});
it("requires source evidence, a hospital-duty actor and an already scoped patient without granting another clinic access", () => {
  expect(() =>
    recordHospitalIntake({ ...input, evidence: "" }, context, "empty"),
  ).toThrow(/Supporting Evidence/);
  expect(() =>
    recordHospitalIntake(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow(/Not Available/);
  expect(() =>
    recordHospitalIntake(input, { ...context, facilityId: "north" }, "clinic"),
  ).toThrow(/Hospital Workspace/);
  expect(() =>
    recordHospitalIntake(
      { ...input, patientId: "SVR-PAT-00000001" },
      context,
      "other",
    ),
  ).toThrow(/Not Found/);
  expect(hospitalStore.read()).toEqual(initial[0]);
});

import { currentNursingReceipt } from "../../apps/care/web/src/features/hospital/presentation";
it("does not treat an old nursing receipt as acceptance of a later occupancy in the same bed", () => {
  const row = recordHospitalIntake(input, context, "intake");
  const record = {
    ...row,
    movements: [
      {
        bedId: "GW-01",
        fromAt: "2026-12-02T06:00:00Z",
        actorId: "administrator",
      },
    ],
    nursingReceipts: [
      { bedId: "GW-01", at: "2026-12-02T05:00:00Z", actorId: "nurse" },
    ],
  };
  expect(currentNursingReceipt(record)).toBeUndefined();
  const received = {
    ...record,
    nursingReceipts: [
      ...record.nursingReceipts,
      { bedId: "GW-01", at: "2026-12-02T06:05:00Z", actorId: "nurse" },
    ],
  };
  expect(currentNursingReceipt(received)?.at).toBe("2026-12-02T06:05:00Z");
  expect(
    currentNursingReceipt({
      ...received,
      departure: { at: "2026-12-02T07:00:00Z", actorId: "administrator" },
    }),
  ).toBeUndefined();
});

import { pageRegistry } from "../../apps/care/web/src/config/navigation";
it("routes ward labels through the shared encoded-path matcher without losing spaces or literal percent text", () => {
  for (const ward of ["General Ward", "Ward %20", "Ward A/B"]) {
    const url = pageRegistry.build("hospital.ward", { ward });
    expect(pageRegistry.match(url)).toEqual({
      key: "hospital.ward",
      params: { ward },
    });
  }
});

import {
  recordFinancialExample,
  financeStore,
} from "../../apps/care/web/src/features/finance/local-repository";
it("never loads another patient's fixed financial scenario into a newly captured hospital stay", () => {
  const before = financeStore.read(),
    row = recordHospitalIntake(input, context, "intake");
  hospitalRepository.admit(row.publicId, context);
  expect(() => recordFinancialExample(row.publicId, context)).toThrow(
    /No Supplied Financial Summary/,
  );
  expect(financeStore.read()).toEqual(before);
});
