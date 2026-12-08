import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { buildReviewData } from "../../apps/care/web/src/features/review-data";
import {
  diagnosticsStore,
  diagnosticsRepository as clinical,
} from "../../apps/care/web/src/features/diagnostics/local-repository";
import { laboratoryStore } from "../../apps/care/web/src/features/laboratory/local-repository";
import {
  labReportStore,
  labReportRepository,
} from "../../apps/care/web/src/features/laboratory/report-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import {
  investigationReportRows,
  investigationSourceLabel,
} from "../../apps/care/web/src/features/diagnostics/report-projection";
import { laboratoryReceiptSources } from "../../apps/care/web/src/features/diagnostics/laboratory-receipt-source";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";

const examples = buildReviewData();
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const doctor = { ...context, actorId: "doctor" };
const association =
  "Same local patient; exact source report intentionally selected for this requested item.";
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  diagnosticsStore.write(structuredClone(examples.diagnosticsStore));
  laboratoryStore.write(structuredClone(examples.laboratoryStore));
  labReportStore.write(structuredClone(examples.labReportStore));
  patientStore.write(structuredClone(examples.patientStore));
  hospitalStore.write(structuredClone(examples.hospitalStore));
});
afterEach(() => vi.unstubAllGlobals());

function setup() {
  const source = labReportStore
    .read()
    .reports.find(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId &&
        row.versions[0]?.issue,
    )!;
  const request = laboratoryStore
    .read()
    .requests.find((row) => row.publicId === source.requestId)!;
  if (request.subject.basis !== "local_patient")
    throw new Error("Expected a local patient fixture");
  const target = clinical.capture(
    {
      patientId: request.subject.patientId,
      items: [{ label: "Clinical Investigation Item" }],
    },
    doctor,
    "clinical-target",
  );
  const item = target.items[0]!;
  const receive = (version = 1, basis = association, scope = context) =>
    clinical.receiveLaboratory(
      target.publicId,
      item.id,
      source.publicId,
      version,
      basis,
      scope,
    );
  return { source, request, target, item, receive };
}

it("receives one exact issued source version, retains its content and keeps receipt separate from review", () => {
  const { source, target, receive } = setup();
  const first = receive();
  expect(first.review).toBeUndefined();
  expect(first.source).toMatchObject({
    kind: "laboratory",
    reportId: source.publicId,
    sourceVersion: 1,
    requestId: source.requestId,
    associationBasis: association,
    snapshot: {
      title: source.versions[0]!.title,
      content: source.versions[0]!.content,
    },
  });
  const after = structuredClone(diagnosticsStore.read());
  expect(receive()).toEqual(first);
  expect(diagnosticsStore.read()).toEqual(after);
  expect(() => receive(1, "Different association after receipt")).toThrow(
    /Original Association Basis/,
  );
  expect(diagnosticsStore.read()).toEqual(after);
  const rows = investigationReportRows(
    diagnosticsStore.read().requests,
    patientStore.read().patients,
    context,
  ).filter((row) => row.requestId === target.publicId);
  expect(rows).toHaveLength(1);
  expect(rows[0]?.review).toBeUndefined();
});

