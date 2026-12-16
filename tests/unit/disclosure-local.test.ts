import { sourceDocumentChoices } from "../../apps/care/web/src/features/documents/source-selection";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  disclosureRepository as repository,
  disclosureStore,
  disclosuresFor,
} from "../../apps/care/web/src/features/documents/disclosure-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { selectLocalSourceDocuments } from "../../apps/care/web/src/features/documents/source-selection";
import {
  disclosureStatus,
  disclosureVerificationOptions,
  disclosureVerificationLabel,
  type DisclosurePacketInput,
  type DisclosureActivityInput,
  type DisclosureView,
} from "../../packages/contracts/care/src/disclosure-view";
const reviewer = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  requester = { ...reviewer, actorId: "reception" },
  source = {
    sourceName: "Supplied records account",
    sourceTimingText: "Original source time unknown",
    evidence: "Source evidence and its limits",
  };
const snapshots = [
  structuredClone(disclosureStore.read()),
  structuredClone(documentStore.read()),
  structuredClone(patientStore.read()),
] as const;
const document = {
  publicId: "SVR-DOC-SHARE",
  organizationId: "savera",
  facilityId: "north",
  patientId: "SVR-PAT-00000001",
  name: "Supplied Source Copy",
  type: "text/plain",
  size: 8,
  hash: "source-hash",
  purpose: "Specific supplied care summary",
  at: "2026-12-01T00:00:00Z",
  actorId: "administrator",
  blobKey: "unit-metadata-only",
  commandId: "original",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  disclosureStore.write(structuredClone(snapshots[0]));
  documentStore.write({ version: 1, next: 2, documents: [document] });
  patientStore.write(structuredClone(snapshots[2]));
});
afterEach(() => vi.unstubAllGlobals());
function request() {
  return repository.record(
    {
      ...source,
      patientId: document.patientId,
      reviewerId: "administrator",
      title: "Requested Record Copy",
      requesterContext: "Patient request, authority separately checked",
      purposeText: "Specific source purpose",
      recipientContext: "Patient — Collector A",
      recordsContext: "One supplied source document only",
    },
    requester,
    "request",
  );
}
function selection(recipient = "Patient — Collector A"): DisclosurePacketInput {
  return {
    ...source,
    purposeText: "Specific source purpose",
    recipientContext: recipient,
    scopeText: "Selected document only; other records excluded",
    restrictionContext: "Source restrictions to be reviewed",
    documents: selectLocalSourceDocuments(
      [document.publicId],
      document.patientId,
      reviewer,
    ),
  };
}
function activity(
  kind: DisclosureActivityInput["kind"],
  recipient = "Patient — Collector A",
): DisclosureActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Attributable source account and limited meaning",
    recipientContext: recipient,
    result: ["identity_check", "authority_check", "restriction_check"].includes(
      kind,
    )
      ? "satisfied"
      : "not_applicable",
    documentIds: [],
  };
}
function event(
  row: DisclosureView,
  kind: DisclosureActivityInput["kind"],
  data: Partial<DisclosureActivityInput> = {},
  version = row.packets.at(-1)?.version ?? 0,
) {
  return repository.activity(
    row.publicId,
    { ...activity(kind), ...data },
    version,
    disclosureStore.read().rows.find((item) => item.publicId === row.publicId)!
      .events.length,
    reviewer,
    crypto.randomUUID(),
  );
}
function approved() {
  let row = request();
  row = repository.propose(
    row.publicId,
    selection(),
    0,
    "",
    reviewer,
    "selection",
  );
  row = repository.freeze(row.publicId, 1, reviewer, "freeze");
  for (const kind of [
    "identity_check",
    "authority_check",
    "restriction_check",
  ] as const)
    row = event(row, kind);
  return event(row, "approved");
}
it("keeps requests narrow and does not make a patient viewer a disclosure participant", () => {
  const row = request();
  expect(disclosureStatus(row)).toBe("Selection Not Recorded");
  expect(row.packets).toEqual([]);
  expect(
    disclosuresFor(disclosureStore.read(), { ...reviewer, actorId: "doctor" }),
  ).toEqual([]);
  expect(
    disclosuresFor(disclosureStore.read(), {
      ...reviewer,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.propose(
      row.publicId,
      selection(),
      0,
      "",
      requester,
      "wrongreviewer",
    ),
  ).toThrow();
});
it("records additional source information before selection without claiming any verification or access", () => {
  const row = request(),
    updated = repository.activity(
      row.publicId,
      activity("exception"),
      0,
      0,
      requester,
      "information",
    );
  expect(updated.events[0]?.packetVersion).toBe(0);
  expect(disclosureStatus(updated)).toBe("Selection Not Recorded");
  expect(() =>
    repository.activity(
      row.publicId,
      activity("approved"),
      0,
      1,
      reviewer,
      "nopacket",
    ),
  ).toThrow("Selection First");
});
it("freezes exact document metadata and preserves both history and the unchanged source file record", () => {
  const row = request(),
    before = structuredClone(documentStore.read());
  repository.propose(row.publicId, selection(), 0, "", reviewer, "selection");
  const frozen = repository.freeze(row.publicId, 1, reviewer, "freeze");
  expect(frozen.packets[0]?.documents[0]).toEqual({
    publicId: document.publicId,
    name: document.name,
    hash: document.hash,
    purpose: document.purpose,
  });
  expect(frozen.packets[0]?.frozenAt).toBeTruthy();
  expect(documentStore.read()).toEqual(before);
  expect(repository.freeze(row.publicId, 1, reviewer, "freeze")).toEqual(
    frozen,
  );
  expect(() =>
    repository.freeze(row.publicId, 1, reviewer, "different-freeze"),
  ).toThrow("Already Recorded");
});
it("blocks approval on unfrozen, missing, uncertain or mismatched recipient verification", () => {
  let row = request();
  row = repository.propose(
    row.publicId,
    selection(),
    0,
    "",
    reviewer,
    "selection",
  );
  expect(() => event(row, "identity_check")).toThrow(
    "Freeze The Exact Selection",
  );
  row = repository.freeze(row.publicId, 1, reviewer, "freeze");
  expect(() => event(row, "approved")).toThrow(
    "Recipient, Authority And Restriction",
  );
  event(row, "identity_check");
  event(row, "authority_check", { result: "unestablished" });
  event(row, "restriction_check");
  expect(() => event(row, "approved")).toThrow(
    "Recipient, Authority And Restriction",
  );
  expect(() =>
    event(row, "authority_check", { recipientContext: "Different Collector" }),
  ).toThrow("Selection Recipient");
  event(row, "authority_check");
  expect(event(row, "approved").events.at(-1)?.verificationIds).toHaveLength(3);
});
it("requires current approval for the exact verification basis and recipient before recording release", () => {
  let row = approved();
  const before = structuredClone(documentStore.read());
  expect(() =>
    event(row, "release_account", { recipientContext: "Different Collector" }),
  ).toThrow("Approved Recipient Context");
  row = event(row, "authority_check");
  expect(() => event(row, "release_account")).toThrow("Current Approval");
  row = event(row, "approved");
  const released = event(row, "release_account");
  expect(released.events.at(-1)?.decisionId).toBe(row.events.at(-1)?.publicId);
  expect(disclosureStatus(released)).toBe("Release Account Recorded");
  expect(documentStore.read()).toEqual(before);
  expect(released).not.toHaveProperty("accessGranted");
});
it("keeps recipient changes in a new version and permits late receipts against an older exact release", () => {
  let row = approved();
  row = event(row, "release_account");
  const release = row.events.at(-1)!;
  row = repository.propose(
    row.publicId,
    selection("Patient — Collector B"),
    1,
    "Later collector request",
    reviewer,
    "new-selection",
  );
  expect(row.packets[0]?.recipientContext).toBe("Patient — Collector A");
  expect(row.packets[1]?.frozenAt).toBeUndefined();
  expect(() => event(row, "release_account")).toThrow(
    "Freeze The Exact Selection",
  );
  const received = event(
    row,
    "receipt_account",
    { relatedReleaseId: release.publicId },
    1,
  );
  expect(received.events.at(-1)?.packetVersion).toBe(1);
  expect(disclosureStatus(received)).toBe("Selection Draft");
  expect(() => event(row, "approved", {}, 1)).toThrow("Latest Selection");
});
it("preserves differing receipt context as evidence and requires the actual same-version release link", () => {
  let row = approved();
  row = event(row, "release_account");
  const release = row.events.at(-1)!;
  expect(() =>
    event(row, "receipt_account", { relatedReleaseId: "unrelated-release" }),
  ).toThrow("Receipt Must Link");
  const received = event(row, "receipt_account", {
    relatedReleaseId: release.publicId,
    recipientContext: "Source Reports Another Collector",
  });
  expect(received.events.at(-1)?.recipientContext).toBe(
    "Source Reports Another Collector",
  );
  expect(disclosureStatus(received)).toBe("Receipt Account Recorded");
  expect(received).not.toHaveProperty("recipientAuthorityVerified");
});
it("rejects stale metadata, cross-patient/duplicate selections and unsupported source attachments", () => {
  let row = request(),
    data = selection();
  expect(() =>
    repository.propose(
      row.publicId,
      { ...data, documents: [...data.documents, ...data.documents] },
      0,
      "",
      reviewer,
      "duplicate",
    ),
  ).toThrow("Document Once");
  documentStore.write({
    version: 1,
    next: 2,
    documents: [{ ...document, patientId: "SVR-PAT-00000002" }],
  });
  expect(() =>
    repository.propose(row.publicId, data, 0, "", reviewer, "other-patient"),
  ).toThrow("Different Patient");
  documentStore.write({ version: 1, next: 2, documents: [document] });
  row = repository.propose(row.publicId, data, 0, "", reviewer, "selection");
  documentStore.write({
    version: 1,
    next: 2,
    documents: [{ ...document, hash: "changed-hash" }],
  });
  expect(() =>
    repository.freeze(row.publicId, 1, reviewer, "stale-file"),
  ).toThrow("Document Metadata Changed");
  expect(() => event(row, "exception", { documentIds: ["file"] })).toThrow();
});
it("guards retry/stale counts and leaves actual patient data and files untouched", () => {
  const row = approved(),
    before = structuredClone(patientStore.read()),
    count = row.events.length,
    data = activity("release_account");
  const once = repository.activity(
    row.publicId,
    data,
    1,
    count,
    reviewer,
    "same-release",
  );
  expect(
    repository.activity(row.publicId, data, 1, count, reviewer, "same-release"),
  ).toEqual(once);
  expect(() =>
    repository.activity(
      row.publicId,
      { ...data, scopeText: "Different" },
      1,
      count,
      reviewer,
      "same-release",
    ),
  ).toThrow("Different Changes");
  expect(() =>
    repository.activity(
      row.publicId,
      activity("exception"),
      1,
      count,
      reviewer,
      "stale",
    ),
  ).toThrow("Sharing Review Changed");
  expect(patientStore.read()).toEqual(before);
  expect(() =>
    repository.propose(
      row.publicId,
      selection(),
      1,
      "",
      reviewer,
      "unexplained",
    ),
  ).toThrow("Change Reason");
});
it("retains sharing evidence but hides it when the actual patient is outside the active clinic scope", () => {
  const row = request(),
    saved = structuredClone(disclosureStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === row.patientId
        ? {
            ...patient,
            facilityIds: ["hospital"],
          }
        : patient,
    ),
  }));
  expect(disclosuresFor(disclosureStore.read(), requester)).toEqual([]);
  expect(disclosureStore.read()).toEqual(saved);
});

