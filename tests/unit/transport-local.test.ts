import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  transportRepository as repository,
  transportStore,
  transportFor,
} from "../../apps/care/web/src/features/coordination/transport-repository";
import {
  transportReview,
  transportSchema,
  type TransportInput,
  type TransportActivityInput,
} from "../../packages/contracts/care/src/transport-view";
import {
  referralRepository,
  referralStore,
} from "../../apps/care/web/src/features/coordination/referral-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  source = {
    sourceName: "Clinic coordination desk",
    sourceTimingText: "Source timing uncertain",
    evidence: "Fictional source account",
  };
const patientsInitial = structuredClone(patientStore.read());
const initial = structuredClone(transportStore.read()),
  referrals = structuredClone(referralStore.read());
const input: TransportInput = {
  ...source,
  title: "Mira Transport Request",
  patientId: "SVR-PAT-00000001",
  recipientContext: "Actual scoped patient association",
  originContext: "North Clinic",
  destinationContext: "Receiving hospital desk",
  journeyContext: "Requested journey; no confirmed departure date",
  assistanceContext:
    "Responsible team instructions not supplied; do not infer vehicle suitability",
  requestedOperator: "Source transport team",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  patientStore.write(structuredClone(patientsInitial));
  transportStore.write(structuredClone(initial));
  referralStore.write(structuredClone(referrals));
});
afterEach(() => vi.unstubAllGlobals());
function activity(
  kind: TransportActivityInput["kind"],
): TransportActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Attributable source account, no implicit downstream action",
    responsibleContext: "Named source team",
    documentIds: [],
  };
}
it("does not infer patient pickup, arrival or accepted care from vehicle dispatch", () => {
  const hospital = structuredClone(hospitalStore.read()),
    root = repository.record(input, context, "request"),
    dispatch = repository.activity(
      root.publicId,
      activity("vehicle_dispatch"),
      0,
      context,
      "dispatch",
    );
  expect(dispatch.events.map((event) => event.kind)).toEqual([
    "vehicle_dispatch",
  ]);
  expect(dispatch).not.toHaveProperty("arrived");
  expect(dispatch).not.toHaveProperty("admitted");
  expect(hospitalStore.read()).toEqual(hospital);
});
it("keeps out-of-order source arrival and accepted receiving responsibility reviewable without fabricating departure", () => {
  const root = repository.record(input, context, "request"),
    arrival = repository.activity(
      root.publicId,
      activity("arrival"),
      0,
      context,
      "arrival",
    );
  expect(transportReview(arrival)).toEqual([
    "Arrival Reported Without Patient Departure Evidence",
    "Receiving Team Acknowledgement Not Recorded",
  ]);
  const handoff = repository.activity(
    root.publicId,
    activity("receiving_handoff"),
    1,
    context,
    "handoff",
  );
  expect(transportReview(handoff)).toEqual([
    "Arrival Reported Without Patient Departure Evidence",
  ]);
  const prior = structuredClone(handoff.events);
  const clarified = repository.activity(
    root.publicId,
    {
      ...activity("patient_departure"),
      scopeText:
        "Late supplied source departure account; actual time uncertain",
    },
    2,
    context,
    "departure",
  );
  expect(transportReview(clarified)).toEqual([]);
  expect(clarified.events.slice(0, 2)).toEqual(prior);
  expect(clarified).not.toHaveProperty("financiallyClosed");
});
it("requires vehicle assignment context but does not turn operator completion or cancellation into actual arrival", () => {
  const root = repository.record(input, context, "request");
  expect(() =>
    repository.activity(
      root.publicId,
      activity("vehicle_assignment"),
      0,
      context,
      "vehicle",
    ),
  ).toThrow("Assigned Vehicle And Crew");
  const completed = repository.activity(
    root.publicId,
    activity("completion"),
    0,
    context,
    "complete",
  );
  expect(transportReview(completed)).toContain(
    "Operator Completion Without Arrival Evidence",
  );
  repository.activity(
    root.publicId,
    activity("arrival"),
    1,
    context,
    "arrival",
  );
  const cancelled = repository.activity(
    root.publicId,
    activity("cancellation"),
    2,
    context,
    "cancellation",
  );
  expect(transportReview(cancelled)).toContain(
    "Cancellation And Movement Accounts Need Review",
  );
  expect(cancelled.events).toHaveLength(3);
});
it("retains exact referral context and does not copy new transport events back into the referral", () => {
  const referral = referralRepository.record(
    {
      ...source,
      patientId: input.patientId!,
      kind: "referral",
      senderContext: "North",
      destinationContext: "Lakeside",
      requestedService: "Source-requested service",
      reason: "Source referral reason",
      decisionContext: "Source decision; no medical advice",
      coordinationContext: "Coordination only",
      documentIds: [],
    },
    context,
    "referral",
  );
  const root = repository.record(
    { ...input, referralId: referral.publicId },
    context,
    "request",
  );
  expect(root.referralSnapshot?.destinationContext).toBe("Lakeside");
  expect(root.referralSnapshot?.knownEventIds).toEqual([]);
  repository.activity(
    root.publicId,
    activity("arrival"),
    0,
    context,
    "arrival",
  );
  expect(referralStore.read().rows[0]).toEqual(referral);
  referralRepository.evidence(
    referral.publicId,
    0,
    {
      ...source,
      kind: "response",
      response: "accepted",
      factContext: "New receiving source account",
      documentIds: [],
    },
    context,
    "response",
  );
  expect(
    transportStore.read().rows[0]?.referralSnapshot?.knownEventIds,
  ).toEqual([]);
  expect(() =>
    repository.record(
      {
        ...input,
        patientId: "SVR-PAT-00000002",
        referralId: referral.publicId,
      },
      context,
      "wrong-patient",
    ),
  ).toThrow("Referral Does Not Match");
});
it("supports source-only uncertain identity without forced patient, timestamp, vehicle or reference", () => {
  const root = repository.record(
    {
      ...input,
      patientId: undefined,
      recipientContext:
        "Source-described unidentified person; local registration unestablished",
    },
    context,
    "source-only",
  );
  expect(root.patientName).toBeUndefined();
  expect(root.referralId).toBeUndefined();
  expect(
    transportSchema.safeParse({
      ...input,
      patientId: undefined,
      referralId: "RFL-1",
    }).success,
  ).toBe(false);
  expect(
    transportSchema.safeParse({ ...input, sourceReference: "TRIP-X" }).success,
  ).toBe(false);
});
it("replays once, blocks stale updates and enforces journey, patient, site, duty and source-file boundaries", () => {
  const root = repository.record(input, context, "request");
  expect(repository.record(input, context, "request")).toEqual(root);
  const data = activity("operator_acceptance"),
    saved = repository.activity(root.publicId, data, 0, context, "accept");
  expect(
    repository.activity(root.publicId, data, 0, context, "accept"),
  ).toEqual(saved);
  expect(() =>
    repository.activity(root.publicId, data, 0, context, "stale"),
  ).toThrow("Transport Request Changed");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...data, relatedActivityId: "OTHER-JOURNEY" },
      1,
      context,
      "wrong-related",
    ),
  ).toThrow("Does Not Belong");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...data, documentIds: ["PATIENT-DOC"] },
      1,
      context,
      "files",
    ),
  ).toThrow("File Storage Is Not Available");
  expect(() =>
    repository.record(
      input,
      { ...context, facilityId: "hospital" },
      "wrong-site",
    ),
  ).toThrow("Patient Not Found");
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow("Not Available");
  expect(
    transportFor(transportStore.read(), { ...context, facilityId: "hospital" }),
  ).toEqual([]);
});