it("requires a separate receipt and review for an amended source version while retaining the original", () => {
  const { source, target, item, receive } = setup();
  const first = receive();
  clinical.review(
    target.publicId,
    item.id,
    first.version,
    "Review of the exact original source recorded; no clinical interpretation asserted.",
    doctor,
  );
  const original = structuredClone(
    diagnosticsStore
      .read()
      .requests.find((row) => row.publicId === target.publicId)!.items[0]!
      .reports[0],
  );
  const v1 = source.versions[0]!;
  labReportRepository.save(
    {
      requestId: source.requestId,
      workIds: v1.workIds,
      title: v1.title,
      sourceReportReference: v1.sourceReportReference,
      content:
        "Amended fictional source content; no clinical result value asserted.",
      sourceAuthor: v1.sourceAuthor,
      sourceContext: v1.sourceContext,
      changeReason: "Source corrected its documentary account",
    },
    context,
    "amended-source",
    source.publicId,
    1,
  );
  expect(() => receive(2)).toThrow(/Issued Laboratory Report/);
  for (const kind of ["verification", "issue"] as const)
    labReportRepository.recordSourceEvent(
      source.publicId,
      2,
      kind,
      "Reporting Laboratory",
      "Fictional amended source timing",
      "Exact source version account",
      context,
      "amended-" + kind,
    );
  const second = receive(2);
  expect(second.version).toBe(2);
  expect(second.source?.sourceVersion).toBe(2);
  expect(second.review).toBeUndefined();
  const records = diagnosticsStore
    .read()
    .requests.find((row) => row.publicId === target.publicId)!.items[0]!
    .reports;
  expect(records[0]).toEqual(original);
  expect(records[0]?.source?.snapshot.content).toBe(v1.content);
  expect(records[1]?.source?.snapshot.content).toContain("Amended fictional");
  const pending = investigationReportRows(
    diagnosticsStore.read().requests,
    patientStore.read().patients,
    context,
  ).filter((row) => row.requestId === target.publicId && !row.review);
  expect(pending.map((row) => row.version)).toEqual([2]);
  const anotherTarget = clinical.capture(
    {
      patientId: target.patientId,
      items: [{ label: "Separately Requested Item" }],
    },
    doctor,
    "another-clinical-target",
  );
  const firstReceiptOfAmendment = clinical.receiveLaboratory(
    anotherTarget.publicId,
    anotherTarget.items[0]!.id,
    source.publicId,
    2,
    association,
    context,
  );
  expect(firstReceiptOfAmendment.version).toBe(1);
  expect(firstReceiptOfAmendment.source?.sourceVersion).toBe(2);
  expect(investigationSourceLabel(firstReceiptOfAmendment)).toContain(
    "Laboratory Source Version 2",
  );
  const nav = pageRegistry.recordNavigation(
    "clinical.reportReview",
    {
      request: anotherTarget.publicId,
      item: anotherTarget.items[0]!.id,
      version: "1",
    },
    {
      capabilities: displayCapabilities("doctor"),
      modules: enabledModules("north"),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, doctor)?.headerTitle).toContain(
    "Receipt Version 1",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...doctor, facilityId: "hospital" }),
  ).toBeNull();
});

it("rejects wrong subjects, source-only identity, other clinics, draft sources and denied duties without receiving anything", () => {
  const { source, request, target, item, receive } = setup();
  const before = structuredClone(diagnosticsStore.read());
  for (const invalid of [
    () => receive(1, ""),
    () => receive(1, "x".repeat(5001)),
    () => receive(0),
    () => receive(1.5),
    () => receive(1, association, doctor),
    () => receive(1, association, { ...context, facilityId: "hospital" }),
    () =>
      clinical.receiveLaboratory(
        target.publicId,
        "missing-item",
        source.publicId,
        1,
        association,
        context,
      ),
  ]) {
    expect(invalid).toThrow();
    expect(diagnosticsStore.read()).toEqual(before);
  }
  const lab = laboratoryStore.read();
  for (const subject of [
    { basis: "local_patient" as const, patientId: "SVR-PAT-00000002" },
    {
      basis: "source_only" as const,
      sourceName: "Same Reported Name",
      sourceIssuer: "Another Register",
    },
  ]) {
    laboratoryStore.write({
      ...lab,
      requests: lab.requests.map((row) =>
        row.publicId === request.publicId ? { ...row, subject } : row,
      ),
    });
    expect(() => receive()).toThrow(/This Patient/);
    expect(diagnosticsStore.read()).toEqual(before);
  }
  laboratoryStore.write(lab);
  const reports = labReportStore.read();
  for (const changed of [
    { ...source, facilityId: "hospital" },
    { ...source, organizationId: "another-business" },
    {
      ...source,
      versions: source.versions.map((version) => ({
        ...version,
        issue: undefined,
      })),
    },
  ]) {
    labReportStore.write({
      ...reports,
      reports: reports.reports.map((row) =>
        row.publicId === source.publicId ? changed : row,
      ),
    });
    expect(() => receive()).toThrow();
    expect(diagnosticsStore.read()).toEqual(before);
  }
  labReportStore.write(reports);
  clinical.cancel(target.publicId, item.id, "Requested item cancelled", doctor);
  const cancelled = structuredClone(diagnosticsStore.read());
  expect(() => receive()).toThrow(/Cancelled/);
  expect(diagnosticsStore.read()).toEqual(cancelled);
});

it("offers only same-patient, same-clinic exact issued versions without using names or test descriptions", () => {
  const { target, source } = setup();
  const reports = labReportStore.read().reports;
  const choices = laboratoryReceiptSources(
    target.patientId,
    laboratoryStore.read().requests,
    reports,
    context,
  );
  expect(
    choices.some(
      (row) => row.reportId === source.publicId && row.version.version === 1,
    ),
  ).toBe(true);
  expect(
    laboratoryReceiptSources(
      target.patientId,
      laboratoryStore.read().requests,
      reports,
      { ...context, facilityId: "hospital" },
    ),
  ).toEqual([]);
  expect(
    laboratoryReceiptSources(
      "missing-patient",
      laboratoryStore.read().requests,
      reports,
      context,
    ),
  ).toEqual([]);
});
