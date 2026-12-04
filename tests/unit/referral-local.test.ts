import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  referralStore,
  referralRepository,
  referralReview,
} from "../../apps/care/web/src/features/coordination/referral-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const stores = [
  referralStore,
  documentStore,
  patientStore,
  hospitalStore,
] as const;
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
  patientId: "SVR-PAT-00000001",
  kind: "referral" as const,
  senderContext: "Clinic Doctor As Described",
  destinationContext: "External Hospital Outpatient Service",
  requestedService: "Specialist Opinion",
  reason: "Source Recommends Specialist Review",
  decisionContext:
    "Referring Note; Not Receiving Acceptance Or Local Clinical Order",
  coordinationContext: "Arrange Contact; Receiving Decision Not Supplied",
  documentIds: [] as string[],
  sourceName: "Supplied Referral Note",
  sourceTimingText: "Source Monday Morning",
  evidence: "Fictional Note A",
};
const fact = {
  kind: "response" as const,
  response: "accepted" as const,
  factContext:
    "Receiving Service Reports Acceptance For Review; No Bed Or Arrival Established",
  documentIds: [] as string[],
  sourceName: "Receiving Coordinator Reply",
  sourceTimingText: "Source Later Monday",
  evidence: "Fictional Reply A",
};
it("retains request, source response, actual arrival and responsibility as separate facts without creating admission or access", () => {
  const beforeHospital = hospitalStore.read(),
    beforePatient = patientStore.read();
  const row = referralRepository.record(input, context, "request");
  expect(row.events).toEqual([]);
  expect(referralReview(row)).toContain("Receiving Response Not Recorded");
  const response = referralRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "response",
  );
  expect(response.events).toHaveLength(1);
  expect(response.events[0]!.kind).toBe("response");
  const arrived = referralRepository.evidence(
    row.publicId,
    1,
    {
      ...fact,
      kind: "arrival",
      response: undefined,
      factContext:
        "Patient Arrival Described By Receiving Desk; Departure Evidence Missing",
    },
    context,
    "arrive",
  );
  expect(referralReview(arrived)).toContain(
    "Arrival Reported Without Source Departure Evidence",
  );
  expect(hospitalStore.read()).toEqual(beforeHospital);
  expect(patientStore.read()).toEqual(beforePatient);
});
it("preserves earlier acceptance when later source clarification differs, and rejects stale or changed retry writes", () => {
  const row = referralRepository.record(input, context, "request");
  const first = referralRepository.evidence(
    row.publicId,
    0,
    fact,
    context,
    "response",
  );
  expect(
    referralRepository.evidence(row.publicId, 0, fact, context, "response"),
  ).toEqual(first);
  expect(() =>
    referralRepository.evidence(
      row.publicId,
      0,
      { ...fact, response: "declined" },
      context,
      "response",
    ),
  ).toThrow(/Different/);
  expect(() =>
    referralRepository.evidence(row.publicId, 0, fact, context, "stale"),
  ).toThrow(/Changed/);
  const later = referralRepository.evidence(
    row.publicId,
    1,
    {
      ...fact,
      response: "more_information",
      factContext:
        "Receiving Service Requires Additional Information; Prior Reply Retained",
    },
    context,
    "later",
  );
  expect(later.events.map((event) => event.response)).toEqual([
    "accepted",
    "more_information",
  ]);
  expect(referralReview(later)).toContain(
    "Latest Source Response Does Not Establish Acceptance",
  );
  expect(later.senderContext).toBe(input.senderContext);
});
it("captures exact same-patient document metadata without sending or rewriting it; cross-patient and duplicate packet selections fail", () => {
  const doc = {
    publicId: "DOC-A",
    organizationId: "savera",
    facilityId: "north",
    patientId: input.patientId,
    name: "Supplied Note.txt",
    type: "text/plain",
    size: 10,
    hash: "source-hash-a",
    purpose: "Supplied Referral",
    at: "2026-12-02T00:00:00Z",
    actorId: "administrator",
    blobKey: "file-a",
    commandId: "file",
  };
  documentStore.write({ version: 1, next: 2, documents: [doc] });
  const before = documentStore.read();
  const row = referralRepository.record(
    { ...input, documentIds: ["DOC-A"] },
    context,
    "request",
  );
  expect(row.documents).toEqual([
    { publicId: "DOC-A", name: doc.name, hash: doc.hash, purpose: doc.purpose },
  ]);
  expect(documentStore.read()).toEqual(before);
  expect(() =>
    referralRepository.record(
      { ...input, documentIds: ["DOC-A", "DOC-A"] },
      context,
      "duplicate",
    ),
  ).toThrow(/Once/);
  expect(() =>
    referralRepository.record(
      { ...input, patientId: "SVR-PAT-00000002", documentIds: ["DOC-A"] },
      context,
      "other-patient",
    ),
  ).toThrow(/Different Patient/);
});
it("requires source attribution and scoped records, without forcing a fabricated event sequence", () => {
  const row = referralRepository.record(input, context, "request");
  expect(() =>
    referralRepository.evidence(
      row.publicId,
      0,
      { ...fact, evidence: "" },
      context,
      "empty",
    ),
  ).toThrow(/Supporting Evidence/);
  expect(() =>
    referralRepository.evidence(
      row.publicId,
      0,
      fact,
      { ...context, facilityId: "hospital" },
      "other",
    ),
  ).toThrow(/Not Found/);
  expect(() =>
    referralRepository.evidence(
      row.publicId,
      0,
      { ...fact, kind: "departure" },
      context,
      "wrong-decision",
    ),
  ).toThrow(/Only A Response/);
  expect(() =>
    referralRepository.record(
      { ...input, reference: "REF-A" },
      context,
      "issuer",
    ),
  ).toThrow(/Issuer/);
  const handoff = referralRepository.evidence(
    row.publicId,
    0,
    {
      ...fact,
      kind: "handoff",
      response: undefined,
      factContext:
        "Historical Source Reports Receiving Responsibility; Other Event Evidence Missing",
    },
    context,
    "handoff",
  );
  expect(referralReview(handoff)).toContain(
    "Receiving Responsibility Reported Without Arrival Evidence",
  );
});
