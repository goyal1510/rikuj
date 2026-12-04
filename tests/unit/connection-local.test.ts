import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  connectionRepository,
  connectionStore,
  connectionsFor,
  deliveryCaseRepository as repository,
  deliveryCaseStore,
  deliveryCasesFor,
} from "../../apps/care/web/src/features/configuration/connection-repository";
import {
  connectionSchema,
  deliverySourceOutcome,
  deliveryReview,
  type ConnectionInput,
  type DeliveryCaseInput,
  type DeliveryAccountInput,
} from "../../packages/contracts/care/src/connection-view";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Source integration desk",
  sourceTimingText: "Source time not independently established",
  evidence: "Fictional metadata statement; no payload or live provider access",
};
const input: ConnectionInput = {
  ...source,
  name: "Reference Lab Metadata",
  providerContext: "Source laboratory exchange purpose",
  origin: "https://lab.example",
  accountContext: "Source account alias A, North owning entity",
  scopeText: "Described source report exchange only; no patient data supplied",
  readinessContext: "Source setup unverified; no live probe or credentials",
};
const initial = structuredClone(connectionStore.read()),
  exceptions = structuredClone(deliveryCaseStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  connectionStore.write(structuredClone(initial));
  deliveryCaseStore.write(structuredClone(exceptions));
});
afterEach(() => vi.unstubAllGlobals());
function prepare() {
  const connection = connectionRepository.save(input, context, "connection");
  const data: DeliveryCaseInput = {
    ...source,
    connectionId: connection.publicId,
    connectionVersion: 1,
    title: "Unknown report exchange",
    intendedEffect:
      "Source report handoff; receipt and clinical review unestablished",
    sourceReference: "SOURCE-REQ-A",
    referenceIssuer: "Reference laboratory",
    exceptionContext: "Reported timeout; actual outside effect unknown",
    nextOwner: "Named integration review function",
  };
  return { connection, data };
}
function activity(kind: DeliveryAccountInput["kind"]): DeliveryAccountInput {
  return {
    ...source,
    kind,
    outcome: "unknown",
    scopeText: "Exact source request account; not a new operation",
    recipientContext: "Source account alias A",
    remainingWork:
      "Confirm original outcome and association; no automatic retry",
    documentIds: [],
  };
}
it("captures metadata without accepting credentials, secret-bearing URLs or source payloads", () => {
  for (const origin of [
    "http://lab.example",
    "https://user:password@lab.example",
    "https://lab.example/api",
    "https://lab.example?token=synthetic",
    "https://lab.example/#fragment",
  ]) {
    expect(connectionSchema.safeParse({ ...input, origin }).success).toBe(
      false,
    );
  }
  expect(
    connectionSchema.safeParse({ ...input, password: "not-a-supported-field" })
      .success,
  ).toBe(false);
  expect(
    connectionSchema.safeParse({ ...input, origin: undefined }).success,
  ).toBe(true);
  const row = connectionRepository.save(input, context, "metadata");
  expect(row.publicId).toMatch(/-IFC-/);
  expect(row).not.toHaveProperty("connected");
  expect(row).not.toHaveProperty("verified");
});
it("preserves uncertain outcome and original reference when retry review is requested without performing any fetch", () => {
  const network = vi.fn();
  vi.stubGlobal("fetch", network);
  const { data } = prepare(),
    root = repository.record(data, context, "root");
  expect(deliverySourceOutcome(root)).toBe("unknown");
  expect(deliveryReview(root)).toEqual([
    "Prior Outcome Unconfirmed; Retry Safety Not Established",
  ]);
  const review = repository.activity(
    root.publicId,
    activity("retry_review"),
    0,
    context,
    "review",
  );
  expect(deliverySourceOutcome(review)).toBe("unknown");
  expect(deliveryReview(review)).toHaveLength(1);
  expect(review.sourceReference).toBe("SOURCE-REQ-A");
  expect(review.events).toHaveLength(1);
  expect(network).not.toHaveBeenCalled();
  expect(review).not.toHaveProperty("sent");
});
it("keeps confirmation, attempt and receipt separate without equating acknowledgement with clinical or financial effect", () => {
  const { data } = prepare(),
    root = repository.record(data, context, "root"),
    confirmed = repository.activity(
      root.publicId,
      { ...activity("confirmation"), outcome: "not_executed" },
      0,
      context,
      "confirmation",
    );
  expect(deliveryReview(confirmed)).toEqual([]);
  const attempted = repository.activity(
    root.publicId,
    { ...activity("attempt"), outcome: "executed" },
    1,
    context,
    "attempt",
  );
  const received = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: attempted.events[1]!.publicId,
    },
    2,
    context,
    "receipt",
  );
  expect(deliverySourceOutcome(received)).toBe("executed");
  expect(received.events[0]).toEqual(confirmed.events[0]);
  expect(received).not.toHaveProperty("clinicallyReviewed");
  expect(received).not.toHaveProperty("paymentPosted");
});
it("keeps old exceptions on their captured connection version and blocks stale new capture", () => {
  const { connection, data } = prepare(),
    root = repository.record(data, context, "root"),
    old = structuredClone(root.connectionSnapshot);
  connectionRepository.save(
    {
      ...input,
      name: "Revised metadata",
      changeReason: "Source account alias clarified",
    },
    context,
    "revision",
    { id: connection.publicId, expectedVersion: 1 },
  );
  expect(deliveryCaseStore.read().rows[0]?.connectionSnapshot).toEqual(old);
  expect(() => repository.record(data, context, "stale")).toThrow(
    "Current Connection Metadata Version",
  );
  const fresh = repository.record(
    { ...data, connectionVersion: 2 },
    context,
    "fresh",
  );
  expect(fresh.connectionSnapshot.name).toBe("Revised metadata");
  expect(root.connectionVersion).toBe(1);
});
it("requires explained connection revisions, current scope and separate source reference issuers", () => {
  const { connection, data } = prepare();
  expect(() =>
    connectionRepository.save(input, context, "unexplained", {
      id: connection.publicId,
      expectedVersion: 1,
    }),
  ).toThrow("Explain");
  expect(() =>
    connectionRepository.save(
      input,
      { ...context, actorId: "reception" },
      "duty",
    ),
  ).toThrow();
  expect(
    connectionsFor(connectionStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.record(data, { ...context, facilityId: "hospital" }, "site"),
  ).toThrow();
  expect(() =>
    repository.record(
      { ...data, referenceIssuer: undefined },
      context,
      "issuer",
    ),
  ).toThrow("Reference And Issuer Together");
});
it("requires receipts to link exact source attempts and rejects cross-exchange links and unsupported files", () => {
  const { data } = prepare(),
    root = repository.record(data, context, "root"),
    other = repository.record(
      { ...data, title: "Separate exchange" },
      context,
      "other",
    ),
    review = repository.activity(
      root.publicId,
      activity("retry_review"),
      0,
      context,
      "review",
    );
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("receipt"), relatedActivityId: review.events[0]!.publicId },
      1,
      context,
      "kind",
    ),
  ).toThrow("Exact Confirmation Or Attempt");
  expect(() =>
    repository.activity(
      other.publicId,
      { ...activity("receipt"), relatedActivityId: review.events[0]!.publicId },
      0,
      context,
      "foreign",
    ),
  ).toThrow("Does Not Belong");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("confirmation"), documentIds: ["payload"] },
      1,
      context,
      "payload",
    ),
  ).toThrow("Payload Or File Capture");
  expect(
    deliveryCasesFor(deliveryCaseStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
});
it("retains retry identity, source outcome history and stale-count protection during replay review", () => {
  const { data } = prepare(),
    root = repository.record(data, context, "root");
  expect(repository.record(data, context, "root").publicId).toBe(root.publicId);
  expect(() =>
    repository.record({ ...data, title: "Changed" }, context, "root"),
  ).toThrow("Different Changes");
  const confirmed = repository.activity(
    root.publicId,
    { ...activity("confirmation"), outcome: "executed" },
    0,
    context,
    "confirmed",
  );
  expect(
    repository.activity(
      root.publicId,
      { ...activity("confirmation"), outcome: "executed" },
      0,
      context,
      "confirmed",
    ).events,
  ).toHaveLength(1);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("replay_review"),
      0,
      context,
      "stale",
    ),
  ).toThrow("History Changed");
  const reviewed = repository.activity(
    root.publicId,
    activity("replay_review"),
    1,
    context,
    "replay",
  );
  expect(reviewed.events[0]).toEqual(confirmed.events[0]);
  expect(deliverySourceOutcome(reviewed)).toBe("executed");
  expect(deliveryCaseStore.read().rows).toHaveLength(1);
});

