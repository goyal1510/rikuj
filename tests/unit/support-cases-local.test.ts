import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  supportCaseRepository as repository,
  supportCaseStore,
  supportCasesFor,
} from "../../apps/care/web/src/features/support/case-repository";
import {
  supportCaseEvents,
  supportCaseReview,
  type SupportCaseInput,
  type SupportCaseActivityInput,
} from "../../packages/contracts/care/src/support-case-view";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const owner = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  reporter = { ...owner, actorId: "reception" },
  other = { ...owner, actorId: "doctor" };
const source = {
  sourceName: "Source reported concern",
  sourceTimingText: "Source event timing not independently established",
  evidence: "Fictional source account; no actual complaint",
};
const input: SupportCaseInput = {
  ...source,
  kind: "incident",
  ownerId: "administrator",
  title: "Reported Handoff Concern",
  reportedCategory: "Source category unconfirmed",
  locationContext: "North source desk",
  occurrenceContext: "Source day A; exact time not supplied",
  subjectContext:
    "Reported service concern; affected-person association unestablished",
  narrative: "Source reports interrupted handoff; no cause or blame determined",
  immediateActions: "Immediate action details not supplied",
  responseContext: "Source response channel and authority not established",
  restrictionContext:
    "Reporter and named receiving function; no general chart or staff disclosure",
};
const initial = structuredClone(supportCaseStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  supportCaseStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
const activity = (
  kind: SupportCaseActivityInput["kind"],
  shared = false,
): SupportCaseActivityInput => ({
  ...source,
  kind,
  audience: shared ? "reporter_and_owner" : "owner_only",
  scopeText: "Attributable source account, not adjudication",
  responsibleContext: "Named source function",
  nextWork: "Unresolved source work remains",
  decisionBasis:
    "Source evidence only; no legal or clinical authority inferred",
  documentIds: [],
});
it("separates incident and grievance records without inventing patient identity or admissions", () => {
  const before = structuredClone(patientStore.read()),
    incident = repository.record(input, reporter, "incident"),
    grievance = repository.record(
      { ...input, kind: "grievance", title: "Reported service concern" },
      reporter,
      "grievance",
    );
  expect(incident.publicId).toMatch(/-INC-/);
  expect(grievance.publicId).toMatch(/-GRV-/);
  expect(incident.patientId).toBeUndefined();
  expect(patientStore.read()).toEqual(before);
  expect(incident.events).toEqual([]);
});
it("restricts cases to reporter and named receiving function even when another user shares the clinic and patient", () => {
  const root = repository.record(
    { ...input, patientId: "SVR-PAT-00000001" },
    reporter,
    "root",
  );
  expect(supportCasesFor(supportCaseStore.read(), reporter)).toHaveLength(1);
  expect(supportCasesFor(supportCaseStore.read(), owner)).toHaveLength(1);
  expect(supportCasesFor(supportCaseStore.read(), other)).toEqual([]);
  expect(
    supportCasesFor(supportCaseStore.read(), {
      ...owner,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("clarification", true),
      0,
      other,
      "intruder",
    ),
  ).toThrow("Not Found");
});
it("keeps internal investigation and its evidence out of the reporter history and follow-up counts", () => {
  const root = repository.record(input, reporter, "root"),
    internal = repository.activity(
      root.publicId,
      activity("investigation"),
      0,
      owner,
      "internal",
    );
  expect(supportCaseEvents(internal, owner.actorId)).toHaveLength(1);
  expect(supportCaseEvents(internal, reporter.actorId)).toEqual([]);
  expect(supportCaseReview(internal, reporter.actorId)).toEqual([]);
  const action = repository.activity(
    root.publicId,
    activity("action"),
    1,
    owner,
    "action",
  );
  expect(supportCaseReview(action, owner.actorId)).toContain(
    "Implementation Reported; Effectiveness Review Not Recorded",
  );
  expect(supportCaseReview(action, reporter.actorId)).toEqual([]);
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("clarification", true),
        relatedActivityId: internal.events[0]!.publicId,
      },
      2,
      reporter,
      "private-link",
    ),
  ).toThrow("Unavailable");
});
it("keeps a shared information request and exact reporter reply separate from internal work", () => {
  const root = repository.record(input, reporter, "root"),
    query = repository.activity(
      root.publicId,
      activity("information_request", true),
      0,
      owner,
      "query",
    );
  expect(supportCaseReview(query, reporter.actorId)).toContain(
    "Information Request Awaiting Linked Reply",
  );
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("investigation", true) },
      1,
      reporter,
      "review",
    ),
  ).toThrow("Named Receiving Function");
  const reply = repository.activity(
    root.publicId,
    {
      ...activity("reply", true),
      relatedActivityId: query.events[0]!.publicId,
    },
    1,
    reporter,
    "reply",
  );
  expect(supportCaseReview(reply, owner.actorId)).toEqual([]);
  expect(supportCaseEvents(reply, reporter.actorId)).toHaveLength(2);
});
it("distinguishes preparation, response communication and explicitly linked receipt without leaking private prepared content", () => {
  const root = repository.record(
      { ...input, kind: "grievance" },
      reporter,
      "root",
    ),
    prepared = repository.activity(
      root.publicId,
      activity("response_prepared"),
      0,
      owner,
      "prepare",
    );
  const sent = repository.activity(
    root.publicId,
    {
      ...activity("response_sent", true),
      relatedActivityId: prepared.events[0]!.publicId,
    },
    1,
    owner,
    "sent",
  );
  expect(supportCaseEvents(sent, reporter.actorId).map((e) => e.kind)).toEqual([
    "response_sent",
  ]);
  expect(supportCaseReview(sent, reporter.actorId)).toContain(
    "Response Communication Awaiting Linked Receipt Account",
  );
  const receipt = repository.activity(
    root.publicId,
    {
      ...activity("response_received", true),
      relatedActivityId: sent.events[1]!.publicId,
    },
    2,
    reporter,
    "receipt",
  );
  expect(supportCaseReview(receipt, reporter.actorId)).toEqual([]);
  expect(receipt).not.toHaveProperty("resolved");
  expect(receipt).not.toHaveProperty("patientUnderstood");
});
it("requires action-specific effectiveness evidence and does not treat implementation or one review as universal safety closure", () => {
  const root = repository.record(input, reporter, "root"),
    action = repository.activity(
      root.publicId,
      activity("action"),
      0,
      owner,
      "a",
    );
  let row = repository.activity(
    root.publicId,
    activity("action"),
    1,
    owner,
    "b",
  );
  row = repository.activity(
    root.publicId,
    {
      ...activity("effectiveness"),
      relatedActivityId: action.events[0]!.publicId,
    },
    2,
    owner,
    "review-a",
  );
  expect(supportCaseReview(row, owner.actorId)).toContain(
    "Implementation Reported; Effectiveness Review Not Recorded",
  );
  const resolved = repository.activity(
    root.publicId,
    activity("resolution"),
    3,
    owner,
    "source-resolution",
  );
  expect(resolved.events).toHaveLength(4);
  expect(supportCaseReview(resolved, owner.actorId)).toContain(
    "Implementation Reported; Effectiveness Review Not Recorded",
  );
  expect(resolved).not.toHaveProperty("safetyApproved");
});
it("keeps withdrawal, source resolution and reopening history independent", () => {
  const root = repository.record(input, reporter, "root");
  expect(() =>
    repository.activity(
      root.publicId,
      activity("withdrawal"),
      0,
      owner,
      "owner-withdrawal",
    ),
  ).toThrow("Original Reporter");
  const withdrawn = repository.activity(
    root.publicId,
    activity("withdrawal", true),
    0,
    reporter,
    "withdraw",
  );
  expect(supportCaseReview(withdrawn, owner.actorId)).toContain(
    "Withdrawal Does Not Establish Resolution Or Safety Closure",
  );
  const resolved = repository.activity(
      root.publicId,
      activity("resolution"),
      1,
      owner,
      "resolution",
    ),
    reopened = repository.activity(
      root.publicId,
      activity("reopen"),
      2,
      owner,
      "reopen",
    );
  expect(reopened.events.slice(0, 2)).toEqual(resolved.events);
  expect(reopened.events[0]).toEqual(withdrawn.events[0]);
});
it("blocks unavailable receivers/patients/files and wrong-kind or cross-case response links", () => {
  expect(() =>
    repository.record({ ...input, ownerId: "doctor" }, reporter, "bad-owner"),
  ).toThrow("Receiving Function");
  expect(() =>
    repository.record({ ...input, patientId: "foreign" }, reporter, "patient"),
  ).toThrow("Patient Not Found");
  const root = repository.record(input, reporter, "root"),
    otherCase = repository.record(
      { ...input, title: "Other case" },
      reporter,
      "other",
    ),
    query = repository.activity(
      root.publicId,
      activity("information_request", true),
      0,
      owner,
      "query",
    );
  expect(() =>
    repository.activity(
      otherCase.publicId,
      {
        ...activity("reply", true),
        relatedActivityId: query.events[0]!.publicId,
      },
      0,
      reporter,
      "foreign",
    ),
  ).toThrow("Unavailable");
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("response_received", true),
        relatedActivityId: query.events[0]!.publicId,
      },
      1,
      reporter,
      "wrong-kind",
    ),
  ).toThrow("Exact Earlier Query Or Response Kind");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("clarification", true), documentIds: ["file"] },
      1,
      reporter,
      "file",
    ),
  ).toThrow("General Restricted Case");
});
it("keeps retries, stale history and separate display capabilities without granting real roles", () => {
  const root = repository.record(input, reporter, "root");
  expect(repository.record(input, reporter, "root").publicId).toBe(
    root.publicId,
  );
  expect(() =>
    repository.record({ ...input, title: "Other" }, reporter, "root"),
  ).toThrow("Different Changes");
  const accepted = repository.activity(
    root.publicId,
    activity("acceptance"),
    0,
    owner,
    "accept",
  );
  expect(
    repository.activity(
      root.publicId,
      activity("acceptance"),
      0,
      owner,
      "accept",
    ).events,
  ).toHaveLength(1);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("review" as never),
      0,
      owner,
      "invalid",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      root.publicId,
      activity("investigation"),
      0,
      owner,
      "stale",
    ),
  ).toThrow("History Changed");
  expect(accepted.events[0]?.recordedBy).toBe(owner.actorId);
  expect(
    displayCapabilities("reception").has("care.quality.grievances.search"),
  ).toBe(true);
  expect(displayCapabilities("reception").has("care.work.record")).toBe(false);
});

