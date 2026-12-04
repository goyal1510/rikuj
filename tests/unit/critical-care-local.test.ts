import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  criticalCareRepository as repository,
  criticalCareStore,
  criticalCareFor,
  criticalStaySnapshot,
} from "../../apps/care/web/src/features/critical-care/local-repository";
import {
  criticalCareReview,
  type CriticalCareInput,
  type CriticalCareAccountInput,
} from "../../packages/contracts/care/src/critical-care-view";
import {
  hospitalStore,
  hospitalRepository,
} from "../../apps/care/web/src/features/hospital/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "hospital",
    actorId: "administrator",
  },
  source = {
    sourceName: "Source Unit Team",
    sourceTimingText: "Source event time unknown",
    evidence: "Source account only",
  };
const initial = structuredClone(criticalCareStore.read()),
  stays = structuredClone(hospitalStore.read());
const peopleBaseline = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  patientStore.write(structuredClone(peopleBaseline));
  criticalCareStore.write(structuredClone(initial));
  hospitalStore.write(structuredClone(stays));
});
afterEach(() => vi.unstubAllGlobals());
function input(): CriticalCareInput {
  const stay = hospitalStore.read().cases[0]!;
  return {
    ...source,
    stayId: stay.publicId,
    stayBasis: criticalStaySnapshot(stay.publicId, context),
    title: "Source Unit Care Request",
    unitContext: "Source requested critical-care unit, no occupancy asserted",
    teamContext: "Source team acceptance unestablished",
    careContext: "Existing source records only",
    pendingContext: "Clarify accepted next responsibility",
  };
}
const account = (
  kind: CriticalCareAccountInput["kind"],
  relatedActivityId?: string,
): CriticalCareAccountInput => ({
  ...source,
  kind,
  relatedActivityId,
  scopeText: "Exact source event only",
  responsibleContext: "Source sending and receiving functions",
  remainingWork: "Remaining source work explicit",
  documentIds: [],
});
it("captures a stay source basis without creating admission, bed, clinical care or patient data", () => {
  const original = structuredClone(hospitalStore.read()),
    people = structuredClone(patientStore.read());
  const row = repository.record(input(), context, "root");
  expect(row.stayBasis.admissionAt).toBeUndefined();
  expect(row.stayBasis.currentLocation).toBeUndefined();
  expect(hospitalStore.read()).toEqual(original);
  expect(patientStore.read()).toEqual(people);
  expect(criticalCareReview(row)).toContain(
    "Source Team Responsibility Not Recorded",
  );
});
it("rejects a stale stay selection and preserves prior captured basis after actual source changes", () => {
  const data = input();
  hospitalRepository.admit(data.stayId, context);
  expect(() => repository.record(data, context, "stale")).toThrow(
    /Stay Context Changed/,
  );
  const fresh = {
    ...data,
    stayBasis: criticalStaySnapshot(data.stayId, context),
  };
  const row = repository.record(fresh, context, "fresh");
  hospitalRepository.allocate(data.stayId, "GW-01", context);
  expect(
    criticalStaySnapshot(data.stayId, context).currentLocation,
  ).toBeUndefined();
  hospitalRepository.arriveBed(data.stayId, context);
  expect(criticalStaySnapshot(data.stayId, context).currentLocation?.ward).toBe(
    "General Ward",
  );
  expect(
    criticalCareFor(criticalCareStore.read(), context)[0]?.stayBasis,
  ).toEqual(row.stayBasis);
  expect(row.stayBasis.currentLocation).toBeUndefined();
});
it("keeps source requested unit distinct from actual recorded location", () => {
  const data = input();
  hospitalRepository.admit(data.stayId, context);
  hospitalRepository.allocate(data.stayId, "GW-01", context);
  expect(
    criticalStaySnapshot(data.stayId, context).currentLocation,
  ).toBeUndefined();
  hospitalRepository.arriveBed(data.stayId, context);
  const row = repository.record(
    { ...data, stayBasis: criticalStaySnapshot(data.stayId, context) },
    context,
    "root",
  );
  expect(row.unitContext).toContain("critical-care");
  expect(row.stayBasis.currentLocation?.ward).toBe("General Ward");
  expect(hospitalStore.read().cases[0]?.movements.at(-1)?.bedId).toBe("GW-01");
});
it("requires hospital site, specific duty and matching stay scope", () => {
  const row = repository.record(input(), context, "root");
  expect(
    criticalCareFor(criticalCareStore.read(), {
      ...context,
      facilityId: "north",
    }),
  ).toEqual([]);
  expect(
    criticalCareFor(criticalCareStore.read(), {
      ...context,
      actorId: "reception",
    }),
  ).toEqual([]);
  expect(() =>
    criticalStaySnapshot(row.stayId, { ...context, facilityId: "north" }),
  ).toThrow(/Hospital/);
  expect(() =>
    repository.activity(
      row.publicId,
      account("request"),
      0,
      { ...context, actorId: "reception" },
      "denied",
    ),
  ).toThrow(/Not Available/);
  expect(() =>
    repository.record({ ...input(), stayId: "foreign" }, context, "foreign"),
  ).toThrow(/Not Found/);
});
it("retains an unlinked source destination acceptance without fabricating its request or movement", () => {
  let row = repository.record(input(), context, "root");
  const before = structuredClone(hospitalStore.read());
  row = repository.activity(
    row.publicId,
    account("transfer_acceptance"),
    0,
    context,
    "unlinked",
  );
  expect(criticalCareReview(row)).toContain(
    "Destination Acceptance Basis Not Linked",
  );
  expect(hospitalStore.read()).toEqual(before);
});
it("separates destination acceptance, actual departure/arrival accounts and pending-task ownership", () => {
  let row = repository.record(input(), context, "root");
  row = repository.activity(
    row.publicId,
    account("transfer_request"),
    0,
    context,
    "request",
  );
  const request = row.events[0]!.publicId;
  row = repository.activity(
    row.publicId,
    account("transfer_acceptance", request),
    1,
    context,
    "accept",
  );
  expect(criticalCareReview(row)).not.toContain(
    "Destination Acceptance Not Linked To Transfer Request",
  );
  row = repository.activity(
    row.publicId,
    account("departure"),
    2,
    context,
    "depart",
  );
  expect(criticalCareReview(row)).toContain(
    "Destination Arrival Not Linked To Departure",
  );
  row = repository.activity(
    row.publicId,
    account("arrival", row.events[2]!.publicId),
    3,
    context,
    "arrival",
  );
  expect(criticalCareReview(row)).not.toContain(
    "Destination Arrival Not Linked To Departure",
  );
  row = repository.activity(
    row.publicId,
    account("task_handoff"),
    4,
    context,
    "task",
  );
  expect(criticalCareReview(row)).toContain(
    "Pending Work Acceptance Not Linked",
  );
  expect(() =>
    repository.activity(
      row.publicId,
      account("task_acceptance", request),
      5,
      context,
      "wrong",
    ),
  ).toThrow(/Exact Task/);
  row = repository.activity(
    row.publicId,
    account("task_acceptance", row.events[4]!.publicId),
    5,
    { ...context, actorId: "nurse" },
    "task-accept",
  );
  expect(criticalCareReview(row)).not.toContain(
    "Pending Work Acceptance Not Linked",
  );
});
it("rejects foreign links/stale writes and keeps replay/history without source side effects", () => {
  let row = repository.record(input(), context, "root");
  const other = repository.record(input(), context, "other");
  row = repository.activity(
    row.publicId,
    account("task_handoff"),
    0,
    context,
    "handoff",
  );
  expect(() =>
    repository.activity(
      other.publicId,
      account("task_acceptance", row.events[0]!.publicId),
      0,
      context,
      "foreign",
    ),
  ).toThrow(/Does Not Belong/);
  expect(
    repository.activity(
      row.publicId,
      account("task_handoff"),
      0,
      context,
      "handoff",
    ).events,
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

it("uses contextual sidebar sections and preserves legacy critical record URLs without exposing a cross-clinic name", () => {
  const row = repository.record(input(), context, "navigation");
  const display = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("hospital"),
  };
  const nav = pageRegistry.recordNavigation(
    "specialty.criticalAccounts",
    { work: row.publicId },
    display,
  )!;
  expect(nav.family).toBe("critical_context");
  expect(nav.sections.map((section) => section.title)).toEqual([
    "Overview",
    "Source Accounts",
    "Record Account",
    "Stay Records",
  ]);
  expect(
    nav.sections
      .filter((section) => section.active)
      .map((section) => section.key),
  ).toEqual(["specialty.criticalAccounts"]);
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(row.title);
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "north" }),
  ).toBeNull();
  expect(
    pageRegistry.match(`/care/critical-care/${row.publicId}/detail`)?.key,
  ).toBe("specialty.criticalLegacy");
});

it("retains captured critical-care stay evidence while hiding a patient outside the active clinic", () => {
  const row = repository.record(input(), context, "scoped"),
    history = structuredClone(criticalCareStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === row.patientId
        ? { ...patient, facilityIds: ["north"] }
        : patient,
    ),
  }));
  expect(criticalCareFor(criticalCareStore.read(), context)).toEqual([]);
  expect(criticalCareStore.read()).toEqual(history);
});