it("uses the same readable verification labels for choice, current review and history", () => {
  expect(disclosureVerificationLabel("satisfied")).toBe(
    "Source Reports Satisfied",
  );
  expect(disclosureVerificationLabel("concern")).toBe("Concern Recorded");
  expect(disclosureVerificationLabel("unestablished")).toBe("Not Established");
  expect(disclosureVerificationLabel("not_applicable")).toBe(
    "Not A Verification Account",
  );
  expect(disclosureVerificationOptions.map((option) => option.value)).toEqual([
    "not_applicable",
    "satisfied",
    "concern",
    "unestablished",
  ]);
});

it("shows filename, purpose and recording context for same-named document choices without exposing internal identifiers", () => {
  const copies = [
    {
      ...document,
      publicId: "first-copy",
      at: "2026-12-01T10:00:00Z",
      purpose: "Prior report",
    },
    {
      ...document,
      publicId: "second-copy",
      at: "2026-12-02T10:00:00Z",
      purpose: "Corrected report",
    },
  ];
  const before = structuredClone(copies);
  const choices = sourceDocumentChoices(copies, document.patientId, reviewer);
  expect(choices.map((choice) => choice.value)).toEqual([
    "first-copy",
    "second-copy",
  ]);
  expect(new Set(choices.map((choice) => choice.label)).size).toBe(2);
  expect(choices[0]!.label).toContain(document.name);
  expect(choices[0]!.label).toContain("Prior report");
  expect(choices[1]!.label).toContain("Corrected report");
  expect(choices.every((choice) => choice.label.includes("Recorded"))).toBe(
    true,
  );
  expect(
    choices.every(
      (choice) =>
        !choice.label.includes(document.hash) &&
        !choice.label.includes(choice.value),
    ),
  ).toBe(true);
  expect(copies).toEqual(before);
});
it("does not offer another patient, clinic, business or unavailable patient's document as a source choice", () => {
  const docs = [
    document,
    { ...document, publicId: "other-patient", patientId: "missing-patient" },
    { ...document, publicId: "other-site", facilityId: "hospital" },
    { ...document, publicId: "other-business", organizationId: "riverbend" },
  ];
  expect(sourceDocumentChoices(docs, undefined, reviewer)).toEqual([]);
  expect(sourceDocumentChoices(docs, "missing-patient", reviewer)).toEqual([]);
  expect(
    sourceDocumentChoices(docs, document.patientId, reviewer).map(
      (choice) => choice.value,
    ),
  ).toEqual([document.publicId]);
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === document.patientId
        ? { ...patient, facilityIds: ["hospital"] }
        : patient,
    ),
  }));
  expect(sourceDocumentChoices(docs, document.patientId, reviewer)).toEqual([]);
});
