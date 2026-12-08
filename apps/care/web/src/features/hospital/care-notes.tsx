"use client";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { canRecordStayCareNote } from "./care-note-repository";
import { stayCareNoteAnchor } from "./presentation";
import { StayCareNoteEditor } from "./care-note-editor";

export function StayCareNotes({ record }: { record: HospitalCaseView }) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const notes = record.careNotes ?? [],
    writable = canRecordStayCareNote(context);
  return (
    <FormSection id="care-notes" title="Care Notes">
      {writable && (
        <div>
          <StayCareNoteEditor record={record} />
        </div>
      )}
      {!notes.length && <EmptyState title="No Care Notes Recorded" />}
      {notes.map((note) => {
        const original = notes.find((row) => row.id === note.correctionOf);
        const corrected = notes.some((row) => row.correctionOf === note.id);
        return (
          <article
            key={note.id}
            id={stayCareNoteAnchor(record, note.id)}
            className="grid min-w-0 gap-4 rounded-md border p-4"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <p className="font-medium">{note.sourceAuthor}</p>
              {writable &&
                note.recordedBy === context.actorId &&
                !corrected && (
                  <StayCareNoteEditor record={record} original={note} />
                )}
            </div>
            {original && (
              <p className="text-sm">
                Correction To{" "}
                <a
                  className="text-primary hover:underline"
                  href={"#" + stayCareNoteAnchor(record, original.id)}
                >
                  {original.sourceAuthor} · {original.sourceTimingText}
                </a>
              </p>
            )}
            <p className="whitespace-pre-wrap break-words text-sm">
              {note.bodyText}
            </p>
            <RecordFieldList
              fields={[
                {
                  key: "time",
                  label: "Note Timing As Supplied",
                  value: note.sourceTimingText,
                },
                {
                  key: "source",
                  label: "Note Source",
                  value: note.sourceContext,
                },
                ...(note.correctionReason
                  ? [
                      {
                        key: "reason",
                        label: "Correction Reason",
                        value: note.correctionReason,
                      },
                    ]
                  : []),
                {
                  key: "recorded",
                  label: "Recorded",
                  value:
                    formatInstant(note.recordedAt, w.facility.timezone) +
                    " · " +
                    (profiles.find((profile) => profile.id === note.recordedBy)
                      ?.name ?? "Recording Account Unavailable"),
                },
              ]}
            />
          </article>
        );
      })}
    </FormSection>
  );
}
