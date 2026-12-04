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
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  dietaryRepository as repository,
  dietaryStore,
  dietaryFor,
} from "../../apps/care/web/src/features/support/dietary-repository";
import {
  dietarySchema,
  dietaryActivityReview,
  dietaryAcknowledgements,
  type DietaryInput,
  type DietaryActivityInput,
} from "../../packages/contracts/care/src/dietary-view";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { stockStore } from "../../apps/care/web/src/features/stock/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "administrator",
  },
  source = {
    sourceName: "Ward dietary coordinator",
    sourceTimingText: "Lunch account December 2, exact time unknown",
    evidence: "Fictional supplied instruction and source list",
  },
  initial = structuredClone(dietaryStore.read());
const input: DietaryInput = {
  ...source,
  title: "Ward Lunch Request",
  patientId: "SVR-PAT-00000029",
  stayId: "SVR-STY-00000001",
  beneficiaryContext: "Sanjay Garg, source ward association",
  instructionContext:
    "Supplied clinical instruction A, no diet recommendation here",
  mealContext: "Lunch on December 2",
  destinationContext: "General Ward",
  requestedTeam: "Hospital Dietary Service",
  quantity: "1",
  unitText: "Trays",
  quantityContext: "One requested lunch tray, not ingredient weight or intake",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  dietaryStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
function activity(
  basis: string,
  kind: DietaryActivityInput["kind"] = "dispatch",
): DietaryActivityInput {
  return {
    ...source,
    kind,
    instructionBasis: basis,
    scopeText: "Source account for this service occasion",
    responsibleContext: "Named kitchen and ward source team",
    quantityContext: "Source quantity not supplied",
    documentIds: [],
  };
}
it("keeps request, kitchen dispatch, ward receipt and patient intake independent", () => {
  const hospital = structuredClone(hospitalStore.read()),
    stock = structuredClone(stockStore.read()),
    root = repository.record(input, context, "request");
  expect(root.events).toEqual([]);
  const dispatched = repository.activity(
    root.publicId,
    { ...activity(root.publicId), quantity: "1", unitText: "Trays" },
    0,
    context,
    "dispatch",
  );
  expect(dispatched.events).toHaveLength(1);
  expect(dispatched.events[0]?.kind).toBe("dispatch");
  expect(dispatched).not.toHaveProperty("served");
  const received = repository.activity(
    root.publicId,
    {
      ...activity(root.publicId, "ward_receipt"),
      relatedActivityId: dispatched.events[0]!.publicId,
    },
    1,
    context,
    "receipt",
  );
  expect(received.events).toHaveLength(2);
  expect(received.events.some((event) => event.kind === "intake")).toBe(false);
  expect(hospitalStore.read()).toEqual(hospital);
  expect(stockStore.read()).toEqual(stock);
});
it("retains exact earlier instruction basis after a later source change without cancelling or rewriting dispatch", () => {
  const root = repository.record(input, context, "request"),
    dispatch = repository.activity(
      root.publicId,
      activity(root.publicId),
      0,
      context,
      "dispatch",
    ).events[0]!;
  const changed = repository.activity(
      root.publicId,
      {
        ...activity(root.publicId, "instruction_change"),
        scopeText: "Source supplied instruction B for later coverage",
      },
      1,
      context,
      "change",
    ),
    instruction = changed.events[1]!;
  expect(changed.instructionContext).toBe(input.instructionContext);
  expect(changed.events[0]).toEqual(dispatch);
  expect(dietaryActivityReview(changed, dispatch)).toContain(
    "Later Instruction Account Recorded",
  );
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity(root.publicId, "change_acknowledgement"),
        relatedActivityId: instruction.publicId,
      },
      2,
      context,
      "wrong-ack",
    ),
  ).toThrow("Same Instruction Basis");
  const ack = repository.activity(
    root.publicId,
    {
      ...activity(instruction.publicId, "change_acknowledgement"),
      relatedActivityId: instruction.publicId,
    },
    2,
    context,
    "ack",
  );
  expect(ack.events.at(-1)?.instructionBasis).toBe(instruction.publicId);
  expect(
    dietaryAcknowledgements(ack, instruction.publicId).map(
      (event) => event.publicId,
    ),
  ).toEqual([ack.events.at(-1)!.publicId]);
  expect(dietaryAcknowledgements(ack, root.publicId)).toEqual([]);
  expect(ack.events.filter((event) => event.kind === "dispatch")).toHaveLength(
    1,
  );
});
it("preserves contradictory receipt instruction evidence for review and rejects linking receipt to non-dispatch work", () => {
  const root = repository.record(input, context, "request"),
    dispatch = repository.activity(
      root.publicId,
      activity(root.publicId),
      0,
      context,
      "dispatch",
    ).events[0]!;
  const changed = repository.activity(
      root.publicId,
      activity(root.publicId, "instruction_change"),
      1,
      context,
      "change",
    ),
    instruction = changed.events[1]!;
  const receipt = repository.activity(
    root.publicId,
    {
      ...activity(instruction.publicId, "ward_receipt"),
      relatedActivityId: dispatch.publicId,
    },
    2,
    context,
    "receipt",
  );
  expect(dietaryActivityReview(receipt, receipt.events[2]!)).toContain(
    "Receipt And Dispatch Instruction Bases Need Review",
  );
  expect(() =>
    repository.activity(
      root.publicId,
      {
        ...activity(instruction.publicId, "ward_receipt"),
        relatedActivityId: instruction.publicId,
      },
      3,
      context,
      "wrong-kind",
    ),
  ).toThrow("Must Reference A Dispatch");
});
it("supports group or uncertain source instructions without a fabricated patient, stay, quantity or clinical diet enum", () => {
  const root = repository.record(
    {
      ...input,
      patientId: undefined,
      stayId: undefined,
      quantity: undefined,
      unitText: undefined,
      beneficiaryContext:
        "Source ward group; individual recipients not supplied",
      instructionContext: "Instruction not legible; clarification pending",
    },
    context,
    "group",
  );
  expect(root.patientName).toBeUndefined();
  expect(root.quantity).toBeUndefined();
  const result = repository.activity(
    root.publicId,
    activity(root.publicId, "intake"),
    0,
    context,
    "intake",
  );
  expect(dietaryActivityReview(result, result.events[0]!)).toContain(
    "Individual Patient Not Linked",
  );
  expect(
    dietarySchema.safeParse({ ...input, patientId: undefined }).success,
  ).toBe(false);
});
it("keeps source cancellation separate from acknowledged change and physical return", () => {
  const root = repository.record(input, context, "request"),
    cancel = repository.activity(
      root.publicId,
      activity(root.publicId, "cancellation"),
      0,
      context,
      "cancel",
    ).events[0]!;
  expect(() =>
    repository.activity(
      root.publicId,
      activity(root.publicId, "change_acknowledgement"),
      1,
      context,
      "no-target",
    ),
  ).toThrow("Select The Changed Instruction Or Cancellation");
  const result = repository.activity(
    root.publicId,
    {
      ...activity(root.publicId, "change_acknowledgement"),
      relatedActivityId: cancel.publicId,
    },
    1,
    context,
    "ack",
  );
  expect(result.events.map((event) => event.kind)).toEqual([
    "cancellation",
    "change_acknowledgement",
  ]);
});
it("replays once, blocks stale activity and preserves scoped patient/stay/duty and source-file boundaries", () => {
  const root = repository.record(input, context, "request");
  expect(repository.record(input, context, "request")).toEqual(root);
  const data = activity(root.publicId),
    saved = repository.activity(root.publicId, data, 0, context, "dispatch");
  expect(
    repository.activity(root.publicId, data, 0, context, "dispatch"),
  ).toEqual(saved);
  expect(() =>
    repository.activity(root.publicId, data, 0, context, "stale"),
  ).toThrow("Request Changed");
  expect(() =>
    repository.activity(
      root.publicId,
      { ...data, documentIds: ["PATIENT-DOC"] },
      1,
      context,
      "file",
    ),
  ).toThrow("File Storage Is Not Available");
  expect(() =>
    repository.record(
      { ...input, patientId: "SVR-PAT-00000030" },
      context,
      "wrong-stay",
    ),
  ).toThrow("Stay Does Not Match");
  expect(() =>
    repository.record(input, { ...context, facilityId: "north" }, "wrong-site"),
  ).toThrow("Patient Not Found");
  expect(() =>
    repository.record(input, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow("Not Available");
  expect(
    dietaryFor(dietaryStore.read(), { ...context, facilityId: "north" }),
  ).toEqual([]);
});

it("retains explicit group context while requiring the actual patient for a patient-linked view", () => {
  const group = repository.record(
    {
      ...input,
      patientId: undefined,
      stayId: undefined,
      title: "Ward Group Request",
      beneficiaryContext: "Ward group described by source",
    },
    context,
    "group",
  );
  const linked = repository.record(input, context, "linked");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const groupNav = pageRegistry.recordNavigation(
    "support.dietaryInstructions",
    { request: group.publicId },
    display,
  )!;
  const linkedNav = pageRegistry.recordNavigation(
    "support.dietaryHistory",
    { request: linked.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(groupNav, context)?.name).toBe(
    "Ward Group Request",
  );
  expect(resolveWorkspaceRecord(linkedNav, context)?.name).toBe(
    "Ward Lunch Request",
  );
  expect(
    resolveWorkspaceRecord(groupNav, { ...context, facilityId: "north" }),
  ).toBeNull();
  const patients = structuredClone(patientStore.read());
  try {
    patientStore.write({
      ...patients,
      patients: patients.patients.filter((p) => p.publicId !== input.patientId),
    });
    expect(resolveWorkspaceRecord(linkedNav, context)).toBeNull();
    expect(resolveWorkspaceRecord(groupNav, context)?.name).toBe(
      "Ward Group Request",
    );
  } finally {
    patientStore.write(patients);
  }
  expect(recordContextSources.dietary_request).toEqual([
    dietaryStore,
    patientStore,
  ]);
  expect(
    dietaryStore.read().rows.find((r) => r.publicId === linked.publicId),
  ).toEqual(linked);
});
