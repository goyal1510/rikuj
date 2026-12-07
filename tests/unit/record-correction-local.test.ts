import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  correctionRepository as repository,
  correctionStore,
  correctionsFor,
} from "../../apps/care/web/src/features/documents/correction-repository";
import {
  correctionSources,
  correctionSourceChoiceLabel,
  correctionOwners,
} from "../../apps/care/web/src/features/documents/correction-sources";
import {
  patientRepository,
  patientStore,
} from "../../apps/care/web/src/features/patients/local-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import {
  clinicalRepository,
  clinicalStore,
} from "../../apps/care/web/src/features/clinical/local-repository";
import { registrationFromPatient } from "../../packages/contracts/care/src/patient-view";
import {
  correctionStatus,
  type CorrectionInput,
  type CorrectionActivityInput,
  type CorrectionSnapshot,
} from "../../packages/contracts/care/src/correction-view";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const admin = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  owner = { ...admin, actorId: "reception" },
  doctor = { ...admin, actorId: "doctor" },
  source = {
    sourceName: "Requester account",
    sourceTimingText: "Source timing not established",
    evidence: "Supplied correction context",
  };
const snapshots = [
  structuredClone(patientStore.read()),
  structuredClone(documentStore.read()),
  structuredClone(clinicalStore.read()),
  structuredClone(correctionStore.read()),
] as const;
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  patientStore.write(structuredClone(snapshots[0]));
  documentStore.write(structuredClone(snapshots[1]));
  clinicalStore.write(structuredClone(snapshots[2]));
  correctionStore.write(structuredClone(snapshots[3]));
});
afterEach(() => vi.unstubAllGlobals());
const original = () =>
  correctionSources(admin, "SVR-PAT-00000001").find(
    (row) => row.source.kind === "patient",
  )!;
