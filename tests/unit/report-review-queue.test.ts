import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { investigationReportRows } from "../../apps/care/web/src/features/diagnostics/report-projection";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import {
  diagnosticsStore,
  type InvestigationRequest,
} from "../../apps/care/web/src/features/diagnostics/local-repository";
import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "doctor",
};
function fixture(): InvestigationRequest {
  return {
    publicId: "request",
    organizationId: "savera",
    facilityId: "north",
    patientId: "SVR-PAT-00000001",
    caseId: "stay",
    requestedAt: "2026-12-02T04:00:00Z",
    requestedBy: "doctor",
    items: [
      {
        id: "item",
        label: "Source Investigation",
        reports: [
          {
            version: 1,
            sourceReference: "Original",
            receivedAt: "2026-12-02T05:00:00Z",
            recordedBy: "doctor",
            review: {
              at: "2026-12-02T06:00:00Z",
              actorId: "doctor",
              note: "Recorded review",
            },
          },
          {
            version: 2,
            sourceReference: "Later Source",
            receivedAt: "2026-12-03T05:00:00Z",
            recordedBy: "doctor",
          },
        ],
      },
    ],
  };
}
const original = structuredClone(diagnosticsStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  diagnosticsStore.write(structuredClone(original));
});
afterEach(() => vi.unstubAllGlobals());
it("retains original reviewed evidence while the later version remains independently pending", () => {
  const request = fixture(),
    before = structuredClone(request),
    patients = patientStore.read().patients;
  const all = investigationReportRows([request], patients, context);
  expect(all.map((row) => [row.version, Boolean(row.review)])).toEqual([
    [1, true],
    [2, false],
  ]);
  expect(
    all.filter((row) => !row.review).map((row) => row.sourceReference),
  ).toEqual(["Later Source"]);
  expect(
    investigationReportRows(
      [{ ...request, patientId: "missing" }],
      patients,
      context,
    ),
  ).toEqual([]);
  expect(
    investigationReportRows([request], patients, {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(request).toEqual(before);
});
it("keeps exact report context available after review and rejects the wrong item or malformed version", () => {
  const request = fixture();
  diagnosticsStore.write({ ...original, requests: [request] });
  const nav = pageRegistry.recordNavigation(
    "clinical.reportReview",
    { request: request.publicId, item: "item", version: "1" },
    {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    },
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    "Asha Sharma · Source Investigation · Receipt Version 1",
  );
  expect(
    resolveWorkspaceRecord(
      { ...nav, parameters: { ...nav.parameters, item: "wrong" } },
      context,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(
      { ...nav, parameters: { ...nav.parameters, version: "01" } },
      context,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
});
