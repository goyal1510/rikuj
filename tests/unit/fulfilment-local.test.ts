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
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import {
  fulfilmentRepository as repository,
  fulfilmentStore,
  fulfilmentsFor,
  fulfilmentSupply,
} from "../../apps/care/web/src/features/pharmacy/fulfilment-repository";
import {
  supplyRepository,
  supplyStore,
} from "../../apps/care/web/src/features/pharmacy/supply-repository";
import {
  prescriptionRepository,
  prescriptionStore,
} from "../../apps/care/web/src/features/clinical/prescription-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
import { pharmacyStore } from "../../apps/care/web/src/features/pharmacy/local-repository";
import {
  fulfilmentReview,
  currentFulfilmentAccounts,
  type FulfilmentInput,
  type FulfilmentActivityInput,
} from "../../packages/contracts/care/src/fulfilment-view";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  doctor = { ...context, actorId: "doctor" };
const source = {
  sourceName: "Source pharmacy desk",
  sourceTimingText: "Source event time not independently established",
  evidence: "Fictional documentary account",
};
const initial = structuredClone(fulfilmentStore.read()),
  supplies = structuredClone(supplyStore.read()),
  rxs = structuredClone(prescriptionStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  fulfilmentStore.write(structuredClone(initial));
  supplyStore.write(structuredClone(supplies));
  prescriptionStore.write(structuredClone(rxs));
});
afterEach(() => vi.unstubAllGlobals());
function prepare() {
  const rx = prescriptionRepository.save(
    {
      patientId: "SVR-PAT-00000001",
      authoredOn: "2026-12-03",
      items: [
        {
          medicationText: "Source item",
          quantity: "4",
          quantityUnit: "Source Unit",
          directionsText: "Supplied source instructions only",
        },
      ],
    },
    doctor,
    "rx",
  );
  prescriptionRepository.issue(rx.publicId, 1, true, doctor, "issue");
  const supply = supplyRepository.prepare(
    {
      prescriptionId: rx.publicId,
      prescriptionVersion: 1,
      lineId: rx.versions[0]!.data.items[0]!.lineId,
      suppliedDescription: "Source item",
      quantity: "4",
      unitText: "Source Unit",
      sourceParty: "Pharmacy",
      sourceTimingText: "Morning supplied account",
      sourceContext: "Preparation source",
      matchBasis: "Source associates exact instruction and product",
    },
    context,
    "supply",
  );
  const input: FulfilmentInput = {
    ...source,
    supplyId: supply.publicId,
    expectedSupplyStamp: fulfilmentSupply(supply.publicId, context).stamp,
    title: "Source Delivery Work",
    mode: "delivery",
    recipientContext: "Patient self receipt",
    locationContext: "Stated collection point",
    timingContext: "Requested afternoon, not scheduled",
    scopeText:
      "Only the exact prepared source supply; no stock or invoice action",
  };
  return { supply, input };
}
function activity(
  kind: FulfilmentActivityInput["kind"],
): FulfilmentActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Source action only",
    recipientContext: "Patient self receipt",
    documentIds: [],
    ...([
      "dispatch",
      "handover",
      "receipt",
      "return",
      "return_receipt",
    ].includes(kind)
      ? {
          quantity: "4",
          unitText: "Source Unit",
          quantityContext:
            "Exact reported whole source movement; not independent verification",
        }
      : {}),
  };
}
it("captures exact preparation without manufacturing acceptance, supply handover, stock, administration or finance", () => {
  const { input } = prepare(),
    before = structuredClone(supplyStore.read()),
    stock = structuredClone(stockStore.read()),
    medication = structuredClone(pharmacyStore.read());
  const root = repository.record(input, context, "root");
  expect(root.publicId).toMatch(/^SVR-PFL-/);
  expect(root.supplySnapshot.handover).toBeUndefined();
  expect(root.events).toEqual([]);
  repository.activity(
    root.publicId,
    activity("acceptance"),
    0,
    context,
    "acceptance",
  );
  expect(supplyStore.read()).toEqual(before);
  expect(stockStore.read()).toEqual(stock);
  expect(pharmacyStore.read()).toEqual(medication);
});
it("keeps dispatch pending until an exact same-unit linked receipt, preserving partial and unknown observations", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  const sent = repository.activity(
      root.publicId,
      activity("dispatch"),
      0,
      context,
      "send",
    ),
    dispatch = sent.events[0]!;
  expect(fulfilmentReview(sent)).toContain(
    "Movement Awaiting Exact Linked Receipt Evidence",
  );
  const partial = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: dispatch.publicId,
      quantity: "2",
      quantityContext: "Only a reported portion",
    },
    1,
    context,
    "partial",
  );
  expect(fulfilmentReview(partial)).toContain(
    "Receipt Quantity Or Unit Needs Review",
  );
  const corrected = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: dispatch.publicId,
      quantity: "4",
      correctionOf: partial.events[1]!.publicId,
      correctionReason: "Source clarified same receipt quantity",
    },
    2,
    context,
    "correct",
  );
  expect(fulfilmentReview(corrected)).toEqual([]);
  expect(corrected.events[1]).toEqual(partial.events[1]);
  expect(currentFulfilmentAccounts(corrected)).toHaveLength(2);
});
it("reopens documentary gaps when a receipt is corrected and never adds partial quantities", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root"),
    sent = repository.activity(
      root.publicId,
      activity("dispatch"),
      0,
      context,
      "sent",
    );
  const received = repository.activity(
    root.publicId,
    { ...activity("receipt"), relatedActivityId: sent.events[0]!.publicId },
    1,
    context,
    "received",
  );
  expect(fulfilmentReview(received)).toEqual([]);
  const revised = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: sent.events[0]!.publicId,
      quantity: "2",
      correctionOf: received.events[1]!.publicId,
      correctionReason: "Earlier whole quantity was incorrectly stated",
    },
    2,
    context,
    "revised",
  );
  expect(fulfilmentReview(revised)).toContain(
    "Movement Awaiting Exact Linked Receipt Evidence",
  );
  const another = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: sent.events[0]!.publicId,
      quantity: "2",
    },
    3,
    context,
    "another-partial",
  );
  expect(fulfilmentReview(another)).toContain(
    "Multiple Receipt Accounts Need Portion Review",
  );
  expect(fulfilmentReview(another)).toContain(
    "Movement Awaiting Exact Linked Receipt Evidence",
  );
});
it("keeps recipient differences and unlike or unknown units reviewable rather than assuming identity or converting", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root"),
    sent = repository.activity(
      root.publicId,
      activity("dispatch"),
      0,
      context,
      "send",
    );
  const mismatch = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: sent.events[0]!.publicId,
      recipientContext: "Different holding person; authority not established",
      unitText: "Other Unit",
    },
    1,
    context,
    "mismatch",
  );
  expect(fulfilmentReview(mismatch)).toContain(
    "Receipt Recipient Differs From Request Context",
  );
  expect(fulfilmentReview(mismatch)).toContain(
    "Receipt Quantity Or Unit Needs Review",
  );
  const unknown = repository.activity(
    root.publicId,
    {
      ...activity("receipt"),
      relatedActivityId: sent.events[0]!.publicId,
      quantity: undefined,
      unitText: undefined,
      quantityContext: "Quantity and unit not supplied",
    },
    2,
    context,
    "unknown",
  );
  expect(unknown.events.at(-1)?.quantity).toBeUndefined();
  expect(fulfilmentReview(unknown)).toContain(
    "Movement Awaiting Exact Linked Receipt Evidence",
  );
});
it("keeps return movement and receiving separate without restocking or creating a refund", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root"),
    stock = structuredClone(stockStore.read()),
    supply = structuredClone(supplyStore.read());
  const returned = repository.activity(
    root.publicId,
    activity("return"),
    0,
    context,
    "return",
  );
  expect(fulfilmentReview(returned)).toContain(
    "Return Awaiting Exact Linked Receiving Evidence",
  );
  const received = repository.activity(
    root.publicId,
    {
      ...activity("return_receipt"),
      relatedActivityId: returned.events[0]!.publicId,
    },
    1,
    context,
    "return-receipt",
  );
  expect(fulfilmentReview(received)).toEqual([]);
  expect(stockStore.read()).toEqual(stock);
  expect(supplyStore.read()).toEqual(supply);
  expect(received).not.toHaveProperty("refund");
});
it("blocks foreign-site, unavailable actor and stale source captures while retaining independently recorded handover", () => {
  const { supply, input } = prepare();
  expect(() =>
    repository.record(input, { ...context, facilityId: "hospital" }, "foreign"),
  ).toThrow();
  expect(() => repository.record(input, doctor, "doctor")).toThrow();
  supplyRepository.handover(
    supply.publicId,
    "Source party",
    "Later source timing",
    "Source patient",
    "Separate supply handover",
    undefined,
    context,
    "handover",
  );
  expect(() => repository.record(input, context, "stale")).toThrow(
    "Source Changed",
  );
  const root = repository.record(
    {
      ...input,
      expectedSupplyStamp: fulfilmentSupply(supply.publicId, context).stamp,
    },
    context,
    "current",
  );
  expect(root.supplySnapshot.handover).toBeDefined();
  expect(
    fulfilmentsFor(fulfilmentStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
});
it("validates exact relationship kinds, corrections and unsupported files", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root"),
    accepted = repository.activity(
      root.publicId,
      activity("acceptance"),
      0,
      context,
      "accept",
    );
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("receipt"),
        relatedActivityId: accepted.events[0]!.publicId,
      },
      1,
      context,
      "wrong-related",
    ),
  ).toThrow("Dispatch Or Counter");
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity("receipt"),
        correctionOf: accepted.events[0]!.publicId,
        correctionReason: "Wrong kind",
      },
      1,
      context,
      "wrong-correction",
    ),
  ).toThrow("Same Action");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("dispatch"), documentIds: ["file"] },
      1,
      context,
      "file",
    ),
  ).toThrow("General Fulfilment File");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("dispatch"), quantityContext: "" },
      1,
      context,
      "quantity",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      root.publicId,
      { ...activity("receipt"), relatedActivityId: "other" },
      1,
      context,
      "foreign",
    ),
  ).toThrow("Does Not Belong");
});
it("preserves retry/stale boundaries, immutable source accounts and cancellation conflicts", () => {
  const { input } = prepare(),
    root = repository.record(input, context, "root");
  expect(repository.record(input, context, "root").publicId).toBe(
    root.publicId,
  );
  expect(() =>
    repository.record({ ...input, title: "Other" }, context, "root"),
  ).toThrow("Different Changes");
  const sent = repository.activity(
    root.publicId,
    activity("dispatch"),
    0,
    context,
    "send",
  );
  expect(
    repository.activity(root.publicId, activity("dispatch"), 0, context, "send")
      .events,
  ).toHaveLength(1);
  expect(() =>
    repository.activity(
      root.publicId,
      activity("acceptance"),
      0,
      context,
      "stale",
    ),
  ).toThrow("History Changed");
  const cancelled = repository.activity(
    root.publicId,
    activity("cancellation"),
    1,
    context,
    "cancel",
  );
  expect(cancelled.events[0]).toEqual(sent.events[0]);
  expect(fulfilmentReview(cancelled)).toContain(
    "Cancellation And Handoff Accounts Need Review",
  );
});

