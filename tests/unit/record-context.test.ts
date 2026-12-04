import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { supplyReturnStore } from "../../apps/care/web/src/features/pharmacy/return-repository";
import { supplyStore } from "../../apps/care/web/src/features/pharmacy/supply-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { imagingStore } from "../../apps/care/web/src/features/imaging/local-repository";
import { labReferralStore } from "../../apps/care/web/src/features/laboratory/referral-repository";
import { labReportStore } from "../../apps/care/web/src/features/laboratory/report-repository";
import { laboratoryStore } from "../../apps/care/web/src/features/laboratory/local-repository";
import { diagnosticsStore } from "../../apps/care/web/src/features/diagnostics/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const original = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  });
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  patientStore.write(structuredClone(original));
});
afterEach(() => vi.unstubAllGlobals());
const navigation = (
  key: "patient.detail" | "patient.documents" | "patient.account",
  patient: string,
) =>
  pageRegistry.recordNavigation(
    key,
    { patient },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
it("resolves a record name and current section without exposing the generated reference as a heading", () => {
  const patient = original.patients.find(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("north"),
  )!;
  const model = resolveWorkspaceRecord(
    navigation("patient.documents", patient.publicId),
    context,
  )!;
  expect(model.name).toBe(patient.recordedName);
  expect(model.headerTitle).toBe(
    "Patient Directory > " + patient.recordedName + " > Documents",
  );
  expect(model.headerTitle).not.toContain(patient.publicId);
});
it("never retains a previous name on another patient, unknown record or changed clinic/account", () => {
  const list = original.patients.filter(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("north"),
  );
  const first = resolveWorkspaceRecord(
    navigation("patient.detail", list[0]!.publicId),
    context,
  )!;
  const next = resolveWorkspaceRecord(
    navigation("patient.detail", list[1]!.publicId),
    context,
  )!;
  expect(next.name).not.toBe(first.name);
  expect(
    resolveWorkspaceRecord(navigation("patient.detail", "missing"), context),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation("patient.detail", list[0]!.publicId), {
      ...context,
      organizationId: "riverbend",
      facilityId: "riverbend",
    }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(navigation("patient.detail", list[0]!.publicId), {
      ...context,
      actorId: "reception",
      facilityId: "hospital",
    }),
  ).toBeNull();
});
it("uses a provisional identity description and observes renamed records from their owner", () => {
  const patient = original.patients.find(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("north"),
  )!;
  patientStore.write({
    ...original,
    patients: original.patients.map((p) =>
      p.publicId === patient.publicId
        ? {
            ...p,
            recordedName: undefined,
            identityDescription: "Person Accompanied By A Neighbour",
          }
        : p,
    ),
  });
  expect(
    resolveWorkspaceRecord(
      navigation("patient.detail", patient.publicId),
      context,
    )?.name,
  ).toBe("Person Accompanied By A Neighbour");
  patientStore.write({
    ...original,
    patients: original.patients.map((p) =>
      p.publicId === patient.publicId
        ? { ...p, recordedName: "Updated Source Name" }
        : p,
    ),
  });
  expect(
    resolveWorkspaceRecord(
      navigation("patient.detail", patient.publicId),
      context,
    )?.headerTitle,
  ).toBe("Patient Directory > Updated Source Name > Overview");
});
it("does not reuse a stale privileged page descriptor after the account changes", () => {
  const patient = original.patients.find(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("north"),
  )!;
  expect(
    resolveWorkspaceRecord(navigation("patient.account", patient.publicId), {
      ...context,
      actorId: "reception",
    }),
  ).toBeNull();
});
it("resolves stay names through the exact stay patient and preserves all source data", () => {
  const scope = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "doctor",
  };
  const stay = hospitalStore.read().cases[0]!,
    before = structuredClone(hospitalStore.read());
  const nav = pageRegistry.recordNavigation(
    "hospital.medicines",
    { stay: stay.publicId },
    {
      capabilities: displayCapabilities("doctor"),
      modules: enabledModules("hospital"),
    },
  )!;
  const model = resolveWorkspaceRecord(nav, scope)!;
  expect(model.headerTitle).toContain(" > Stay Medicine Record");
  expect(model.headerTitle).not.toContain(stay.publicId);
  expect(hospitalStore.read()).toEqual(before);
});
it("provides a stable subscribable snapshot without changing record data and cleans up its listener", () => {
  const notify = vi.fn(),
    stop = patientStore.subscribe(notify),
    before = patientStore.snapshot();
  expect(patientStore.snapshot()).toBe(before);
  patientStore.write(structuredClone(original));
  expect(notify).toHaveBeenCalledTimes(1);
  stop();
  patientStore.write(structuredClone(original));
  expect(notify).toHaveBeenCalledTimes(1);
  expect(window.addEventListener).toHaveBeenCalledWith(
    "storage",
    expect.any(Function),
  );
  expect(window.removeEventListener).toHaveBeenCalledWith(
    "storage",
    expect.any(Function),
  );
});

