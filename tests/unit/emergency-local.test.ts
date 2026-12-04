import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  emergencyRepository as repository,
  emergencyStore,
  emergencyFor,
} from "../../apps/care/web/src/features/emergency/local-repository";
import {
  emergencyReview,
  type EmergencyInput,
  type EmergencyAccountInput,
} from "../../packages/contracts/care/src/emergency-view";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "hospital",
  actorId: "administrator",
};
const source = {
  sourceName: "Source Emergency Desk",
  sourceTimingText: "Source arrival time unknown",
  evidence: "Supplied account only, not witnessed care",
};
const input: EmergencyInput = {
  ...source,
  title: "Emergency Handoff Review",
  subjectDescription:
    "Source identity unestablished; not an identification decision",
  arrivalContext: "Source entrance and mode uncertain",
  responsibilityContext: "Source team acceptance not supplied",
  packetContext: "Source packet version unclear",
  pendingContext: "Next responsible source function to clarify",
};
const baseline = structuredClone(emergencyStore.read());
const peopleBaseline = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  patientStore.write(structuredClone(peopleBaseline));
  emergencyStore.write(structuredClone(baseline));
});
afterEach(() => vi.unstubAllGlobals());
const account = (
  kind: EmergencyAccountInput["kind"],
  relatedActivityId?: string,
): EmergencyAccountInput => ({
  ...source,
  kind,
  relatedActivityId,
  scopeText: "Source event scope only",
  responsibleContext: "Source receiver separately identified",
  remainingWork: "Source follow-up remains",
  documentIds: [],
});
it("permits a source-only identity without inventing a patient, OPD attendance or admission", () => {
  const snapshots = [
    structuredClone(patientStore.read()),
    structuredClone(schedulingStore.read()),
    structuredClone(hospitalStore.read()),
    structuredClone(clinicalStore.read()),
  ];
  const row = repository.record(input, context, "root");
  expect(row.patientId).toBeUndefined();
  expect(emergencyReview(row)).toContain(
    "Local Patient Association Not Established",
  );
  expect([
    patientStore.read(),
    schedulingStore.read(),
    hospitalStore.read(),
    clinicalStore.read(),
  ]).toEqual(snapshots);
});
it("validates a known patient against this actual hospital without treating it as verified identity", () => {
  const patient = patientStore
    .read()
    .patients.find(
      (p) =>
        p.organizationId === "savera" && p.facilityIds.includes("hospital"),
    )!;
  const row = repository.record(
    { ...input, patientId: patient.publicId },
    context,
    "patient",
  );
  expect(row.patientName).toBeTruthy();
  expect(row.subjectDescription).toContain("not an identification decision");
  expect(() =>
    repository.record({ ...input, patientId: "missing" }, context, "missing"),
  ).toThrow(/Not Found/);
});
it("requires hospital context and the specific local coordination duty", () => {
  const row = repository.record(input, context, "root");
  expect(
    emergencyFor(emergencyStore.read(), { ...context, facilityId: "north" }),
  ).toEqual([]);
  expect(
    emergencyFor(emergencyStore.read(), { ...context, actorId: "reception" }),
  ).toEqual([]);
  expect(
    emergencyFor(emergencyStore.read(), {
      ...context,
      organizationId: "riverbend",
    }),
  ).toEqual([]);
  expect(() =>
    repository.record(input, { ...context, facilityId: "north" }, "clinic"),
  ).toThrow(/Hospital/);
  expect(() =>
    repository.activity(
      row.publicId,
      account("arrival"),
      0,
      { ...context, actorId: "reception" },
      "denied",
    ),
  ).toThrow(/Not Available/);
});
it("keeps entrance receipt separate from attributed clinical-team acceptance", () => {
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    account("arrival"),
    0,
    context,
    "arrival",
  );
  expect(emergencyReview(row)).toContain(
    "Entrance Receipt Does Not Establish Clinical Responsibility",
  );
  row = repository.activity(
    row.publicId,
    account("team_acceptance"),
    1,
    { ...context, actorId: "nurse" },
    "team",
  );
  expect(row.events[1]?.recordedBy).toBe("nurse");
  expect(emergencyReview(row)).not.toContain(
    "Entrance Receipt Does Not Establish Clinical Responsibility",
  );
});
it("links paper receipt separately from pending-work responsibility and rejects wrong or foreign bases", () => {
  let row = repository.record(input, context, "one");
  const other = repository.record(input, context, "two");
  row = repository.activity(
    row.publicId,
    account("packet_sent"),
    0,
    context,
    "packet",
  );
  const packet = row.events[0]!.publicId;
  row = repository.activity(
    row.publicId,
    account("handoff"),
    1,
    context,
    "handoff",
  );
  const handoff = row.events[1]!.publicId;
  expect(() =>
    repository.activity(
      row.publicId,
      account("handoff_receipt", packet),
      2,
      context,
      "wrong",
    ),
  ).toThrow(/Exact Packet/);
  expect(() =>
    repository.activity(
      other.publicId,
      account("packet_receipt", packet),
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  row = repository.activity(
    row.publicId,
    account("packet_receipt", packet),
    2,
    context,
    "receipt",
  );
  expect(emergencyReview(row)).not.toContain("Packet Receipt Not Linked");
  expect(emergencyReview(row)).toContain("Pending Work Acceptance Not Linked");
  row = repository.activity(
    row.publicId,
    account("handoff_receipt", handoff),
    3,
    context,
    "accept",
  );
  expect(emergencyReview(row)).not.toContain(
    "Pending Work Acceptance Not Linked",
  );
  expect(row.events).toHaveLength(4);
});
it("does not derive physical departure, a bed allocation or new stay from a source disposition", () => {
  const original = structuredClone(hospitalStore.read());
  let row = repository.record(input, context, "root");
  row = repository.activity(
    row.publicId,
    account("disposition"),
    0,
    context,
    "decision",
  );
  expect(emergencyReview(row)).toContain("Physical Departure Not Recorded");
  expect(hospitalStore.read()).toEqual(original);
  row = repository.activity(
    row.publicId,
    account("departure"),
    1,
    context,
    "departure",
  );
  expect(emergencyReview(row)).not.toContain("Physical Departure Not Recorded");
  expect(hospitalStore.read()).toEqual(original);
});
it("preserves retry, stale-edit and earlier-history boundaries", () => {
  const row = repository.record(input, context, "root");
  expect(repository.record(input, context, "root").publicId).toBe(row.publicId);
  repository.activity(
    row.publicId,
    account("assessment"),
    0,
    { ...context, actorId: "doctor" },
    "assessment",
  );
  repository.activity(
    row.publicId,
    account("assessment"),
    0,
    { ...context, actorId: "doctor" },
    "assessment",
  );
  expect(emergencyStore.read().rows[0]?.events).toHaveLength(1);
  expect(() =>
    repository.activity(
      row.publicId,
      account("clarification"),
      0,
      context,
      "stale",
    ),
  ).toThrow(/History Changed/);
  expect(() =>
    repository.record({ ...input, title: "changed" }, context, "root"),
  ).toThrow(/Different Changes/);
});

it("uses contextual sidebar sections and preserves legacy emergency record URLs without exposing a cross-clinic name", () => {
  const row = repository.record(input, context, "navigation");
  const display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("hospital"),
  };
  const nav = pageRegistry.recordNavigation(
    "specialty.emergencyAccounts",
    { work: row.publicId },
    display,
  )!;
  expect(nav.family).toBe("emergency_context");
  expect(nav.sections.map((section) => section.title)).toEqual([
    "Overview",
    "Source Accounts",
    "Record Account",
    "Patient Records",
  ]);
  expect(
    nav.sections
      .filter((section) => section.active)
      .map((section) => section.key),
  ).toEqual(["specialty.emergencyAccounts"]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(
    pageRegistry.match(`/care/emergency/${row.publicId}/detail`)?.key,
  ).toBe("specialty.emergencyLegacy");
});

it("preserves source-only emergency work when a linked patient's current clinic association changes", () => {
  const linked = repository.record(
      { ...input, patientId: "SVR-PAT-00000029" },
      context,
      "linked",
    ),
    sourceOnly = repository.record(input, context, "source-only"),
    history = structuredClone(emergencyStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === linked.patientId
        ? { ...patient, facilityIds: ["north"] }
        : patient,
    ),
  }));
  expect(
    emergencyFor(emergencyStore.read(), context).map((row) => row.publicId),
  ).toEqual([sourceOnly.publicId]);
  expect(emergencyStore.read()).toEqual(history);
});