it("keeps transport views scoped while allowing an explicitly unlinked local patient", () => {
  const row = repository.record(
    { ...input, patientId: undefined },
    context,
    "unlinked",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.build("records.transportTrip", { trip: row.publicId }),
  ).toBe(`/coordination/transport/${row.publicId}`);
  expect(
    pageRegistry.match(`/coordination/transport/${row.publicId}/detail`)?.key,
  ).toBe("records.transportLegacy");
  for (const key of [
    "records.transportTrip",
    "records.transportHistory",
    "records.transportActivity",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { trip: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Journey History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "reception" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
    ).toBeNull();
  }
  expect(transportStore.read().rows[0]!.events).toEqual([]);
});

it("keeps source-only transport available while hiding a linked patient outside the clinic without rewriting history", () => {
  const linked = repository.record(input, context, "linked"),
    sourceOnly = repository.record(
      { ...input, patientId: undefined, title: "Source-Only Transport" },
      context,
      "source-only",
    ),
    saved = structuredClone(transportStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === linked.patientId
        ? { ...patient, facilityIds: ["hospital"] }
        : patient,
    ),
  }));
  expect(
    transportFor(transportStore.read(), context).map((row) => row.publicId),
  ).toEqual([sourceOnly.publicId]);
  expect(transportStore.read()).toEqual(saved);
});
