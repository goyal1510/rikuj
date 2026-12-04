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
import {
  referralStore,
  referralRepository,
} from "../../apps/care/web/src/features/coordination/referral-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import {
  correctionStore,
  correctionRepository,
} from "../../apps/care/web/src/features/documents/correction-repository";
import { correctionSources } from "../../apps/care/web/src/features/documents/correction-sources";
import {
  disclosureStore,
  disclosureRepository,
} from "../../apps/care/web/src/features/documents/disclosure-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const display = {
  capabilities: displayCapabilities(context.actorId),
  modules: enabledModules(context.facilityId),
};
const patientState = structuredClone(patientStore.read());
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => storage.get(k) ?? null,
    setItem: (k: string, v: string) => storage.set(k, v),
  });
  patientStore.write(structuredClone(patientState));
  referralStore.write({ version: 1, next: 1, rows: [], receipts: {} });
  documentStore.write({ version: 1, next: 1, documents: [] });
  correctionStore.write({ version: 1, next: 1, rows: [], receipts: {} });
  disclosureStore.write({ version: 1, next: 1, rows: [], receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
const capture = () =>
  referralRepository.record(
    {
      patientId: "SVR-PAT-00000001",
      kind: "referral",
      senderContext: "Clinic Doctor",
      destinationContext: "Outside Specialist",
      requestedService: "Specialist Review",
      reason: "Supplied Recommendation",
      decisionContext: "No Receiving Acceptance Yet",
      coordinationContext: "Contact The Receiving Service",
      documentIds: [],
      sourceName: "Referral Note",
      sourceTimingText: "Monday",
      evidence: "Supplied Note Description",
    },
    context,
    "request",
  );
it("keeps referral overview, source history and activity in one named contextual record", () => {
  const row = capture();
  expect(
    pageRegistry.build("records.referral", { referral: row.publicId }),
  ).toBe(`/coordination/referrals/${row.publicId}`);
  expect(
    pageRegistry.match(`/coordination/referrals/${row.publicId}/detail`)?.key,
  ).toBe("records.referralLegacy");
  for (const key of [
    "records.referral",
    "records.referralHistory",
    "records.referralActivity",
    "records.transportFromReferral",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { referral: row.publicId },
      display,
    )!;
    expect(nav.ownerKey).toBe("records.referral");
    expect(nav.directory?.href).toBe("/coordination/referrals");
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Source History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).not.toBe(row.publicId);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBeTruthy();
  }
  expect(recordContextSources.referral).toEqual([referralStore, patientStore]);
  expect(referralStore.read().rows[0]!.events).toEqual([]);
});
it("does not retain names for an unknown record, unavailable patient or different clinic", () => {
  const row = capture();
  const nav = pageRegistry.recordNavigation(
    "records.referral",
    { referral: row.publicId },
    display,
  )!;
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  patientStore.write({ ...patientStore.read(), patients: [] });
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
});
it("keeps source capture unavailable when a reader lacks the specific action capability", () => {
  const readOnly = {
    ...display,
    capabilities: new Set(["care.records.evidence.search"]),
  };
  expect(pageRegistry.isVisible("records.referralHistory", readOnly)).toBe(
    true,
  );
  expect(pageRegistry.isVisible("records.referralActivity", readOnly)).toBe(
    false,
  );
  expect(
    pageRegistry.recordNavigation(
      "records.referralActivity",
      { referral: "unknown" },
      readOnly,
    ),
  ).toBeUndefined();
});

it("keeps document names, related records and correction capture within the exact scoped document", () => {
  const row = {
    publicId: "SVR-DOC-00000001",
    organizationId: "savera",
    facilityId: "north",
    patientId: "SVR-PAT-00000001",
    name: "Referral Letter.txt",
    type: "text/plain",
    size: 25,
    hash: "source-hash",
    purpose: "Referral Context",
    at: "2026-12-04T03:00:00Z",
    actorId: "administrator",
    blobKey: "local-file",
    commandId: "capture",
  };
  documentStore.write({ version: 1, next: 2, documents: [row] });
  expect(
    pageRegistry.build("records.document", { document: row.publicId }),
  ).toBe(`/records/documents/${row.publicId}`);
  expect(
    pageRegistry.match(`/records/documents/${row.publicId}/detail`)?.key,
  ).toBe("records.documentLegacy");
  for (const key of [
    "records.document",
    "records.documentRelated",
    "records.documentCorrectionNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { document: row.publicId },
      display,
    )!;
    expect(nav.ownerKey).toBe("records.document");
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Related Records",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
      "Referral Letter.txt",
    );
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
    ).toBeNull();
  }
  expect(recordContextSources.document).toEqual([documentStore, patientStore]);
  patientStore.write({ ...patientStore.read(), patients: [] });
  const nav = pageRegistry.recordNavigation(
    "records.document",
    { document: row.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)).toBeNull();
  expect(documentStore.read().documents).toEqual([row]);
});

