import { expect, it } from "vitest";
import {
  patientInScope,
  patientRecordsInScope,
  type PatientView,
} from "../../packages/contracts/care/src/patient-view";
import { sourceMoneyText } from "../../packages/contracts/care/src/source-money-view";
const scope = { organizationId: "savera", facilityId: "hospital" };
const patient: PatientView = {
  publicId: "local-patient",
  organizationId: "savera",
  facilityIds: ["hospital"],
  recordedName: "Sanjay Garg",
  relatedPeople: [],
  registrationStatus: "registered",
  revision: 1,
  createdAt: "2026-12-04T00:00:00Z",
  updatedAt: "2026-12-04T00:00:00Z",
};
const linked = { ...scope, publicId: "source", patientId: patient.publicId };
it("resolves same-number patient labels only within organisation and active clinic", () => {
  const people = [
    { ...patient, organizationId: "other", recordedName: "Foreign Person" },
    { ...patient, facilityIds: ["north"], recordedName: "Other Clinic Person" },
    patient,
  ];
  expect(patientInScope(people, patient.publicId, scope)).toBe(patient);
  expect(patientRecordsInScope([linked], people.slice(0, 2), scope)).toEqual(
    [],
  );
  expect(patientRecordsInScope([linked], people, scope)).toEqual([linked]);
  expect(patientInScope(people, undefined, scope)).toBeUndefined();
});
it("retains genuinely unmatched source accounts only when their owner opts in, without retaining broken patient associations", () => {
  const missing = { ...linked, publicId: "missing", patientId: "unavailable" };
  const unmatched = { ...scope, publicId: "unmatched", patientId: undefined };
  const records = [
    linked,
    missing,
    unmatched,
    { ...linked, publicId: "foreign", organizationId: "other" },
    { ...linked, publicId: "other-clinic", facilityId: "north" },
  ];
  const before = JSON.stringify(records);
  expect(patientRecordsInScope(records, [patient], scope)).toEqual([linked]);
  expect(patientRecordsInScope(records, [patient], scope, true)).toEqual([
    linked,
    unmatched,
  ]);
  expect(JSON.stringify(records)).toBe(before);
});
it("preserves unknown source amount, known currency and actual zero as different information", () => {
  expect(sourceMoneyText({})).toBe("Not Supplied");
  expect(sourceMoneyText({ currency: "INR" })).toBe(
    "Amount Not Supplied · INR",
  );
  expect(sourceMoneyText({ amount: "0", currency: "INR" })).toBe("0 INR");
  expect(sourceMoneyText({ amount: "1200", currency: "INR" })).toBe("1200 INR");
});