it("keeps restricted incident and grievance metadata scoped to their own kind and named parties", () => {
  const incident = repository.record(input, reporter, "incident");
  const grievance = repository.record(
    { ...input, kind: "grievance", title: "Reported Service Concern" },
    reporter,
    "grievance",
  );
  const display = {
    capabilities: displayCapabilities(owner.actorId),
    modules: enabledModules(owner.facilityId),
  };
  const nav = (
    key: "support.incidentHistory" | "support.grievanceHistory",
    id: string,
  ) => pageRegistry.recordNavigation(key, { case: id }, display)!;
  const before = structuredClone(supportCaseStore.read());
  expect(
    resolveWorkspaceRecord(
      nav("support.incidentHistory", incident.publicId),
      owner,
    )?.name,
  ).toBe(input.title);
  expect(
    resolveWorkspaceRecord(
      nav("support.incidentHistory", incident.publicId),
      reporter,
    )?.name,
  ).toBe(input.title);
  expect(
    resolveWorkspaceRecord(
      nav("support.grievanceHistory", grievance.publicId),
      owner,
    )?.name,
  ).toBe("Reported Service Concern");
  expect(
    resolveWorkspaceRecord(
      nav("support.incidentHistory", grievance.publicId),
      owner,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(
      nav("support.incidentHistory", incident.publicId),
      other,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("support.incidentHistory", incident.publicId), {
      ...owner,
      facilityId: "jaipur",
    }),
  ).toBeNull();
  expect(recordContextSources.incident_case).toContain(supportCaseStore);
  expect(supportCaseStore.read()).toEqual(before);
});
