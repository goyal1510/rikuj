import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, it, expect, vi } from "vitest";
import {
  homeRequestRepository as repository,
  homeRequestStore,
  homeRequestsFor,
} from "../../apps/care/web/src/features/home-services/request-repository";
import {
  homeRequestLatestDecision,
  type HomeRequestInput,
  type HomeRequestActivityInput,
} from "../../packages/contracts/care/src/home-request-view";
import { performedWorkStore } from "../../apps/care/web/src/features/clinical/performed-work-repository";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  },
  source = {
    sourceName: "Clinic coordination desk",
    sourceTimingText: "Requested next week, exact date unknown",
    evidence: "Fictional source enquiry",
  },
  initial = structuredClone(homeRequestStore.read());
const input: HomeRequestInput = {
  ...source,
  title: "Home Support Enquiry",
  patientId: "SVR-PAT-00000001",
  patientContext: "Local scoped patient",
  requesterContext:
    "Patient's relative requested information; authority not verified",
  requestedService: "Source-requested home support for assessment",
  locationContext: "Jaipur home area, access details not supplied",
  timingContext: "Next week, schedule not agreed",
  instructionContext: "Clinical instruction packet not received",
  receivingTeam: "Requested home-service team",
};
const patientInitial = structuredClone(patientStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  patientStore.write(structuredClone(patientInitial));
  homeRequestStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
function activity(
  kind: HomeRequestActivityInput["kind"],
): HomeRequestActivityInput {
  return {
    ...source,
    kind,
    scopeText: "Scoped source account and its known limits",
    responsibleContext: "Named source receiving team",
    instructionContext:
      "Source instruction and receipt/review uncertainty kept explicit",
    documentIds: [],
  };
}
it("keeps requester relationship, enquiry and clinical instruction gaps separate from accepted work", () => {
  const row = repository.record(input, context, "request");
  expect(row.requesterContext).toBe(input.requesterContext);
  expect(homeRequestLatestDecision(row)).toBeUndefined();
  expect(row.events).toEqual([]);
  expect(row).not.toHaveProperty("consented");
  expect(row).not.toHaveProperty("sharingAllowed");
  expect(row).not.toHaveProperty("scheduled");
});
it("does not turn received information or an assessment account into service acceptance", () => {
  const row = repository.record(input, context, "request");
  repository.activity(
    row.publicId,
    activity("information_received"),
    0,
    context,
    "received",
  );
  const assessed = repository.activity(
    row.publicId,
    activity("assessment_account"),
    1,
    context,
    "assessed",
  );
  expect(homeRequestLatestDecision(assessed)).toBeUndefined();
  expect(assessed.events.map((event) => event.kind)).toEqual([
    "information_received",
    "assessment_account",
  ]);
});
it("retains scoped acceptance independently from actual attendance, clinical work, admissions and later coordination", () => {
  const clinical = structuredClone(performedWorkStore.read()),
    hospital = structuredClone(hospitalStore.read()),
    row = repository.record(input, context, "request"),
    accepted = repository.activity(
      row.publicId,
      activity("acceptance_account"),
      0,
      context,
      "accept",
    ),
    note = repository.activity(
      row.publicId,
      activity("coordination"),
      1,
      context,
      "note",
    );
  expect(homeRequestLatestDecision(note)).toEqual(accepted.events[0]);
  expect(performedWorkStore.read()).toEqual(clinical);
  expect(hospitalStore.read()).toEqual(hospital);
  expect(note).not.toHaveProperty("serviceCompleted");
});
it("preserves earlier acceptance when a later source decline or withdrawal changes the recorded decision context", () => {
  const row = repository.record(input, context, "request"),
    accepted = repository.activity(
      row.publicId,
      activity("acceptance_account"),
      0,
      context,
      "accept",
    ),
    declined = repository.activity(
      row.publicId,
      {
        ...activity("decline_account"),
        relatedActivityId: accepted.events[0]!.publicId,
      },
      1,
      context,
      "decline",
    );
  expect(homeRequestLatestDecision(declined)?.kind).toBe("decline_account");
  expect(declined.events[0]).toEqual(accepted.events[0]);
  const withdrawn = repository.activity(
    row.publicId,
    activity("withdrawal"),
    2,
    context,
    "withdraw",
  );
  expect(homeRequestLatestDecision(withdrawn)?.kind).toBe("withdrawal");
  expect(withdrawn.events).toHaveLength(3);
});
it("can retain an unlinked source person with uncertain location or timing without a fabricated local patient or exact appointment", () => {
  const row = repository.record(
    {
      ...input,
      patientId: undefined,
      patientContext:
        "Source-described person; local registration not established",
      locationContext: "Home address not supplied; confirmation pending",
    },
    context,
    "source-only",
  );
  expect(row.patientName).toBeUndefined();
  expect(row.patientId).toBeUndefined();
  expect(row.timingContext).toContain("not agreed");
});
it("replays once and rejects stale, unrelated, cross-site, wrong-duty or unsupported document writes", () => {
  const row = repository.record(input, context, "request");
  expect(repository.record(input, context, "request")).toEqual(row);
  const data = activity("information_query"),
    saved = repository.activity(row.publicId, data, 0, context, "query");
  expect(repository.activity(row.publicId, data, 0, context, "query")).toEqual(
    saved,
  );
  expect(() =>
    repository.activity(row.publicId, data, 0, context, "stale"),
  ).toThrow("Request Changed");
  expect(() =>
    repository.activity(
      row.publicId,
      { ...data, relatedActivityId: "OTHER-REQUEST" },
      1,
      context,
      "wrong-link",
    ),
  ).toThrow("Does Not Belong");
  expect(() =>
    repository.activity(
      row.publicId,
      { ...data, documentIds: ["OTHER-PATIENT-DOC"] },
      1,
      context,
      "document",
    ),
  ).toThrow("Source File Handling Is Not Available");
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
    homeRequestsFor(homeRequestStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
});

it("keeps an intake without local registration navigable without exposing it in another clinic", () => {
  const row = repository.record(
    { ...input, patientId: undefined },
    context,
    "unlinked-navigation",
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  expect(
    pageRegistry.match(`/home-services/requests/${row.publicId}/detail`)?.key,
  ).toBe("home.requestLegacy");
  for (const key of [
    "home.request",
    "home.requestHistory",
    "home.requestActivity",
    "home.requestArrangementNew",
  ] as const) {
    const nav = pageRegistry.recordNavigation(
      key,
      { request: row.publicId },
      display,
    )!;
    expect(nav.sections.map((s) => s.title)).toEqual([
      "Overview",
      "Request History",
    ]);
    expect(resolveWorkspaceRecord(nav, context)?.name).toBe(input.title);
    expect(
      resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
    ).toBeNull();
    expect(
      resolveWorkspaceRecord(nav, { ...context, actorId: "reception" }),
    ).toBeNull();
  }
  expect(homeRequestStore.read().rows[0]!.events).toEqual([]);
});
it("keeps source-only enquiries available and preserves patient-linked history outside the active clinic", () => {
  const linked = repository.record(input, context, "linked"),
    sourceOnly = repository.record(
      { ...input, patientId: undefined, title: "Source-Only Enquiry" },
      context,
      "source-only",
    ),
    saved = structuredClone(homeRequestStore.read());
  patientStore.update((state) => ({
    ...state,
    patients: state.patients.map((patient) =>
      patient.publicId === linked.patientId
        ? { ...patient, facilityIds: ["hospital"] }
        : patient,
    ),
  }));
  expect(
    homeRequestsFor(homeRequestStore.read(), context).map(
      (row) => row.publicId,
    ),
  ).toEqual([sourceOnly.publicId]);
  expect(homeRequestStore.read()).toEqual(saved);
});
