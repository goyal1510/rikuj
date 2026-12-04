import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  maternityRepository as repository,
  maternityStore,
  maternityFor,
} from "../../apps/care/web/src/features/maternity/local-repository";
import {
  maternityReview,
  currentMaternityChildren,
  type MaternityInput,
  type MaternityAccountInput,
} from "../../packages/contracts/care/src/maternity-view";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "nurse",
  },
  source = {
    sourceName: "Source Maternity Records",
    sourceTimingText: "Source care date unestablished",
    evidence: "Source document account only",
  };
const people = structuredClone(patientStore.read()),
  initial = structuredClone(maternityStore.read());
const patients = people.patients.filter(
    (p) => p.organizationId === "savera" && p.facilityIds.includes("hospital"),
  ),
  maternal = patients[0]!,
  child = patients[1]!;
const input: MaternityInput = {
  ...source,
  maternalPatientId: maternal.publicId,
  title: "Maternal And Child Source Context",
  pregnancyContext:
    "Source pregnancy context; not a diagnosis or verified relationship",
  timingContext: "Source period unknown",
  maternalContext: "Maternal care remains own record",
  childContext: "Children separately associated as source evidence",
  pendingContext: "Next source function to clarify",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  maternityStore.write(structuredClone(initial));
  patientStore.write(structuredClone(people));
});
afterEach(() => vi.unstubAllGlobals());
const account = (
  kind: MaternityAccountInput["kind"],
  relatedActivityId?: string,
): MaternityAccountInput => ({
  ...source,
  kind,
  relatedActivityId,
  scopeText: "Exact source scope only",
  responsibleContext: "Source function; actual authority not established",
  remainingWork: "Source follow-up explicit",
  documentIds: [],
});
it("does not create a baby, stay, pregnancy diagnosis or civil certificate from a source birth account", () => {
  const before = structuredClone(hospitalStore.read());
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    account("birth_account"),
    0,
    context,
    "birth",
  );
  expect(maternityReview(row)).toContain("Child Association Not Recorded");
  expect(patientStore.read()).toEqual(people);
  expect(hospitalStore.read()).toEqual(before);
});
it("preserves distinct source-only children without guessing identifiers, order, sex or verified family authority", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    {
      ...account("child_association"),
      childDescription:
        "Source unnamed child A; relationship and timing unverified",
    },
    0,
    context,
    "child-a",
  );
  row = repository.activity(
    row.publicId,
    {
      ...account("child_association"),
      childDescription: "Source unnamed child B; distinct supplied association",
    },
    1,
    context,
    "child-b",
  );
  expect(currentMaternityChildren(row)).toHaveLength(2);
  expect(maternityReview(row)).toContain(
    "Source Child Has No Local Patient Association",
  );
  expect(row.events.every((e) => !e.childPatientId)).toBe(true);
  expect(patientStore.read()).toEqual(people);
});
it("keeps maternal and known child records separate and validates child scope independently", () => {
  let row = repository.record(input, context, "root");
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...account("child_association"),
        childDescription: "Source child",
        childPatientId: maternal.publicId,
      },
      0,
      context,
      "same",
    ),
  ).toThrow(/Remain Separate/);
  expect(() =>
    repository.activity(
      row.publicId,
      {
        ...account("child_association"),
        childDescription: "Source child",
        childPatientId: "missing",
      },
      0,
      context,
      "missing",
    ),
  ).toThrow(/Not Available/);
  row = repository.activity(
    row.publicId,
    {
      ...account("child_association"),
      childDescription: "Source known child association, not biological proof",
      childPatientId: child.publicId,
    },
    0,
    context,
    "child",
  );
  expect(row.events[0]?.childNameAtCapture).toBeTruthy();
  patientStore.write({
    ...people,
    patients: people.patients.map((p) =>
      p.publicId === child.publicId ? { ...p, facilityIds: ["north"] } : p,
    ),
  });
  expect(maternityFor(maternityStore.read(), context)).toEqual([]);
});
it("clarifies an exact earlier child association without erasing the original or matching unrelated children", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    {
      ...account("child_association"),
      childDescription: "Source child A unnamed",
    },
    0,
    context,
    "unknown",
  );
  const original = row.events[0]!;
  row = repository.activity(
    row.publicId,
    {
      ...account("child_association", original.publicId),
      childDescription:
        "Source now associates child A to this local record, basis separately supplied",
      childPatientId: child.publicId,
    },
    1,
    context,
    "known",
  );
  expect(currentMaternityChildren(row)).toHaveLength(1);
  expect(maternityReview(row)).not.toContain(
    "Source Child Has No Local Patient Association",
  );
  expect(row.events[0]).toEqual(original);
  expect(row.events[0]?.childPatientId).toBeUndefined();
  expect(row.events[1]?.childPatientId).toBe(child.publicId);
});
it("requires the exact child association for a review and does not infer review from birth or association", () => {
  let row = repository.record(input, context, "one");
  const other = repository.record(input, context, "two");
  row = repository.activity(
    row.publicId,
    { ...account("child_association"), childDescription: "Source child A" },
    0,
    context,
    "child",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("child_review"),
      1,
      context,
      "no-basis",
    ),
  ).toThrow();
  expect(() =>
    repository.activity(
      other.publicId,
      {
        ...account("child_review"),
        childAssociationId: row.events[0]!.publicId,
      },
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Exact Child/);
  row = repository.activity(
    row.publicId,
    { ...account("child_review"), childAssociationId: row.events[0]!.publicId },
    1,
    context,
    "review",
  );
  expect(row.events[1]?.childAssociationId).toBe(row.events[0]?.publicId);
});
it("keeps handoff/acceptance and queries/replies exact, distinct and within the same context", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    account("handoff"),
    0,
    context,
    "handoff",
  );
  expect(maternityReview(row)).toContain(
    "Care Information Acceptance Not Linked",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("handoff_receipt"),
      1,
      context,
      "missing",
    ),
  ).toThrow(/Exact Handoff/);
  row = repository.activity(
    row.publicId,
    account("handoff_receipt", row.events[0]!.publicId),
    1,
    context,
    "accept",
  );
  expect(maternityReview(row)).not.toContain(
    "Care Information Acceptance Not Linked",
  );
});
it("preserves fixture duty/site boundaries and stale/retry history", () => {
  const row = repository.record(input, context, "root");
  expect(
    maternityFor(maternityStore.read(), { ...context, actorId: "reception" }),
  ).toEqual([]);
  expect(
    maternityFor(maternityStore.read(), { ...context, facilityId: "north" }),
  ).toEqual([]);
  repository.activity(row.publicId, account("query"), 0, context, "query");
  expect(
    repository.activity(row.publicId, account("query"), 0, context, "query")
      .events,
  ).toHaveLength(1);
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

it("uses maternal context and child/history/action sidebar sections without conflating child identity", () => {
  const row = repository.record(input, context, "navigation"),
    display = {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules("hospital"),
    };
  const nav = pageRegistry.recordNavigation(
    "specialty.maternityChildren",
    { work: row.publicId },
    display,
  )!;
  expect(nav.sections.map((section) => section.title)).toEqual([
    "Overview",
    "Child Associations",
    "Source Accounts",
    "Record Account",
  ]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(
    pageRegistry.match(`/care/maternity-newborn/${row.publicId}/detail`)?.key,
  ).toBe("specialty.maternityLegacy");
  expect(maternityStore.read().rows[0]!.events).toEqual([]);
});
