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
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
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
  clinicalStore.write({
    version: 1,
    next: 2,
    receipts: {},
    consultations: [
      {
        publicId: "SVR-CON-00000001",
        patientId: "SVR-PAT-00000001",
        organizationId: "savera",
        facilityId: "north",
        attendanceId: "SVR-ATT-00000001",
        clinicianId: "doctor",
        startedAt: "2026-12-03T04:00:00Z",
        notes: [
          {
            publicId: "note-v1",
            version: 1,
            bodyText: "Original note",
            kind: "consultation",
            authorId: "doctor",
            authoredAt: "2026-12-03T04:01:00Z",
            attestation: { actorId: "doctor", at: "2026-12-03T04:02:00Z" },
          },
          {
            publicId: "note-v2",
            version: 2,
            bodyText: "Draft addendum",
            kind: "addendum",
            reason: "Later clarification",
            authorId: "doctor",
            authoredAt: "2026-12-03T04:03:00Z",
            previousVersionId: "note-v1",
          },
        ],
      },
    ],
  });
});
afterEach(() => vi.unstubAllGlobals());
it("retains a legacy consultation destination and canonical overview without changing record identity", () => {
  expect(
    pageRegistry.build("clinical.detail", { consultation: "SVR-CON-00000001" }),
  ).toBe("/clinical/consultations/SVR-CON-00000001");
  expect(
    pageRegistry.match("/clinical/consultations/SVR-CON-00000001/detail")?.key,
  ).toBe("clinical.consultationLegacy");
});
it("keeps document and exact note-version routes within their own contextual sections", () => {
  const note = pageRegistry.recordNavigation(
    "clinical.noteVersion",
    { consultation: "SVR-CON-00000001", note: "note-v1" },
    display,
  )!;
  expect(note.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Notes And Addenda",
    "Documents",
  ]);
  expect(note.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "clinical.notes",
  ]);
  const docs = pageRegistry.recordNavigation(
    "clinical.documents",
    { consultation: "SVR-CON-00000001" },
    display,
  )!;
  expect(resolveWorkspaceRecord(docs, context)?.headerTitle).toBe(
    "Consultations > Asha Sharma > Documents",
  );
  expect(recordContextSources.consultation).toContain(clinicalStore);
  expect(recordContextSources.consultation).toContain(patientStore);
});
it("does not attest a draft or replace the signed original when the record shell is read", () => {
  const before = structuredClone(clinicalStore.read());
  resolveWorkspaceRecord(
    pageRegistry.recordNavigation(
      "clinical.notes",
      { consultation: "SVR-CON-00000001" },
      display,
    ),
    context,
  );
  expect(clinicalStore.read()).toEqual(before);
  expect(
    clinicalStore.read().consultations[0]!.notes[1]!.attestation,
  ).toBeUndefined();
});
it("suppresses the previous patient's name for a missing record, changed clinic or nonclinical account", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.detail",
    { consultation: "SVR-CON-00000001" },
    display,
  )!;
  expect(
    resolveWorkspaceRecord({ ...nav, recordId: "missing" }, context),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "reception" }),
  ).toBeNull();
});

it("labels an addendum editor from the actual signed-note history without rewriting the static route", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.edit",
    { consultation: "SVR-CON-00000001" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.sectionTitle).toBe("Addendum");
  expect(pageRegistry.get("clinical.edit").title).toBe("Consultation Note");
});
