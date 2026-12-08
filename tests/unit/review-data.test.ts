import { it, expect, vi, afterEach } from "vitest";
import { createHash } from "node:crypto";
import {
  buildReviewData,
  mergeReviewState,
  installReviewData,
} from "../../apps/care/web/src/features/review-data";
import { reviewStores } from "../../apps/care/web/src/features/review-data/stores";
import { createBrowserStore } from "../../apps/care/web/src/features/local/browser-store";
import { reviewDocumentText } from "../../apps/care/web/src/features/review-data/document-content";
import { getLocalFile } from "../../apps/care/web/src/features/documents/local-file-store";
import { patientViewSchema } from "../../packages/contracts/care/src/patient-view";
import { reportSelectionSchema } from "../../packages/contracts/care/src/saved-report-view";

const examples = buildReviewData();
const exampleCount = Object.values(examples).reduce(
  (total, state) =>
    total +
    Object.values(state)
      .filter(Array.isArray)
      .reduce((sum, rows) => sum + rows.length, 0),
  0,
);
afterEach(() => vi.unstubAllGlobals());

it(`populates ${exampleCount} records/history entries deterministically within the browser-storage budget`, () => {
  expect(examples.patientStore.patients).toHaveLength(224);
  expect(examples.schedulingStore.appointments).toHaveLength(181);
  expect(examples.clinicalStore.consultations.length).toBeGreaterThan(70);
  expect(JSON.stringify(buildReviewData())).toBe(JSON.stringify(examples));
  // localStorage can account for UTF-16 characters. Leave room for reviewer edits.
  expect(JSON.stringify(examples).length).toBeLessThan(2_200_000);
  const intentionallyEmpty = new Set([
    "registrationReviewStore",
    "inboxReadStore",
    "personalPreferencesStore",
  ]);
  for (const [name, state] of Object.entries(examples)) {
    if (intentionallyEmpty.has(name)) continue;
    const rows = Object.values(state).filter(Array.isArray).flat();
    expect(rows.length, name).toBeGreaterThan(0);
  }
});

it("keeps scheduling, care, billing and source references on their actual patient and site", () => {
  const patients = new Map(
    examples.patientStore.patients.map((row) => [row.publicId, row]),
  );
  for (const state of Object.values(examples))
    for (const rows of Object.values(state).filter(Array.isArray))
      for (const row of rows) {
        if (!row.patientId || !row.organizationId || !row.facilityId) continue;
        const patient = patients.get(row.patientId);
        expect(patient, row.publicId).toBeDefined();
        expect(patient?.organizationId, row.publicId).toBe(row.organizationId);
        expect(patient?.facilityIds, row.publicId).toContain(row.facilityId);
      }
  for (const consult of examples.clinicalStore.consultations) {
    const attendance = examples.schedulingStore.attendances.find(
      (row) => row.publicId === consult.attendanceId,
    );
    expect(attendance?.patientId).toBe(consult.patientId);
    expect(attendance?.facilityId).toBe(consult.facilityId);
  }
  for (const charge of examples.chargeStore.charges) {
    const work = examples.performedWorkStore.records.find(
      (row) => row.publicId === charge.versions[0]!.data.workId,
    );
    expect(work?.patientId).toBe(charge.patientId);
    expect(work?.facilityId).toBe(charge.facilityId);
  }
  for (const bill of examples.billDraftStore.bills)
    for (const line of bill.versions[0]!.lines) {
      const charge = examples.chargeStore.charges.find(
        (row) => row.publicId === line.chargeId,
      );
      expect(charge?.patientId).toBe(bill.patientId);
      expect(charge?.versions[0]?.data.lineAmount).toBe(line.lineAmount);
    }
  for (const claim of examples.claimSourceStore.rows) {
    if (claim.claimRouteText === "Cashless")
      expect(claim.claimantContext).toBe(
        claim.organizationId === "savera"
          ? "Savera Health"
          : "Riverbend Health",
      );
    expect(claim.fundingSnapshot?.publicId).toBe(claim.fundingCaseId);
  }
  for (const supply of examples.supplyStore.supplies) {
    const prescription = examples.prescriptionStore.prescriptions.find(
      (row) => row.publicId === supply.prescriptionId,
    );
    expect(prescription?.patientId).toBe(supply.patientId);
    expect(prescription?.versions[0]?.issued).toBeDefined();
  }
});

