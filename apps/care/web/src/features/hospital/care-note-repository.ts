"use client";
import {
  stayCareNoteSchema,
  type StayCareNoteInput,
} from "@rikuj/care-contracts/hospital-view";
import type { LocalActionContext } from "../local/action-context";
import {
  hasLocalHospitalDuty,
  assertLocalHospitalDuty,
} from "./hospital-context";
import { getLocalHospitalCase, hospitalStore } from "./local-repository";

export function canRecordStayCareNote(context: LocalActionContext) {
  return (
    hasLocalHospitalDuty(context, "hospital_nursing") ||
    hasLocalHospitalDuty(context, "hospital_clinical")
  );
}
export const stayCareNoteRepository = {
  record(
    stayId: string,
    input: StayCareNoteInput,
    expectedNotes: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalHospitalDuty(
      context,
      hasLocalHospitalDuty(context, "hospital_nursing")
        ? "hospital_nursing"
        : "hospital_clinical",
    );
    const data = stayCareNoteSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const { state, record } = getLocalHospitalCase(stayId, context);
    if (!record.admission) throw new Error("Admission Has Not Been Recorded");
    const notes = record.careNotes ?? [];
    const signature = JSON.stringify({ stayId, data, context });
    const replay = notes.find((note) => note.receipt?.key === key);
    if (replay) {
      if (replay.receipt?.signature !== signature)
        throw new Error("Save Reference Was Used For Different Note Details");
      return replay;
    }
    if (!Number.isSafeInteger(expectedNotes) || notes.length !== expectedNotes)
      throw new Error("Care Notes Changed; Reopen Before Saving");
    if (data.correctionOf) {
      const original = notes.find((note) => note.id === data.correctionOf);
      if (!original) throw new Error("Original Note Is Not In This Stay");
      if (original.recordedBy !== context.actorId)
        throw new Error("Only Your Own Recorded Note Can Be Corrected Here");
      if (notes.some((note) => note.correctionOf === original.id))
        throw new Error("A Correction Already Exists; Open The Latest Note");
    }
    const note = {
      ...data,
      id: crypto.randomUUID(),
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      receipt: { key, signature },
    };
    hospitalStore.write({
      ...state,
      cases: state.cases.map((row) =>
        row.publicId === record.publicId
          ? { ...row, careNotes: [...notes, note] }
          : row,
      ),
    });
    return note;
  },
};
