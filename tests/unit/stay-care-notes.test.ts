import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { buildReviewData } from "../../apps/care/web/src/features/review-data";
import { hospitalStore } from "../../apps/care/web/src/features/hospital/local-repository";
import { patientStore } from "../../apps/care/web/src/features/patients/local-repository";
import { stayCareNoteRepository as repo } from "../../apps/care/web/src/features/hospital/care-note-repository";
import { stayHistory } from "../../apps/care/web/src/features/hospital/hospital-history";
import { stayCareNoteAnchor } from "../../apps/care/web/src/features/hospital/presentation";
const examples = buildReviewData();
const nurse = {
  organizationId: "savera",
  facilityId: "hospital",
  actorId: "nurse",
};
const doctor = { ...nurse, actorId: "doctor" };
const input = {
  bodyText:
    "Supplied ward care note. No clinical values, medicine administration or assessment is inferred.",
  sourceAuthor: "Source Ward Nurse",
  sourceTimingText: "Source morning period; exact time not supplied",
  sourceContext: "Ward paperwork",
};
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => data.get(key) ?? null,
    setItem: (key: string, value: string) => data.set(key, value),
  });
  hospitalStore.write(structuredClone(examples.hospitalStore));
  patientStore.write(structuredClone(examples.patientStore));
});
afterEach(() => vi.unstubAllGlobals());
function stay() {
  return hospitalStore
    .read()
    .cases.find((row) => row.admission && !row.departure)!;
}
it("records an attributed note, preserves supplied timing independently and replays once without changing other stay facts", () => {
  const source = stay(),
    before = structuredClone(source),
    count = source.careNotes?.length ?? 0;
  const note = repo.record(source.publicId, input, count, nurse, "same-save");
  expect(note).toMatchObject({ ...input, recordedBy: "nurse" });
  expect(note.recordedAt).not.toBe(input.sourceTimingText);
  const after = structuredClone(hospitalStore.read());
  expect(
    repo.record(source.publicId, input, count, nurse, "same-save"),
  ).toEqual(note);
  expect(hospitalStore.read()).toEqual(after);
  expect(() =>
    repo.record(
      source.publicId,
      { ...input, bodyText: "Changed" },
      count,
      nurse,
      "same-save",
    ),
  ).toThrow(/Different Note/);
  const saved = after.cases.find((row) => row.publicId === source.publicId)!;
  expect(saved.careNotes).toHaveLength(count + 1);
  expect({ ...saved, careNotes: before.careNotes }).toEqual(before);
});
it("appends an attributed correction without rewriting the original and rejects a second correction of the superseded entry", () => {
  const source = stay(),
    count = source.careNotes?.length ?? 0;
  const original = repo.record(
    source.publicId,
    input,
    count,
    nurse,
    "original",
  );
  const corrected = repo.record(
    source.publicId,
    {
      ...input,
      bodyText: "Corrected documentary note; no clinical advice",
      correctionOf: original.id,
      correctionReason: "Transcription corrected from original paperwork",
    },
    count + 1,
    nurse,
    "correction",
  );
  const notes = hospitalStore
    .read()
    .cases.find((row) => row.publicId === source.publicId)!.careNotes!;
  expect(notes.find((row) => row.id === original.id)).toEqual(original);
  expect(corrected.correctionOf).toBe(original.id);
  const updated = hospitalStore
    .read()
    .cases.find((row) => row.publicId === source.publicId)!;
  expect(stayHistory(updated, hospitalStore.read().beds)).toContainEqual(
    expect.objectContaining({
      label: "Care Note Correction Recorded",
      careNoteId: corrected.id,
      at: corrected.recordedAt,
      actorId: "nurse",
      context: corrected.sourceAuthor + " · " + corrected.sourceTimingText,
    }),
  );
  expect(() =>
    repo.record(
      source.publicId,
      {
        ...input,
        correctionOf: original.id,
        correctionReason: "Another correction",
      },
      count + 2,
      nurse,
      "branch",
    ),
  ).toThrow(/Correction Already Exists/);
});
it("rejects missing fields, stale history, wrong role/site, other actor correction and another stay note without mutation", () => {
  const source = stay(),
    count = source.careNotes?.length ?? 0;
  const original = repo.record(
    source.publicId,
    input,
    count,
    nurse,
    "original",
  );
  const before = structuredClone(hospitalStore.read());
  for (const run of [
    () =>
      repo.record(
        source.publicId,
        { ...input, bodyText: "" },
        count + 1,
        nurse,
        "missing",
      ),
    () => repo.record(source.publicId, input, count, nurse, "stale"),
    () =>
      repo.record(
        source.publicId,
        input,
        count + 1,
        { ...nurse, actorId: "administrator" },
        "wrong-role",
      ),
    () =>
      repo.record(
        source.publicId,
        input,
        count + 1,
        { ...nurse, facilityId: "north" },
        "wrong-site",
      ),
    () =>
      repo.record(
        source.publicId,
        {
          ...input,
          correctionOf: original.id,
          correctionReason: "Cannot alter another recorder",
        },
        count + 1,
        doctor,
        "other-actor",
      ),
    () =>
      repo.record(
        source.publicId,
        {
          ...input,
          correctionOf: "another-stay-note",
          correctionReason: "Wrong source",
        },
        count + 1,
        nurse,
        "other-stay",
      ),
    () =>
      repo.record(
        source.publicId,
        { ...input, correctionOf: original.id },
        count + 1,
        nurse,
        "missing-reason",
      ),
    () => repo.record(source.publicId, input, Number.NaN, nurse, "bad-count"),
  ]) {
    expect(run).toThrow();
    expect(hospitalStore.read()).toEqual(before);
  }
});
it("does not manufacture admission and allows an explicitly later recorded source note without rewriting signed summaries or departure", () => {
  const awaiting = hospitalStore.read().cases.find((row) => !row.admission)!;
  expect(() =>
    repo.record(
      awaiting.publicId,
      input,
      awaiting.careNotes?.length ?? 0,
      nurse,
      "not-admitted",
    ),
  ).toThrow(/Admission Has Not/);
  const departed = hospitalStore
    .read()
    .cases.find((row) => row.departure && row.summaries.length)!;
  const before = structuredClone(departed);
  repo.record(
    departed.publicId,
    {
      ...input,
      sourceContext:
        "Later recorded source account; actual supplied timing remains separate",
    },
    departed.careNotes?.length ?? 0,
    doctor,
    "late-account",
  );
  const saved = hospitalStore
    .read()
    .cases.find((row) => row.publicId === departed.publicId)!;
  expect(saved.summaries).toEqual(before.summaries);
  expect(saved.departure).toEqual(before.departure);
  expect(saved.movements).toEqual(before.movements);
});

it("keeps public note anchors readable and stable across appended corrections without exposing internal UUIDs", () => {
  const source = stay(),
    count = source.careNotes?.length ?? 0;
  const first = repo.record(
    source.publicId,
    input,
    count,
    nurse,
    "first-anchor",
  );
  const after = () =>
    hospitalStore.read().cases.find((row) => row.publicId === source.publicId)!;
  const anchor = stayCareNoteAnchor(after(), first.id);
  repo.record(
    source.publicId,
    {
      ...input,
      correctionOf: first.id,
      correctionReason: "Documentary correction",
    },
    count + 1,
    nurse,
    "later-anchor",
  );
  expect(stayCareNoteAnchor(after(), first.id)).toBe(anchor);
  expect(anchor).toMatch(/^stay-care-note-\d+$/);
  expect(anchor).not.toContain(first.id);
  expect(stayCareNoteAnchor(after(), "missing")).toBeUndefined();
});
