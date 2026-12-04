"use client";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientStore } from "./local-repository";
import { referenceStore } from "./reference-repository";
export type RegistrationReviewItem = {
  id: string;
  patientId: string;
  patientName: string;
  source: string;
  reason: string;
  basis: string;
};
type ReviewNote = {
  itemId: string;
  patientId: string;
  organizationId: string;
  facilityId: string;
  basis: string;
  note: string;
  at: string;
  actorId: string;
};
const initial: { version: 1; notes: ReviewNote[] } = { version: 1, notes: [] };
export const registrationReviewStore = createBrowserStore(
  "rikuj.local.registration-review.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.notes) ? state : initial;
  },
);
export function registrationReviewItems(
  context: LocalActionContext,
): RegistrationReviewItem[] {
  const patients = patientStore
    .read()
    .patients.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    );
  return [
    ...patients
      .filter(
        (row) =>
          row.registrationStatus === "needs_review" ||
          row.registrationStatus === "provisional",
      )
      .map((row) => ({
        id: `registration/${row.publicId}`,
        patientId: row.publicId,
        patientName: patientDisplayName(row),
        source: "Registration",
        reason:
          row.registrationStatus === "provisional"
            ? "Provisional Particulars"
            : "Registration Marked For Review",
        basis: JSON.stringify({
          revision: row.revision,
          status: row.registrationStatus,
        }),
      })),
    ...referenceStore
      .read()
      .references.filter(
        (row) => inLocalScope(row, context) && row.reviewFlags.length > 0,
      )
      .flatMap((row) => {
        const patient = patients.find(
          (patient) => patient.publicId === row.patientId,
        );
        return patient
          ? [
              {
                id: `reference/${row.publicId}`,
                patientId: row.patientId,
                patientName: patientDisplayName(patient),
                source: `${row.issuerName} · ${row.referenceValue}`,
                reason: row.reviewFlags.at(-1)!.reason,
                basis: JSON.stringify({
                  reference: row.publicId,
                  reviewFlags: row.reviewFlags,
                  patientRevision: patient.revision,
                }),
              },
            ]
          : [];
      }),
  ];
}
export function recordRegistrationReview(
  itemId: string,
  expectedBasis: string,
  note: string,
  context: LocalActionContext,
) {
  assertLocalDuty(context, "registration");
  const item = registrationReviewItems(context).find(
    (row) => row.id === itemId,
  );
  if (!item) throw new Error("Review Item Not Available In This Workspace");
  if (item.basis !== expectedBasis)
    throw new Error("Source Details Changed. Reopen The Review Before Saving");
  if (!note.trim()) throw new Error("Enter The Review Note");
  if (note.trim().length > 5000)
    throw new Error("Keep The Review Note Within 5000 Characters");
  const state = registrationReviewStore.read();
  const last = state.notes
    .filter((row) => row.itemId === itemId && inLocalScope(row, context))
    .at(-1);
  if (
    last?.basis === item.basis &&
    last.note === note.trim() &&
    last.actorId === context.actorId
  )
    return;
  registrationReviewStore.write({
    ...state,
    notes: [
      ...state.notes,
      {
        itemId,
        patientId: item.patientId,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        basis: item.basis,
        note: note.trim(),
        at: new Date().toISOString(),
        actorId: context.actorId,
      },
    ],
  });
}