it("resolves investigation names through their scoped registration without changing source history", () => {
  const scope = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "doctor",
  };
  const patient = original.patients.find(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("hospital"),
  )!;
  diagnosticsStore.write({
    version: 1,
    next: 2,
    requests: [
      {
        publicId: "INV-1",
        caseId: "stay-source",
        patientId: patient.publicId,
        organizationId: "savera",
        facilityId: "hospital",
        requestedAt: "2026-12-04T01:00:00Z",
        requestedBy: "doctor",
        items: [],
      },
    ],
  });
  const nav = pageRegistry.recordNavigation(
    "clinical.requestHistory",
    { request: "INV-1" },
    {
      capabilities: displayCapabilities("doctor"),
      modules: enabledModules("hospital"),
    },
  )!;
  const before = structuredClone(diagnosticsStore.read());
  expect(resolveWorkspaceRecord(nav, scope)?.name).toBe(patient.recordedName);
  expect(
    resolveWorkspaceRecord(nav, { ...scope, facilityId: "north" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...scope, actorId: "unknown" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, scope),
  ).toBeNull();
  patientStore.write({
    ...original,
    patients: original.patients.map((p) =>
      p.publicId === patient.publicId ? { ...p, facilityIds: ["north"] } : p,
    ),
  });
  expect(resolveWorkspaceRecord(nav, scope)).toBeNull();
  expect(diagnosticsStore.read()).toEqual(before);
});

it("allows source-described laboratory subjects without inventing local registration, but preserves exact scope", () => {
  const row = {
    publicId: "LAB-1",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Outside Request Subject",
      sourceIssuer: "Lakeside Clinic",
    },
    sourceDescription: "Outside requisition",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    items: [{ publicId: "item-1", name: "Requested Investigation" }],
  };
  laboratoryStore.write({
    version: 1,
    requests: [row],
    specimens: [],
    work: [],
    next: 2,
    receipts: {},
  });
  const nav = pageRegistry.recordNavigation(
    "lab.requestItems",
    { request: row.publicId },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
  const before = structuredClone(laboratoryStore.read());
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Outside Request Subject",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "unknown" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  laboratoryStore.write({
    ...before,
    requests: [
      {
        ...row,
        subject: { basis: "local_patient", patientId: "missing-patient" },
      },
    ],
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(before.requests[0]?.subject).toEqual(row.subject);
});