it("retains captured fulfilment history when live supply is unavailable, but never outside its patient scope", () => {
  const { input } = prepare(),
    row = repository.record(input, context, "navigation"),
    before = structuredClone(fulfilmentStore.read());
  const nav = pageRegistry.recordNavigation(
    "pharmacy.fulfilmentHistory",
    { fulfilment: row.publicId },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.headerTitle).toBe(
    "Fulfilment Work > Source Delivery Work > Handoff History",
  );
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Request",
    "Handoff History",
  ]);
  expect(recordContextSources.pharmacy_fulfilment).toEqual([
    fulfilmentStore,
    patientStore,
  ]);
  supplyStore.write({ ...supplyStore.read(), supplies: [] });
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Source Delivery Work",
  );
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(fulfilmentStore.read()).toEqual(before);
});
it("inherits exact fulfilment context for source-account capture and keeps the legacy URL separate", () => {
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "pharmacy.fulfilmentActivity",
    { fulfilment: "PFL-1" },
    display,
  )!;
  expect(nav.recordId).toBe("PFL-1");
  expect(nav.family).toBe("pharmacy_fulfilment");
  expect(
    pageRegistry.build("pharmacy.fulfilmentDetail", { fulfilment: "PFL-1" }),
  ).toBe("/pharmacy/fulfilment/PFL-1");
  expect(
    pageRegistry.build("pharmacy.fulfilmentLegacy", { fulfilment: "PFL-1" }),
  ).toBe("/pharmacy/fulfilment/PFL-1/detail");
});
