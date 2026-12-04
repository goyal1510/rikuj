import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  hospitalRepository as repo,
  hospitalStore,
  currentBed,
} from "../../apps/care/web/src/features/hospital/local-repository";
import {
  diagnosticsRepository,
  diagnosticsStore,
} from "../../apps/care/web/src/features/diagnostics/local-repository";
import {
  medicationRepository,
  pharmacyStore,
} from "../../apps/care/web/src/features/pharmacy/local-repository";
import {
  financePosition,
  recordFinancialExample,
  financeStore,
} from "../../apps/care/web/src/features/finance/local-repository";
const admin = {
  organizationId: "savera",
  facilityId: "hospital",
  actorId: "administrator",
};
const doctor = { ...admin, actorId: "doctor" };
const nurse = { ...admin, actorId: "nurse" };
const id = "SVR-STY-00000001";
const initials = [
  hospitalStore.read(),
  diagnosticsStore.read(),
  pharmacyStore.read(),
  financeStore.read(),
] as const;
beforeEach(() => {
  const values = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => values.set(key, value),
  });
  hospitalStore.write(structuredClone(initials[0]));
  diagnosticsStore.write(structuredClone(initials[1]));
  pharmacyStore.write(structuredClone(initials[2]));
  financeStore.write(structuredClone(initials[3]));
});
afterEach(() => vi.unstubAllGlobals());
it("separates admission, allocation, actual occupancy, nursing receipt and movement in the same stay", () => {
  expect(() => repo.allocate(id, "GW-01", admin)).toThrow(/Active Admission/);
  repo.admit(id, admin);
  expect(repo.admit(id, admin).admission).toEqual(
    hospitalStore.read().cases[0]!.admission,
  );
  const allocated = repo.allocate(id, "GW-01", admin);
  expect(currentBed(allocated)).toBeUndefined();
  expect(() => repo.receiveNursing(id, nurse)).toThrow(/Occupancy/);
  repo.arriveBed(id, admin);
  repo.receiveNursing(id, nurse);
  repo.receiveNursing(id, nurse);
  const before = repo.allocate(id, "GW-02", admin);
  expect(currentBed(before)?.bedId).toBe("GW-01");
  const moved = repo.arriveBed(id, admin);
  expect(currentBed(moved)?.bedId).toBe("GW-02");
  expect(moved.movements).toHaveLength(2);
  expect(moved.nursingReceipts).toHaveLength(1);
  expect(moved.admission).toBeDefined();
  expect(hospitalStore.read().beds[0]?.readiness).toBe("cleaning_needed");
  expect(() => repo.bedReady("GW-01", "ready", admin)).toThrow(/Cleaning/);
  repo.bedReady("GW-01", "cleaned", admin);
  expect(hospitalStore.read().beds[0]?.readiness).toBe("check_needed");
  repo.bedReady("GW-01", "ready", admin);
  expect(hospitalStore.read().beds[0]?.readiness).toBe("ready");
});
it("keeps cancelled items, medication facts, signed summary and late report review independent of departure and balances", () => {
  repo.admit(id, admin);
  repo.allocate(id, "GW-01", admin);
  repo.arriveBed(id, admin);
  diagnosticsRepository.request(id, doctor);
  diagnosticsRepository.cancel(
    id,
    "item-b",
    "Request Revised By Doctor",
    doctor,
  );
  expect(
    diagnosticsStore.read().requests[0]?.items[0]?.cancelledAt,
  ).toBeUndefined();
  medicationRepository.order(id, "Supplied Fictional Order Text", doctor);
  expect(pharmacyStore.read().records[0]?.administration).toBeUndefined();
  medicationRepository.supply(id, admin);
  expect(pharmacyStore.read().records[0]?.administration).toBeUndefined();
  medicationRepository.administer(id, nurse);
  medicationRepository.administer(id, nurse);
  expect(pharmacyStore.read().records).toHaveLength(1);
  expect(() => repo.saveSummary(id, "Summary", 0, doctor)).toThrow(/Decision/);
  repo.decideDischarge(id, doctor);
  repo.saveSummary(id, "Summary With Pending Investigation A", 0, doctor);
  repo.signSummary(id, 1, doctor);
  recordFinancialExample(id, admin);
  const position = financePosition(financeStore.read().records[0]!);
  expect(position).toEqual({
    patientRemaining: 0,
    employerRemaining: 800000,
    unapplied: 0,
  });
  repo.depart(id, admin);
  expect(currentBed(hospitalStore.read().cases[0]!)).toBeUndefined();
  expect(hospitalStore.read().beds[0]?.readiness).toBe("cleaning_needed");
  diagnosticsRepository.receive(id, "item-a", "LAB-REPORT-1", admin);
  expect(
    diagnosticsStore.read().requests[0]?.items[0]?.reports[0]?.review,
  ).toBeUndefined();
  diagnosticsRepository.review(
    id,
    "item-a",
    1,
    "Reviewed After Departure; Follow-Up Recorded",
    doctor,
  );
  diagnosticsRepository.receive(id, "item-a", "LAB-REPORT-1-AMENDED", admin);
  const reports = diagnosticsStore.read().requests[0]!.items[0]!.reports;
  expect(reports).toHaveLength(2);
  expect(reports[0]?.review).toBeDefined();
  expect(reports[1]?.review).toBeUndefined();
  expect(hospitalStore.read().cases[0]?.summaries[0]?.bodyText).toBe(
    "Summary With Pending Investigation A",
  );
  expect(() => repo.saveSummary(id, "Rewritten", 1, doctor)).toThrow(
    /Separate Clinical Entry/,
  );
});
it("denies wrong-duty/site actions and rejects inconsistent financial control totals", () => {
  expect(() => repo.admit(id, doctor)).toThrow(/Not Available/);
  expect(() => repo.admit(id, { ...admin, facilityId: "north" })).toThrow(
    /Not Found/,
  );
  repo.admit(id, admin);
  recordFinancialExample(id, admin);
  recordFinancialExample(id, admin);
  expect(financeStore.read().records).toHaveLength(1);
  expect(() =>
    financePosition({
      ...financeStore.read().records[0]!,
      appliedMinor: 500000,
    }),
  ).toThrow(/Do Not Agree/);
});