it("requires the exact readable laboratory request before naming a source-only specimen", () => {
  const request = {
    publicId: "LAB-SOURCE",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Source Person",
      sourceIssuer: "Lakeside",
    },
    sourceDescription: "Requisition",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    items: [{ publicId: "item", name: "Requested Test" }],
  };
  const specimen = {
    publicId: "SPC-1",
    requestId: request.publicId,
    organizationId: "savera",
    facilityId: "north",
    itemIds: ["item"],
    labelText: "Lakeside Specimen A",
    materialText: "Source-described material",
    collectorUnknownReason: "Not supplied",
    collectionTimingText: "Earlier today",
    sourceContext: "Collection account",
    recordedAt: "2026-12-04T03:00:00Z",
    recordedBy: "administrator",
    events: [],
  };
  laboratoryStore.write({
    version: 1,
    requests: [request],
    specimens: [specimen],
    work: [],
    next: 3,
    receipts: {},
  });
  const nav = pageRegistry.recordNavigation(
    "lab.specimenHistory",
    { specimen: "SPC-1" },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
  const before = structuredClone(laboratoryStore.read());
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Lakeside Specimen A",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  laboratoryStore.write({
    ...before,
    requests: [{ ...request, facilityId: "hospital" }],
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(before.specimens[0]?.events).toEqual([]);
});