function input(
  snapshot: CorrectionSnapshot,
  ownerId = "reception",
): CorrectionInput {
  return {
    ...source,
    source: snapshot.source,
    sourceStamp: snapshot.stamp,
    ownerId,
    title: "Review Supplied Particulars",
    requesterContext:
      "Patient supplied a correction request; actual authority not assumed",
    requestedChange: "Review the stated spelling against supplied evidence",
    reasonText: "Different particulars in source copy",
  };
}
function activity(
  kind: CorrectionActivityInput["kind"],
): CorrectionActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Own attributed response and reason",
    outcomeText: "Remaining owner and scope explicit",
    documentIds: [],
  };
}
it("captures exact source/owner context without rewriting patient, documents or signed notes", () => {
  const before = [
      structuredClone(patientStore.read()),
      structuredClone(documentStore.read()),
      structuredClone(clinicalStore.read()),
    ],
    row = repository.record(input(original()), admin, "request");
  expect(correctionStatus(row)).toBe("Awaiting Owner");
  expect(row.snapshot.source).toEqual({
    kind: "patient",
    id: "SVR-PAT-00000001",
    version: 1,
  });
  expect([
    patientStore.read(),
    documentStore.read(),
    clinicalStore.read(),
  ]).toEqual(before);
});
it("keeps requester response separate from owner acceptance and requires acceptance before decision", () => {
  const row = repository.record(input(original()), admin, "request");
  expect(() =>
    repository.activity(
      row.publicId,
      activity("accepted"),
      0,
      admin,
      "impersonate",
    ),
  ).toThrow("Named Source Owner");
  expect(() =>
    repository.activity(row.publicId, activity("decision"), 0, owner, "early"),
  ).toThrow("Accept The Correction Request");
  repository.activity(row.publicId, activity("accepted"), 0, owner, "accept");
  const decided = repository.activity(
    row.publicId,
    activity("decision"),
    1,
    owner,
    "decision",
  );
  expect(correctionStatus(decided)).toBe("Source Decision Account");
  expect(patientRepository.get(admin, "SVR-PAT-00000001")?.revision).toBe(1);
});
it("links only a real later patient revision produced by the owning edit path", () => {
  const snapshot = original(),
    row = repository.record(input(snapshot), admin, "request");
  repository.activity(row.publicId, activity("accepted"), 0, owner, "accept");
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...activity("result_linked"),
        resultSource: snapshot.source,
        resultStamp: snapshot.stamp,
      },
      1,
      owner,
      "same",
    ),
  ).toThrow("Compatible Later Result");
  const patient = patientRepository.get(owner, snapshot.patientId)!;
  patientRepository.update(
    patient.publicId,
    {
      ...registrationFromPatient(patient),
      recordedName: "Asha Sharma — Source Clarification",
    },
    owner,
    1,
    "source-edit",
  );
  const result = correctionSources(owner, snapshot.patientId).find(
    (source) => source.source.kind === "patient",
  )!;
  const linked = repository.activity(
    row.publicId,
    {
      ...activity("result_linked"),
      resultSource: result.source,
      resultStamp: result.stamp,
    },
    1,
    owner,
    "result",
  );
  expect(correctionStatus(linked)).toBe("Result Record Linked");
  expect(linked.snapshot).toEqual(snapshot);
  expect(linked.events.at(-1)?.resultSnapshot?.source).toEqual({
    kind: "patient",
    id: patient.publicId,
    version: 2,
  });
  expect(() =>
    repository.activity(row.publicId, activity("accepted"), 2, owner, "reopen"),
  ).toThrow("New Request");
});
it("preserves stale source/editor guards, replay and cross-patient result boundaries", () => {
  const snapshot = original(),
    data = input(snapshot),
    row = repository.record(data, admin, "request");
  expect(repository.record(data, admin, "request")).toEqual(row);
  expect(() =>
    repository.record({ ...data, title: "Different" }, admin, "request"),
  ).toThrow("Different Changes");
  repository.activity(row.publicId, activity("accepted"), 0, owner, "accept");
  expect(() =>
    repository.activity(row.publicId, activity("declined"), 0, owner, "stale"),
  ).toThrow("Correction History Changed");
  const patient = patientRepository.get(owner, snapshot.patientId)!;
  patientRepository.update(
    patient.publicId,
    registrationFromPatient(patient),
    owner,
    1,
    "revision",
  );
  expect(() => repository.record(data, admin, "stale-source")).toThrow(
    "Source Changed",
  );
  const other = correctionSources(owner, "SVR-PAT-00000002")[0]!;
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...activity("result_linked"),
        resultSource: other.source,
        resultStamp: other.stamp,
      },
      1,
      owner,
      "wrongpatient",
    ),
  ).toThrow("Compatible Later Result");
});
it("routes signed clinical-note corrections to their author and links a signed addendum without overwriting the original", () => {
  clinicalStore.write({
    version: 1,
    next: 2,
    receipts: {},
    consultations: [
      {
        publicId: "SVR-CON-CASE",
        organizationId: "savera",
        facilityId: "north",
        patientId: "SVR-PAT-00000001",
        attendanceId: "source-attendance",
        clinicianId: "doctor",
        startedAt: "2026-12-01T00:00:00Z",
        notes: [
          {
            publicId: "SVR-NTE-ORIGINAL",
            version: 1,
            bodyText: "Original signed note",
            kind: "consultation",
            authorId: "doctor",
            authoredAt: "2026-12-01T00:00:00Z",
            attestation: { actorId: "doctor", at: "2026-12-01T00:10:00Z" },
          },
        ],
      },
    ],
  });
  const snapshot = correctionSources(admin).find(
    (row) => row.source.kind === "clinical_note",
  )!;
  expect(correctionOwners(snapshot, admin).map((row) => row.id)).toEqual([
    "doctor",
  ]);
  expect(() =>
    repository.record(input(snapshot, "administrator"), admin, "wrong-owner"),
  ).toThrow("Eligible Source Owner");
  const row = repository.record(input(snapshot, "doctor"), admin, "request");
  repository.activity(row.publicId, activity("accepted"), 0, doctor, "accept");
  const note = clinicalRepository.save(
    "SVR-CON-CASE",
    {
      bodyText: "Attributable correction addendum",
      kind: "addendum",
      reason: "Source clarification",
    },
    1,
    doctor,
    "addendum",
  );
  clinicalRepository.sign("SVR-CON-CASE", note.publicId, doctor, "sign");
  const result = correctionSources(doctor).find(
    (row) => row.source.kind === "clinical_note" && row.source.version === 2,
  )!;
  repository.activity(
    row.publicId,
    {
      ...activity("result_linked"),
      resultSource: result.source,
      resultStamp: result.stamp,
    },
    1,
    doctor,
    "result",
  );
  expect(clinicalStore.read().consultations[0]?.notes[0]?.bodyText).toBe(
    "Original signed note",
  );
});
it("keeps source documents immutable and links a separately recorded replacement for the same patient", () => {
  const originalDoc = {
    publicId: "SVR-DOC-A",
    organizationId: "savera",
    facilityId: "north",
    patientId: "SVR-PAT-00000001",
    name: "Original Source Copy",
    type: "text/plain",
    size: 8,
    hash: "original-hash",
    purpose: "Original supplied purpose",
    at: "2026-12-01T00:00:00Z",
    actorId: "administrator",
    blobKey: "metadata-only-test",
    commandId: "source",
  };
  documentStore.write({ version: 1, next: 2, documents: [originalDoc] });
  const snapshot = correctionSources(admin).find(
      (row) => row.source.kind === "document",
    )!,
    row = repository.record(input(snapshot, "administrator"), admin, "request");
  repository.activity(row.publicId, activity("accepted"), 0, admin, "accept");
  documentStore.write({
    version: 1,
    next: 3,
    documents: [
      originalDoc,
      {
        ...originalDoc,
        publicId: "SVR-DOC-B",
        name: "Separately Supplied Revised Copy",
        hash: "new-hash",
        commandId: "replacement",
      },
    ],
  });
  const result = correctionSources(admin).find(
    (row) => row.source.kind === "document" && row.source.id === "SVR-DOC-B",
  )!;
  repository.activity(
    row.publicId,
    {
      ...activity("result_linked"),
      resultSource: result.source,
      resultStamp: result.stamp,
    },
    1,
    admin,
    "result",
  );
  expect(documentStore.read().documents[0]).toEqual(originalDoc);
});
it("keeps source/request/site boundaries and unsupported attachments explicit", () => {
  const row = repository.record(input(original()), admin, "request");
  expect(
    correctionsFor(correctionStore.read(), {
      ...admin,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(correctionsFor(correctionStore.read(), doctor)).toEqual([]);
  expect(() =>
    repository.record(input(original(), "nurse"), admin, "receiver"),
  ).toThrow("Eligible Source Owner");
  expect(() =>
    repository.activity(
      row.publicId,
      { ...activity("accepted"), documentIds: ["file"] },
      0,
      owner,
      "file",
    ),
  ).toThrow();
});
it("does not expose clinical follow-up creation when shared record-task capability is enabled", () => {
  for (const actor of ["administrator", "reception", "nurse"]) {
    const context = {
      capabilities: displayCapabilities(actor),
      modules: enabledModules(actor === "nurse" ? "hospital" : "north"),
    };
    expect(pageRegistry.isVisible("records.correctionNew", context)).toBe(true);
    expect(pageRegistry.isVisible("clinical.followUpNew", context)).toBe(false);
  }
  expect(
    pageRegistry.isVisible("clinical.followUpNew", {
      capabilities: displayCapabilities("doctor"),
      modules: enabledModules("north"),
    }),
  ).toBe(true);
});
it("retains correction history but hides it when its actual patient leaves the active clinic scope", () => {
  const row = repository.record(input(original()), admin, "scope-review");
  const saved = structuredClone(correctionStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === row.snapshot.patientId
        ? {
            ...patient,
            facilityIds: ["hospital"],
          }
        : patient,
    ),
  }));
  expect(correctionsFor(correctionStore.read(), admin)).toEqual([]);
  expect(correctionStore.read()).toEqual(saved);
});

