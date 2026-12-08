import type { ReviewStates, ReviewPerson } from "./model";
import {
  reviewAt,
  reviewLater,
  reviewId,
  sourceRecord,
  scopeOf,
} from "./model";

export function addHospital(states: ReviewStates, people: ReviewPerson[]) {
  for (let index = 0; index < 32; index++)
    states.hospitalStore.beds.push({
      id: `REVIEW-GW-${index + 1}`,
      facilityId: "hospital",
      ward: index < 16 ? "General Ward" : "Recovery Ward",
      label: `Bed ${index + 3}`,
      readiness: index % 11 === 0 ? "check_needed" : "ready",
      events: [],
    });
  for (const person of people
    .filter((p) => p.facilityId === "hospital")
    .slice(0, 28)) {
    const n = person.index,
      publicId = reviewId("STY", n),
      bedId = `REVIEW-GW-${n - 89}`,
      scope = scopeOf(person),
      discharged = n % 3 === 0;
    states.hospitalStore.cases.push({
      ...scope,
      publicId,
      patientId: person.publicId,
      recommendation: {
        ...sourceRecord,
        source: "Admission recommendation recorded by the admitting team",
      },
      admission: { at: reviewAt, actorId: "doctor" },
      bedAllocations: [{ bedId, at: reviewAt, actorId: "administrator" }],
      movements: [
        {
          bedId,
          fromAt: reviewAt,
          actorId: "administrator",
          toAt: discharged ? reviewLater : undefined,
        },
      ],
      nursingReceipts: [{ bedId, at: reviewAt, actorId: "nurse" }],
      careNotes: [
        {
          id: "care-note-" + n,
          bodyText:
            "Care paperwork checked against the current stay. Outstanding report questions remain with the responsible team; no medicine administration is recorded in this note.",
          sourceAuthor: "Ward Nursing Team",
          sourceTimingText: "02 Dec 2026 morning account",
          sourceContext: "Ward care record",
          recordedAt: reviewAt,
          recordedBy: "nurse",
        },
      ],
      decision: discharged ? { at: reviewLater, actorId: "doctor" } : undefined,
      summaries: discharged
        ? [
            {
              version: 1,
              bodyText:
                "Care summary recorded. Follow-up arrangements and outstanding documents listed separately.",
              at: reviewLater,
              authorId: "doctor",
              signedAt: reviewLater,
            },
          ]
        : [],
      departure: discharged
        ? { at: reviewLater, actorId: "administrator" }
        : undefined,
    });
    states.financeStore.records.push({
      ...scope,
      caseId: publicId,
      billId: reviewId("BIL", n),
      billMinor: 1200000,
      patientMinor: 400000,
      employerMinor: 800000,
      collectionMinor: 500000,
      appliedMinor: 400000,
      refundMinor: 100000,
      recordedBy: "administrator",
    });
    states.pharmacyStore.records.push({
      ...scope,
      caseId: publicId,
      orderText:
        "Medicine reconciliation record awaiting confirmation of current instructions.",
      orderedAt: reviewAt,
      orderedBy: "doctor",
    });
  }
}