it("names a report only while its exact source request remains readable and observes both stores", () => {
  const request = {
    publicId: "LAB-REPORT",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Outside Person",
      sourceIssuer: "Lakeside",
    },
    sourceDescription: "Requisition",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    items: [{ publicId: "item", name: "Test" }],
  };
  laboratoryStore.write({
    version: 1,
    requests: [request],
    specimens: [],
    work: [],
    next: 2,
    receipts: {},
  });
  const report = {
    publicId: "LBR-1",
    requestId: request.publicId,
    organizationId: "savera",
    facilityId: "north",
    versions: [
      {
        version: 1,
        requestId: request.publicId,
        workIds: ["work"],
        title: "Lakeside Report",
        content: "Source content",
        sourceAuthor: "Source Author",
        sourceContext: "Original source",
        recordedAt: "2026-12-04T03:00:00Z",
        recordedBy: "administrator",
      },
    ],
  };
  labReportStore.write({
    version: 1,
    next: 2,
    reports: [report],
    receipts: {},
  });
  const nav = pageRegistry.recordNavigation(
    "lab.reportVersions",
    { report: report.publicId },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("Lakeside Report");
  expect(recordContextSources.lab_report).toContain(labReportStore);
  expect(recordContextSources.lab_report).toContain(laboratoryStore);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  laboratoryStore.write({ ...laboratoryStore.read(), requests: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(labReportStore.read().reports[0]?.versions).toEqual(report.versions);
});

it("keeps outside referral snapshot names while requiring the exact currently readable request", () => {
  const request = {
    publicId: "LAB-OUT",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Outside Person",
      sourceIssuer: "Lakeside",
    },
    sourceDescription: "Requisition",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    items: [{ publicId: "item", name: "Test" }],
  };
  laboratoryStore.write({
    version: 1,
    requests: [request],
    specimens: [],
    work: [],
    next: 2,
    receipts: {},
  });
  const row = {
    publicId: "LRF-1",
    organizationId: "savera",
    facilityId: "north",
    requestId: request.publicId,
    itemId: "item",
    title: "Lakeside Outside Work",
    destination: "Outside Laboratory",
    scopeText: "Named item only",
    materialContext: "No local material linked",
    specimenIds: [],
    expectedSourceStamp: "captured-source",
    sourceName: "Source Clerk",
    sourceTimingText: "Earlier",
    evidence: "Source request",
    recordedAt: "2026-12-04T03:00:00Z",
    recordedBy: "administrator",
    subjectLabel: "Original Outside Person",
    itemName: "Original Test",
    requestSource: "Original request",
    specimenSnapshots: [],
    events: [],
  };
  labReferralStore.write({ version: 1, next: 2, rows: [row], receipts: {} });
  const nav = pageRegistry.recordNavigation(
    "lab.referralHistory",
    { referral: row.publicId },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  laboratoryStore.write({ ...laboratoryStore.read(), requests: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(labReferralStore.read().rows[0]?.subjectLabel).toBe(
    "Original Outside Person",
  );
  expect(labReferralStore.read().rows[0]?.events).toEqual([]);
});

it("resolves imaging source-only subjects without registration and keeps request events untouched", () => {
  const row = {
    publicId: "IMR-1",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Source Imaging Subject",
      sourceIssuer: "Lakeside",
    },
    examination: "Requested Examination",
    sourceContext: "Original requisition",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    events: [],
  };
  imagingStore.write({
    version: 1,
    next: 2,
    requests: [row],
    studies: [],
    reports: [],
    receipts: {},
  });
  const nav = pageRegistry.recordNavigation(
    "imaging.requestStudies",
    { request: row.publicId },
    {
      capabilities: displayCapabilities("administrator"),
      modules: enabledModules("north"),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Source Imaging Subject",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "unknown" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  imagingStore.write({
    ...imagingStore.read(),
    requests: [
      {
        ...row,
        subject: { basis: "local_patient", patientId: "missing-patient" },
      },
    ],
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(imagingStore.read().requests[0]?.events).toEqual([]);
});

it("requires the full imaging artifact→study→readable request chain and preserves unknown actual side", () => {
  const request = {
    publicId: "IMR-SOURCE",
    organizationId: "savera",
    facilityId: "north",
    subject: {
      basis: "source_only" as const,
      sourceName: "Outside Imaging Subject",
      sourceIssuer: "Lakeside",
    },
    examination: "Requested Imaging",
    requestedSide: "Left",
    sourceContext: "Request",
    recordedAt: "2026-12-04T02:00:00Z",
    recordedBy: "administrator",
    events: [],
  };
  const study = {
    publicId: "IMG-1",
    requestId: request.publicId,
    organizationId: "savera",
    facilityId: "north",
    examination: "Source Study",
    completion: "partial" as const,
    performerUnknownReason: "Not supplied",
    sourceTimingText: "Earlier",
    sourceOutcome: "Partial source account",
    sourceContext: "Source record",
    recordedAt: "2026-12-04T03:00:00Z",
    recordedBy: "administrator",
  };
  const report = {
    publicId: "IRP-1",
    studyId: study.publicId,
    organizationId: "savera",
    facilityId: "north",
    title: "Supplied Source Report",
    sourceIssuer: "Lakeside",
    sourceVersionText: "Original source artifact",
    sourceIssueContext: "Supplied issue account",
    content: "Source content",
    recordedAt: "2026-12-04T04:00:00Z",
    recordedBy: "administrator",
  };
  imagingStore.write({
    version: 1,
    next: 4,
    requests: [request],
    studies: [study],
    reports: [report],
    receipts: {},
  });
  const display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("north"),
  };
  const studyNav = pageRegistry.recordNavigation(
    "imaging.study",
    { study: study.publicId },
    display,
  )!;
  const reportNav = pageRegistry.recordNavigation(
    "imaging.report",
    { report: report.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(studyNav, context)?.name).toBe("Source Study");
  expect(resolveWorkspaceRecord(reportNav, context)?.name).toBe(
    "Supplied Source Report",
  );
  expect(
    resolveWorkspaceRecord(reportNav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  const before = structuredClone(imagingStore.read());
  imagingStore.write({ ...before, studies: [] });
  expect(resolveWorkspaceRecord(reportNav, context)).toBeNull();
  imagingStore.write({ ...before, requests: [] });
  expect(resolveWorkspaceRecord(studyNav, context)).toBeNull();
  expect(resolveWorkspaceRecord(reportNav, context)).toBeNull();
  expect(before.studies[0]).not.toHaveProperty("actualSide");
  expect(before.requests[0]?.requestedSide).toBe("Left");
  expect(before.reports[0]?.content).toBe("Source content");
});

it("keeps prepared supply navigation independent of handover and a currently available prescription, without crossing patient scope", () => {
  const patient = original.patients.find(
    (p) =>
      p.organizationId === context.organizationId &&
      p.facilityIds.includes(context.facilityId),
  )!;
  const supply = {
    publicId: "SUP-1",
    patientId: patient.publicId,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    prescriptionId: "unavailable-historical-source",
    prescriptionVersion: 1,
    lineId: "source-line",
    suppliedDescription: "Source Product",
    quantity: "2",
    unitText: "Source Unit",
    sourceParty: "Source Pharmacy",
    sourceTimingText: "Earlier",
    sourceContext: "Supplied note",
    matchBasis: "Exact source instruction",
    recordedAt: "2026-12-04T04:00:00Z",
    recordedBy: context.actorId,
  };
  supplyStore.write({ version: 1, next: 2, supplies: [supply], receipts: {} });
  const nav = pageRegistry.recordNavigation(
    "pharmacy.supplyReturns",
    { supply: supply.publicId },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(nav.family).toBe("pharmacy_supply");
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Dispensing > Source Product > Returns",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(supplyStore.read().supplies[0]?.handover).toBeUndefined();
  patientStore.write({
    ...original,
    patients: original.patients.filter((p) => p.publicId !== patient.publicId),
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
});
it("routes supply sections and actions to one exact record context", () => {
  const display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("north"),
  };
  const nav = pageRegistry.recordNavigation(
    "pharmacy.returnForSupply",
    { supply: "SUP-1" },
    display,
  )!;
  expect(nav.family).toBe("pharmacy_supply");
  expect(nav.recordId).toBe("SUP-1");
  expect(pageRegistry.build("pharmacy.detail", { supply: "SUP-1" })).toBe(
    "/pharmacy/supplies/SUP-1",
  );
  expect(nav.sections.map((s) => s.key)).toContain("pharmacy.supplyHandover");
  expect(recordContextSources.pharmacy_supply).toEqual([
    supplyStore,
    patientStore,
  ]);
});

it("keeps a return on its exact readable supply and patient rather than matching a reference across clinics", () => {
  const patient = original.patients.find(
    (p) =>
      p.organizationId === context.organizationId &&
      p.facilityIds.includes(context.facilityId),
  )!;
  const supply = {
    publicId: "SUP-return",
    patientId: patient.publicId,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    prescriptionId: "historical",
    prescriptionVersion: 1,
    lineId: "line",
    suppliedDescription: "Source Product",
    quantity: "2",
    unitText: "Source Unit",
    sourceParty: "Pharmacy",
    sourceTimingText: "Earlier",
    sourceContext: "Source preparation",
    matchBasis: "Exact source",
    recordedAt: "2026-12-04T04:00:00Z",
    recordedBy: context.actorId,
  };
  const request = {
    publicId: "RET-1",
    supplyId: supply.publicId,
    patientId: patient.publicId,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    requestedQuantity: "1",
    requestedUnit: "Source Unit",
    sourceParty: "Patient",
    sourceTimingText: "Later",
    reason: "Source request",
    sourceContext: "Source note",
    recordedAt: "2026-12-04T05:00:00Z",
    recordedBy: context.actorId,
  };
  supplyStore.write({ version: 1, next: 2, supplies: [supply], receipts: {} });
  supplyReturnStore.write({
    version: 1,
    next: 2,
    requests: [request],
    receipts: {},
  });
  const nav = pageRegistry.recordNavigation(
    "pharmacy.returnReceipt",
    { return: request.publicId },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Pharmacy Returns > Source Product · Return > Receipt",
  );
  expect(nav.sections.map((s) => s.title)).toEqual(["Request", "Receipt"]);
  expect(supplyReturnStore.read().requests[0]?.receipt).toBeUndefined();
  const before = structuredClone(supplyReturnStore.read());
  supplyStore.write({
    version: 1,
    next: 2,
    supplies: [{ ...supply, facilityId: "hospital" }],
    receipts: {},
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  supplyStore.write({
    version: 1,
    next: 2,
    supplies: [{ ...supply, patientId: "different-patient" }],
    receipts: {},
  });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(supplyReturnStore.read()).toEqual(before);
  expect(recordContextSources.pharmacy_return).toEqual([
    supplyReturnStore,
    supplyStore,
    patientStore,
  ]);
});
