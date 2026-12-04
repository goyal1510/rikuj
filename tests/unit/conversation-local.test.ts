import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  conversationRepository,
  conversationStore,
  canReadConversation,
} from "../../apps/care/web/src/features/coordination/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { documentStore } from "../../apps/care/web/src/features/documents/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "hospital",
  actorId: "administrator",
};
const nurse = { ...context, actorId: "nurse" };
const doctor = { ...context, actorId: "doctor" };
const initial = [conversationStore.read(), patientStore.read()] as const;
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  conversationStore.write(structuredClone(initial[0]));
  patientStore.write(structuredClone(initial[1]));
  documentStore.write({ version: 1, next: 1, documents: [] });
});
afterEach(() => vi.unstubAllGlobals());
const input = {
  patientId: "SVR-PAT-00000029",
  subject: "Clarify The Supplied Record",
  ownerId: "nurse",
  contextKind: "patient" as const,
  body: "Please Clarify The Missing Source Details",
  documentIds: [],
};
it("connects requester and recipient with exact revision, replay-safe messages and preserved close/reopen history", () => {
  const first = conversationRepository.open(input, context, "open");
  expect(conversationRepository.open(input, context, "open").publicId).toBe(
    first.publicId,
  );
  expect(canReadConversation(first, nurse)).toBe(true);
  expect(canReadConversation(first, doctor)).toBe(false);
  const replied = conversationRepository.record(
    first.publicId,
    1,
    "reply",
    "The Document Is Pending",
    [],
    nurse,
    "reply",
  );
  expect(replied.state).toBe("open");
  expect(() =>
    conversationRepository.record(
      first.publicId,
      1,
      "reply",
      "Stale Draft",
      [],
      context,
      "stale",
    ),
  ).toThrow(/Changed/);
  expect(() =>
    conversationRepository.record(
      first.publicId,
      2,
      "closed",
      "Close",
      [],
      nurse,
      "wrong-close",
    ),
  ).toThrow(/Requester/);
  const closed = conversationRepository.record(
    first.publicId,
    2,
    "closed",
    "Information Received",
    [],
    context,
    "close",
  );
  expect(closed.state).toBe("closed");
  expect(
    conversationRepository.record(
      first.publicId,
      1,
      "reply",
      "The Document Is Pending",
      [],
      nurse,
      "reply",
    ).messages,
  ).toHaveLength(3);
  expect(() =>
    conversationRepository.record(
      first.publicId,
      3,
      "reply",
      "Late Reply",
      [],
      nurse,
      "late",
    ),
  ).toThrow(/State Changed/);
  const reopened = conversationRepository.record(
    first.publicId,
    3,
    "reopened",
    "Further Clarification Needed",
    [],
    context,
    "reopen",
  );
  expect(reopened.publicId).toBe(first.publicId);
  expect(reopened.state).toBe("open");
  expect(reopened.messages.map((row) => row.kind)).toEqual([
    "request",
    "reply",
    "closed",
    "reopened",
  ]);
  expect(conversationStore.read().conversations).toHaveLength(1);
});
it("rejects unrelated patients, sources, sites, recipients and nonparticipant replies", () => {
  expect(() =>
    conversationRepository.open(
      { ...input, ownerId: "reception" },
      context,
      "outside-recipient",
    ),
  ).toThrow(/Assigned To This Site/);
  expect(() =>
    conversationRepository.open(
      { ...input, patientId: "SVR-PAT-00000001" },
      context,
      "outside-patient",
    ),
  ).toThrow(/Patient Not Found/);
  expect(() =>
    conversationRepository.open(
      { ...input, contextKind: "document", contextReference: "DOC-NOT-FOUND" },
      context,
      "wrong-document",
    ),
  ).toThrow(/Not Available/);
  const first = conversationRepository.open(input, context, "open");
  expect(() =>
    conversationRepository.record(
      first.publicId,
      1,
      "reply",
      "Unrelated",
      [],
      doctor,
      "unrelated",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    conversationRepository.record(
      first.publicId,
      1,
      "reply",
      "Wrong Site",
      [],
      { ...context, facilityId: "north" },
      "site",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    conversationRepository.record(
      first.publicId,
      1,
      "reply",
      "",
      [],
      nurse,
      "empty",
    ),
  ).toThrow(/Enter A Reply/);
});

it("connects conversation sections without exposing request names to an unrelated doctor", () => {
  const row = conversationRepository.open(input, context, "navigation");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  expect(pageRegistry.build("records.request", { request: row.publicId })).toBe(
    `/coordination/requests/${row.publicId}`,
  );
  expect(
    pageRegistry.match(`/coordination/requests/${row.publicId}/detail`)?.key,
  ).toBe("records.requestLegacy");
  for (const key of [
    "records.request",
    "records.requestMessages",
    "records.requestReply",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { request: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Conversation",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.subject);
    expect(resolveWorkspaceRecord(nav, nurse)?.name).toBe(input.subject);
    expect(resolveWorkspaceRecord(nav, doctor)).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
    ).toBeNull();
  }
  expect(conversationStore.read().conversations[0]!.messages).toHaveLength(1);
  expect(conversationStore.read().conversations[0]!.revision).toBe(1);
});
