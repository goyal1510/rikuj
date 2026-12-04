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
import {
  prescriptionStore,
  prescriptionRepository,
} from "../../apps/care/web/src/features/clinical/prescription-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "../../apps/care/web/src/features/clinical/performed-work-repository";
const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "doctor",
  },
  display = {
    capabilities: displayCapabilities("doctor"),
    modules: enabledModules("north"),
  };
beforeEach(() => {
  const map = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => map.get(k) ?? null,
    setItem: (k: string, v: string) => map.set(k, v),
  });
  prescriptionStore.write({
    version: 1,
    next: 1,
    prescriptions: [],
    receipts: {},
  });
  performedWorkStore.write({ version: 1, next: 1, records: [], receipts: {} });
});
afterEach(() => vi.unstubAllGlobals());
const prescription = () =>
  prescriptionRepository.save(
    {
      patientId: "SVR-PAT-00000001",
      authoredOn: "2026-12-03",
      items: [
        {
          medicationText: "Item As Prescribed",
          directionsText: "Supplied directions only",
        },
      ],
    },
    context,
    "rx",
  );
const work = () =>
  savePerformedWork(
    {
      patientId: "SVR-PAT-00000001",
      name: "Recorded Review",
      completion: "reported_unknown",
      performerBasis: "unknown",
      performerUnknownReason: "Not established by source",
      actualScopeText: "Supplied report is not verified performance",
      timingSourceText: "Original source timing uncertain",
      sourceContext: "Outside source account",
      documentIds: [],
      planLinks: [],
    },
    context,
    "work",
  );
it("routes prescriptions and work through canonical overviews with legacy destinations retained", () => {
  const rx = prescription(),
    w = work();
  expect(
    pageRegistry.build("clinical.prescription", { prescription: rx.publicId }),
  ).toBe("/clinical/prescriptions/" + rx.publicId);
  expect(
    pageRegistry.match("/clinical/prescriptions/" + rx.publicId + "/detail")
      ?.key,
  ).toBe("clinical.prescriptionLegacy");
  expect(pageRegistry.build("clinical.workrecord", { work: w.publicId })).toBe(
    "/clinical/performed-work/" + w.publicId,
  );
  expect(
    pageRegistry.match("/clinical/performed-work/" + w.publicId + "/detail")
      ?.key,
  ).toBe("clinical.workLegacy");
});
it("resolves patient-scoped prescription and actual-work names without exposing IDs", () => {
  const rx = prescription(),
    w = work();
  const rxNav = pageRegistry.recordNavigation(
    "clinical.prescriptionVersions",
    { prescription: rx.publicId },
    display,
  )!;
  const workNav = pageRegistry.recordNavigation(
    "clinical.workVersions",
    { work: w.publicId },
    display,
  )!;
  expect(resolveWorkspaceRecord(rxNav, context)?.headerTitle).toBe(
    "Prescriptions > Asha Sharma > Versions",
  );
  expect(resolveWorkspaceRecord(workNav, context)?.headerTitle).toBe(
    "Recorded Clinical Work > Recorded Review > Versions",
  );
  expect(recordContextSources.prescription).toContain(prescriptionStore);
  expect(recordContextSources.work).toContain(performedWorkStore);
  expect(
    resolveWorkspaceRecord(rxNav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(workNav, { ...context, actorId: "reception" }),
  ).toBeNull();
});
it("keeps the Versions section active on exact version routes and editing under Overview", () => {
  const rx = prescription(),
    w = work();
  const pairs = [
    pageRegistry.recordNavigation(
      "clinical.prescriptionVersion",
      { prescription: rx.publicId, version: "1" },
      display,
    )!,
    pageRegistry.recordNavigation(
      "clinical.workVersion",
      { work: w.publicId, version: "1" },
      display,
    )!,
  ];
  expect(
    pairs.map((n) => n.sections.filter((s) => s.active).map((s) => s.title)),
  ).toEqual([["Versions"], ["Versions"]]);
  const editing = pageRegistry.recordNavigation(
    "clinical.prescriptionEdit",
    { prescription: rx.publicId },
    display,
  )!;
  expect(editing.sections.filter((s) => s.active).map((s) => s.title)).toEqual([
    "Overview",
  ]);
});
it("does not issue a prescription or reinterpret work completion by reading its contextual shell", () => {
  const rx = prescription(),
    w = work(),
    before = [
      structuredClone(prescriptionStore.read()),
      structuredClone(performedWorkStore.read()),
    ];
  resolveWorkspaceRecord(
    pageRegistry.recordNavigation(
      "clinical.prescription",
      { prescription: rx.publicId },
      display,
    ),
    context,
  );
  resolveWorkspaceRecord(
    pageRegistry.recordNavigation(
      "clinical.workrecord",
      { work: w.publicId },
      display,
    ),
    context,
  );
  expect([prescriptionStore.read(), performedWorkStore.read()]).toEqual(before);
  expect(rx.versions[0]!.issued).toBeUndefined();
  expect(w.versions[0]!.data.completion).toBe("reported_unknown");
});