it("keeps exact connection metadata and exception snapshots independent from a later revision", () => {
  const { connection, data } = prepare();
  const exception = repository.record(data, context, "exception");
  connectionRepository.save(
    {
      ...input,
      name: "Revised Lab Metadata",
      accountContext: "New source alias B",
      changeReason: "Changed supplied account context",
    },
    context,
    "revise",
    { id: connection.publicId, expectedVersion: 1 },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "admin.connectionVersion",
      { connection: connection.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "Reference Lab Metadata · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Revised Lab Metadata · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(resolveWorkspaceRecord(nav("99"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.connection_version).toContain(connectionStore);
  expect(
    deliveryCaseStore
      .read()
      .rows.find((row) => row.publicId === exception.publicId)
      ?.connectionSnapshot,
  ).toEqual(connection.versions[0]);
});

it("keeps exception navigation on its own source record even when current connection metadata is unavailable", () => {
  const { connection, data } = prepare();
  const exception = repository.record(data, context, "exception");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "admin.deliveryExceptionBasis",
    { exception: exception.publicId },
    display,
  )!;
  const before = structuredClone(deliveryCaseStore.read());
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(data.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.delivery_exception).toEqual([deliveryCaseStore]);
  connectionStore.write({ ...connectionStore.read(), rows: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(data.title);
  expect(deliveryCaseStore.read()).toEqual(before);
  expect(exception.connectionSnapshot).toEqual(connection.versions[0]);
});