it("distinguishes repeated document filenames by patient and recording time without changing source identity", () => {
  const people = patientRepository.list(admin).slice(0, 2);
  expect(people).toHaveLength(2);
  const documents = [people[0]!, people[1]!, people[0]!].map(
    (patient, index) => ({
      publicId: `source-copy-${index}`,
      organizationId: admin.organizationId,
      facilityId: admin.facilityId,
      patientId: patient.publicId,
      name: "Previous Report.txt",
      type: "text/plain",
      size: 8,
      hash: `source-hash-${index}`,
      purpose: "Previous report supplied",
      at: index === 2 ? "2026-12-02T00:00:00Z" : "2026-12-01T00:00:00Z",
      actorId: admin.actorId,
      blobKey: "metadata-only-test",
      commandId: `upload-${index}`,
    }),
  );
  documentStore.write({ version: 1, next: 4, documents });
  const before = structuredClone(documentStore.read());
  const sources = correctionSources(admin).filter(
    (row) => row.source.kind === "document",
  );
  const labels = sources.map(correctionSourceChoiceLabel);
  expect(new Set(labels).size).toBe(3);
  expect(
    labels.every(
      (label) =>
        label.includes("Previous Report.txt") && label.includes("Recorded"),
    ),
  ).toBe(true);
  expect(
    labels.every(
      (label) =>
        !label.includes("source-copy-") && !label.includes("source-hash-"),
    ),
  ).toBe(true);
  sources.forEach((row) =>
    expect(correctionSourceChoiceLabel(row)).toContain(row.patientName),
  );
  expect(
    correctionSources(admin, people[0]!.publicId).filter(
      (row) => row.source.kind === "document",
    ),
  ).toHaveLength(2);
  expect(sources[0]!.source.id).toBe(documents[0]!.publicId);
  expect(documentStore.read()).toEqual(before);
});