it("keeps correction history and response under a readable request without leaking its name to another actor", () => {
  const source = correctionSources(context, "SVR-PAT-00000001").find(
    (r) => r.source.kind === "patient",
  )!;
  const row = correctionRepository.record(
    {
      source: source.source,
      sourceStamp: source.stamp,
      ownerId: "reception",
      title: "Review Supplied Name",
      requesterContext: "Patient request described by reception",
      requestedChange: "Check supplied spelling",
      reasonText: "Source copy differs",
      sourceName: "Patient Request",
      sourceTimingText: "Monday",
      evidence: "Supplied request account",
    },
    context,
    "correction",
  );
  expect(
    pageRegistry.build("records.correction", { request: row.publicId }),
  ).toBe(`/records/corrections/${row.publicId}`);
  expect(
    pageRegistry.match(`/records/corrections/${row.publicId}/detail`)?.key,
  ).toBe("records.correctionLegacy");
  for (const key of [
    "records.correction",
    "records.correctionHistory",
    "records.correctionActivity",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { request: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Response History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "reception" })?.name,
    ).toBe(row.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
  }
  expect(correctionStore.read().rows[0]!.events).toEqual([]);
  expect(patientStore.read()).toEqual(patientState);
});

it("keeps sharing views and selection capture within one participant-scoped request", () => {
  const row = disclosureRepository.record(
    {
      patientId: "SVR-PAT-00000001",
      reviewerId: "administrator",
      title: "Requested Referral Copy",
      requesterContext: "Patient request described by reception",
      purposeText: "Receiving service review",
      recipientContext: "Named receiving desk",
      recordsContext: "Specific referral attachment",
      sourceName: "Supplied Request",
      sourceTimingText: "Monday",
      evidence: "Request details received",
    },
    { ...context, actorId: "reception" },
    "sharing",
  );
  expect(
    pageRegistry.build("records.releasedetail", { request: row.publicId }),
  ).toBe(`/records/sharing/${row.publicId}`);
  expect(
    pageRegistry.match(`/records/sharing/${row.publicId}/detail`)?.key,
  ).toBe("records.releaseLegacy");
  for (const key of [
    "records.releasedetail",
    "records.releaseCurrentSelection",
    "records.releaseHistory",
    "records.releaseVersions",
    "records.releaseActivity",
    "records.releaseSelection",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { request: row.publicId },
      display,
    )!;
    expect(nav.ownerKey).toBe("records.releasedetail");
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Current Selection",
      "Review History",
      "Selection History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
    const requesterView = resolveWorkspaceRecord(nav, {
      ...context,
      actorId: "reception",
    });
    if (key === "records.releaseSelection") expect(requesterView).toBeNull();
    else expect(requesterView?.name).toBe(row.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
  }
  expect(disclosureStore.read().rows[0]!.packets).toEqual([]);
  expect(disclosureStore.read().rows[0]!.events).toEqual([]);
});
