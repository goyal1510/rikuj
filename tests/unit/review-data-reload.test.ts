import { afterEach, expect, it, vi } from "vitest";
import { writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { registrationFromPatient } from "../../packages/contracts/care/src/patient-view";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.resetModules();
});

it("retains owner-command edits and retry receipts across reload and interrupted-install replay", async () => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  const original = await import("../../apps/care/web/src/features/review-data");
  original.installReviewData();
  const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  };
  const doctor = { ...context, actorId: "doctor" };
  const patients =
    await import("../../apps/care/web/src/features/patients/local-repository");
  const patient = patients.patientStore
    .read()
    .patients.find((row) => row.publicId === "SVR-PAT-00000001")!;
  const edit = {
    ...registrationFromPatient(patient),
    preferredLanguageText: "Hindi And English",
  };
  const updated = patients.patientRepository.update(
    patient.publicId,
    edit,
    context,
    patient.revision,
    "reload-patient",
  );
  const scheduling =
    await import("../../apps/care/web/src/features/scheduling/local-repository");
  const arrivalInput = {
    clinicianId: "doctor",
    destination: "General Consultation",
  };
  const arrival = scheduling.schedulingRepository.arriveForPatient(
    patient.publicId,
    arrivalInput,
    context,
    "reload-arrival",
  );
  scheduling.schedulingRepository.route(arrival.publicId, context);
  const clinical =
    await import("../../apps/care/web/src/features/clinical/local-repository");
  const contact = clinical.clinicalRepository.start(arrival.publicId, doctor);
  const noteInput = {
    bodyText: "Fictional reload check; no clinical findings asserted.",
    kind: "consultation" as const,
  };
  const note = clinical.clinicalRepository.save(
    contact.publicId,
    noteInput,
    0,
    doctor,
    "reload-note",
  );
  const preferences =
    await import("../../apps/care/web/src/features/personal/preferences-repository");
  const tableDefaults = { pageSize: 25 as const, density: "compact" as const };
  preferences.personalPreferencesRepository.save(
    tableDefaults,
    0,
    context,
    "reload-preferences",
  );
  const bills =
    await import("../../apps/care/web/src/features/finance/bill-repository");
  const bill = bills.billDraftStore
    .read()
    .bills.find(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityId === context.facilityId &&
        !row.versions.at(-1)?.frozen,
    )!;
  expect(bill).toBeDefined();
  const version = bill.versions.at(-1)!.version;
  bills.billDraftRepository.freeze(
    bill.publicId,
    version,
    context,
    "reload-freeze",
  );
  const registry =
    await import("../../apps/care/web/src/features/review-data/stores");
  const before = Object.fromEntries(
    Object.entries(registry.reviewStores).map(([name, store]) => [
      name,
      structuredClone(store.read()),
    ]),
  );

  vi.resetModules();
  const reloaded = await import("../../apps/care/web/src/features/review-data");
  reloaded.installReviewData();
  const loadedRegistry =
    await import("../../apps/care/web/src/features/review-data/stores");
  for (const [name, store] of Object.entries(loadedRegistry.reviewStores))
    expect(store.read(), name).toEqual(before[name]);
  const reloadedPatients =
    await import("../../apps/care/web/src/features/patients/local-repository");
  expect(
    reloadedPatients.patientRepository.update(
      patient.publicId,
      edit,
      context,
      patient.revision,
      "reload-patient",
    ),
  ).toEqual(updated);
  const reloadedScheduling =
    await import("../../apps/care/web/src/features/scheduling/local-repository");
  expect(
    reloadedScheduling.schedulingRepository.arriveForPatient(
      patient.publicId,
      arrivalInput,
      context,
      "reload-arrival",
    ).publicId,
  ).toBe(arrival.publicId);
  const reloadedClinical =
    await import("../../apps/care/web/src/features/clinical/local-repository");
  expect(
    reloadedClinical.clinicalRepository.save(
      contact.publicId,
      noteInput,
      0,
      doctor,
      "reload-note",
    ),
  ).toEqual(note);
  const reloadedBills =
    await import("../../apps/care/web/src/features/finance/bill-repository");
  expect(
    reloadedBills.billDraftRepository.freeze(
      bill.publicId,
      version,
      context,
      "reload-freeze",
    ).publicId,
  ).toBe(bill.publicId);
  const reloadedPreferences =
    await import("../../apps/care/web/src/features/personal/preferences-repository");
  reloadedPreferences.personalPreferencesRepository.save(
    tableDefaults,
    0,
    context,
    "reload-preferences",
  );
  for (const [name, store] of Object.entries(loadedRegistry.reviewStores))
    expect(store.read(), name).toEqual(before[name]);

  // A previous tab may have persisted records but not its final install marker.
  data.set("rikuj.review-data.v1", JSON.stringify({ installed: false }));
  vi.resetModules();
  const retried = await import("../../apps/care/web/src/features/review-data");
  retried.installReviewData();
  const retriedRegistry =
    await import("../../apps/care/web/src/features/review-data/stores");
  for (const [name, store] of Object.entries(retriedRegistry.reviewStores))
    expect(store.read(), name).toEqual(before[name]);
  expect(JSON.parse(data.get("rikuj.review-data.v1")!)).toEqual({
    installed: true,
  });
  if (process.env.RIKUJ_UI_RELOAD_EVIDENCE) {
    const owners = Object.entries(retriedRegistry.reviewStores).map(
      ([name, store]) => {
        const state = store.read();
        return {
          owner: name,
          arrayRows: Object.fromEntries(
            Object.entries(state)
              .filter(([, value]) => Array.isArray(value))
              .map(([key, value]) => [key, (value as unknown[]).length]),
          ),
          sha256: createHash("sha256")
            .update(JSON.stringify(state))
            .digest("hex"),
        };
      },
    );
    writeFileSync(
      process.env.RIKUJ_UI_RELOAD_EVIDENCE,
      JSON.stringify(
        {
          limits:
            "Isolated fictional-store reload and retry proof, not browser IndexedDB, real API or concurrent multi-tab certification.",
          commands: [
            "patient update",
            "walk-in and routing",
            "consultation start and saved draft",
            "bill review freeze",
            "personal preferences",
          ],
          checks: [
            "exact owner state retained after module reload",
            "command receipts replay without duplicate writes",
            "incomplete-install marker replay preserves all existing owner states",
          ],
          owners,
        },
        null,
        2,
      ) + "\n",
    );
  }
});
