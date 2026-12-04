import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  stewardshipRepository as repository,
  stewardshipStore,
  stewardshipFor,
} from "../../apps/care/web/src/features/configuration/stewardship-repository";
import {
  stewardshipReview,
  type StewardshipInput,
  type StewardshipAccountInput,
} from "../../packages/contracts/care/src/stewardship-view";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
import { disclosureStore } from "../../apps/care/web/src/features/documents/disclosure-repository";
import { selectLocalSourceDocuments } from "../../apps/care/web/src/features/documents/source-selection";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Source Custodian",
  sourceTimingText: "Source time unestablished",
  evidence: "Source account only",
};
const input: StewardshipInput = {
  ...source,
  purpose: "preservation_review",
  title: "Source Copy Review",
  selectionContext: "Specified copies only",
  custodianContext: "Records desk",
  policyContext: "Authority not established",
  periodContext: "Source period unknown",
  documents: [],
};
const initial = structuredClone(stewardshipStore.read());
const document = {
  publicId: "SVR-DOC-STEW",
  organizationId: "savera",
  facilityId: "north",
  patientId: "SVR-PAT-00000001",
  name: "Supplied Copy",
  type: "text/plain",
  size: 8,
  hash: "source-hash",
  purpose: "Source Summary",
  at: "2026-12-01T00:00:00Z",
  actorId: "administrator",
  blobKey: "metadata-only",
  commandId: "original",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  stewardshipStore.write(structuredClone(initial));
  documentStore.write({ version: 1, next: 2, documents: [document] });
});
afterEach(() => vi.unstubAllGlobals());
function account(
  kind: StewardshipAccountInput["kind"],
  relatedActivityId?: string,
): StewardshipAccountInput {
  return {
    ...source,
    kind,
    relatedActivityId,
    scopeText: "This source selection only",
    responsibleContext: "Source custodian",
    recipientContext: "Source recipient or environment uncertain",
    remainingWork: "Verify source authority separately",
    documentIds: [],
  };
}
it("preserves selected metadata without reading, changing, exporting or holding the actual documents", () => {
  const before = structuredClone(documentStore.read()),
    sharing = structuredClone(disclosureStore.read());
  const row = repository.record(
    {
      ...input,
      patientId: document.patientId,
      documents: selectLocalSourceDocuments(
        [document.publicId],
        document.patientId,
        context,
      ),
    },
    context,
    "capture",
  );
  expect(row.documents[0]?.hash).toBe("source-hash");
  expect(row.recordedBy).toBe("administrator");
  expect(documentStore.read()).toEqual(before);
  expect(disclosureStore.read()).toEqual(sharing);
});
it("rejects changed metadata, duplicate selection and a different patient's document", () => {
  const documents = selectLocalSourceDocuments(
    [document.publicId],
    document.patientId,
    context,
  );
  documentStore.write({
    version: 1,
    next: 2,
    documents: [{ ...document, hash: "later-hash" }],
  });
  expect(() =>
    repository.record(
      { ...input, patientId: document.patientId, documents },
      context,
      "stale",
    ),
  ).toThrow(/Metadata Changed/);
  expect(() =>
    selectLocalSourceDocuments(
      [document.publicId, document.publicId],
      document.patientId,
      context,
    ),
  ).toThrow(/Once/);
  expect(() =>
    selectLocalSourceDocuments(
      [document.publicId],
      "SVR-PAT-00000002",
      context,
    ),
  ).toThrow(/Different Patient/);
});
it("separates custodian duty from patient or clinic access", () => {
  repository.record(input, context, "root");
  for (const ctx of [
    { ...context, actorId: "doctor" },
    { ...context, actorId: "reception" },
    { ...context, facilityId: "hospital" },
    { ...context, organizationId: "riverbend" },
  ])
    expect(stewardshipFor(stewardshipStore.read(), ctx)).toEqual([]);
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "denied"),
  ).toThrow(/Not Available/);
});
it("retains independent preservation and export accounts; a linked release does not erase history or enact policy", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(row.publicId, account("hold"), 0, context, "hold");
  const hold = row.events[0]!.publicId;
  expect(stewardshipReview(row)).toContain(
    "Source Preservation Account Needs Custodian Follow-Up",
  );
  row = repository.activity(
    row.publicId,
    account("hold_release", hold),
    1,
    context,
    "release",
  );
  expect(stewardshipReview(row)).not.toContain(
    "Source Preservation Account Needs Custodian Follow-Up",
  );
  row = repository.activity(
    row.publicId,
    account("export"),
    2,
    context,
    "export",
  );
  expect(stewardshipReview(row)).toContain(
    "Export Account Awaiting Linked Receipt",
  );
  expect(stewardshipReview(row)).toContain(
    "Preservation And Export Or Disposition Scope Needs Review",
  );
  row = repository.activity(
    row.publicId,
    account("export_receipt", row.events[2]!.publicId),
    3,
    context,
    "receipt",
  );
  expect(stewardshipReview(row)).not.toContain(
    "Export Account Awaiting Linked Receipt",
  );
  expect(row.events).toHaveLength(4);
});
it("requires exact recovery basis; recording recovery alone never certifies verification", () => {
  let row = repository.record(
    {
      ...input,
      purpose: "recovery_review",
      environmentContext: "Source copy and isolated environment uncertain",
    },
    context,
    "root",
  );
  row = repository.activity(
    row.publicId,
    account("recovery"),
    0,
    context,
    "recover",
  );
  expect(stewardshipReview(row)).toContain(
    "Recovery Account Awaiting Linked Verification",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("verification"),
      1,
      context,
      "no-basis",
    ),
  ).toThrow(/Exact Source Recovery/);
  row = repository.activity(
    row.publicId,
    account("verification", row.events[0]!.publicId),
    1,
    context,
    "verify",
  );
  expect(stewardshipReview(row)).toEqual([]);
});
it("keeps questions and replies separate and rejects another request or wrong-kind basis", () => {
  let row = repository.record(input, context, "one");
  const other = repository.record(input, context, "two");
  row = repository.activity(
    row.publicId,
    account("query"),
    0,
    context,
    "query",
  );
  expect(() =>
    repository.activity(
      other.publicId,
      account("reply", row.events[0]!.publicId),
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  expect(() =>
    repository.activity(
      row.publicId,
      account("verification", row.events[0]!.publicId),
      1,
      context,
      "wrong",
    ),
  ).toThrow(/Exact Preservation/);
  row = repository.activity(
    row.publicId,
    account("reply", row.events[0]!.publicId),
    1,
    context,
    "reply",
  );
  expect(stewardshipReview(row)).toEqual([]);
});
it("guards stale editors and exact retry without duplicating a source account", () => {
  const row = repository.record(input, context, "root");
  expect(repository.record(input, context, "root").publicId).toBe(row.publicId);
  repository.activity(row.publicId, account("review"), 0, context, "one");
  repository.activity(row.publicId, account("review"), 0, context, "one");
  expect(stewardshipStore.read().rows[0]?.events).toHaveLength(1);
  expect(() =>
    repository.activity(
      row.publicId,
      account("clarification"),
      0,
      context,
      "stale",
    ),
  ).toThrow(/History Changed/);
});
it("allows source-only cohorts but keeps export/recovery context and patient document attribution explicit", () => {
  expect(() =>
    repository.record(
      { ...input, purpose: "export_review" },
      context,
      "missing",
    ),
  ).toThrow();
  expect(() =>
    repository.record(
      {
        ...input,
        documents: [{ publicId: "a", name: "a", hash: "b", purpose: "c" }],
      },
      context,
      "no-patient",
    ),
  ).toThrow();
  const row = repository.record(input, context, "cohort");
  expect(row.patientId).toBeUndefined();
  expect(row.documents).toEqual([]);
});

it("resolves stewardship metadata only for its scoped custodian capability without changing the original selection", () => {
  const row = repository.record(input, context, "review");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "admin.stewardshipDocuments",
    { request: row.publicId },
    display,
  )!;
  const before = structuredClone(stewardshipStore.read());
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.stewardship_review).toEqual([stewardshipStore]);
  expect(stewardshipStore.read()).toEqual(before);
});