it("retains unknown demographics, distinct workflow states, valid view selections and exact attachment bytes", async () => {
  examples.patientStore.patients.forEach((row) =>
    expect(patientViewSchema.safeParse(row).success, row.publicId).toBe(true),
  );
  expect(
    examples.patientStore.patients.some(
      (row) => !row.dateOfBirth && row.reportedAge === undefined,
    ),
  ).toBe(true);
  expect(
    examples.schedulingStore.appointments.some(
      (row) => row.state === "cancelled",
    ),
  ).toBe(true);
  expect(
    examples.clinicalStore.consultations.some((row) =>
      row.notes.some((note) => note.attestation),
    ),
  ).toBe(true);
  expect(
    examples.clinicalStore.consultations.some(
      (row) => row.notes.length && !row.notes.at(-1)?.attestation,
    ),
  ).toBe(true);
  expect(
    new Set(examples.claimSourceStore.rows.map((row) => row.claimRouteText))
      .size,
  ).toBe(2);
  for (const view of examples.savedReportStore.views)
    expect(
      reportSelectionSchema.safeParse(view.versions[0]!.selection).success,
    ).toBe(true);
  const document = examples.documentStore.documents[0]!;
  const blob = await getLocalFile(document.blobKey);
  expect(await blob?.text()).toBe(reviewDocumentText);
  expect(blob?.size).toBe(document.size);
  expect(createHash("sha256").update(reviewDocumentText).digest("hex")).toBe(
    document.hash,
  );
});

it("preserves edited rows and receipts, fills missing rows and advances counters only once", () => {
  const current = {
    version: 1,
    next: 7,
    rows: [{ publicId: "SVR-X-00000001", title: "Edited" }],
    receipts: { saved: true },
  };
  const additions = {
    ...current,
    next: 3,
    rows: [
      { publicId: "SVR-X-00000001", title: "Original" },
      { publicId: "SVR-X-00900001", title: "Added" },
    ],
    receipts: {},
  };
  const merged = mergeReviewState(current, additions);
  expect(merged.rows).toEqual([current.rows[0], additions.rows[1]]);
  expect(merged.receipts).toEqual({ saved: true });
  expect(merged.next).toBe(900002);
  expect(mergeReviewState(merged, additions)).toEqual(merged);
  expect(current.rows).toHaveLength(1);
});

it("installs examples into an existing browser without replacing edits, then performs no repeat writes", () => {
  const data = new Map<string, string>();
  const setItem = vi.fn((key: string, value: string) => data.set(key, value));
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem,
  });
  const patients = structuredClone(reviewStores.patientStore.read());
  patients.patients[0]!.preferredLanguageText = "Reviewer Edit";
  reviewStores.patientStore.write(patients);
  installReviewData();
  expect(
    reviewStores.patientStore.read().patients[0]!.preferredLanguageText,
  ).toBe("Reviewer Edit");
  const calls = setItem.mock.calls.length;
  installReviewData();
  expect(setItem).toHaveBeenCalledTimes(calls);
  expect(reviewStores.patientStore.read().patients).toHaveLength(224);
  expect(reviewStores.patientStore.read().next.savera).toBeGreaterThan(900150);
});

it("keeps a failed-persistence write usable in memory even when an older stored value exists", () => {
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: () => '{"value":1}',
    setItem: () => {
      throw new Error("Quota");
    },
  });
  const store = createBrowserStore(
    "review-quota",
    { value: 0 },
    (value) => value as { value: number },
  );
  expect(store.read().value).toBe(1);
  expect(store.write({ value: 2 })).toBe(false);
  expect(store.read().value).toBe(2);
});

it("keeps fresh home allocations on accepted requests, agreed arrangements and an available field account", async () => {
  const { homeFieldProfiles } =
    await import("../../apps/care/web/src/features/home-services/service-repository");
  const { homeRequestLatestDecision } =
    await import("../../packages/contracts/care/src/home-request-view");
  for (const service of examples.homeServiceStore.rows) {
    const version = service.versions.at(-1)!;
    const context = {
      organizationId: service.organizationId,
      facilityId: service.facilityId,
      actorId: "administrator",
    };
    expect(
      homeFieldProfiles(context).some(
        (profile) => profile.id === version.assignedActorId,
      ),
      service.publicId,
    ).toBe(true);
    const arrangement = examples.homeArrangementStore.rows.find(
      (row) => row.publicId === service.arrangementId,
    )!;
    expect(arrangement.versions.at(-1)).toMatchObject({
      version: version.arrangementVersion,
      accountKind: "agreed",
    });
    const request = examples.homeRequestStore.rows.find(
      (row) => row.publicId === arrangement.requestId,
    )!;
    expect(homeRequestLatestDecision(request)?.kind).toBe("acceptance_account");
  }
  for (const handover of examples.homeHandoverStore.rows) {
    expect(handover.receiverActorId).not.toBe(handover.recordedBy);
    expect(
      examples.homeServiceStore.rows.some(
        (service) => service.publicId === handover.serviceId,
      ),
    ).toBe(true);
  }
  expect(
    examples.homeRequestStore.rows.some(
      (row) => row.facilityId === "riverbend",
    ),
  ).toBe(true);
  expect(
    examples.homeServiceStore.rows.some(
      (row) => row.facilityId === "riverbend",
    ),
  ).toBe(false);
  expect(
    examples.homeEquipmentStore.rows.some(
      (row) => row.facilityId === "riverbend" && !row.serviceId,
    ),
  ).toBe(true);
});
