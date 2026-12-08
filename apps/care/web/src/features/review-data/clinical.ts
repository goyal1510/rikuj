import type { ReviewStates, ReviewPerson } from "./model";
import {
  reviewAt,
  reviewDate,
  reviewId,
  reviewLater,
  scopeOf,
  versionMeta,
} from "./model";

export function addClinical(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter((p) => p.facilityId !== "riverbend")) {
    const attendance = states.schedulingStore.attendances.find(
      (row) => row.patientId === person.publicId,
    );
    if (!attendance || person.index % 7 === 0) continue;
    const n = person.index,
      scope = scopeOf(person),
      consultationId = reviewId("CON", n),
      planId = reviewId("PLN", n);
    states.clinicalStore.consultations.push({
      ...scope,
      publicId: consultationId,
      patientId: person.publicId,
      attendanceId: attendance.publicId,
      clinicianId: "doctor",
      startedAt: reviewAt,
      // Representative histories only; preserve the shared local-storage budget.
      historyStatements:
        n % 8 !== 1
          ? []
          : [
              {
                publicId: reviewId("CAS1", n),
                category: "allergy",
                versions: [
                  {
                    version: 1,
                    category: "allergy",
                    knowledgeState: "uncertain",
                    substanceText: "",
                    reactionText: "",
                    statementText:
                      "Allergy history is not established in the supplied paperwork.",
                    sourceName: "Supplied consultation paperwork",
                    sourceTimingText: "Original report time not supplied",
                    evidence:
                      "Uncertainty retained; no negative allergy history inferred.",
                    recordedAt: reviewAt,
                    recordedBy: "doctor",
                  },
                ],
              },
              {
                publicId: reviewId("CMUS", n),
                category: "medicine",
                versions: [
                  {
                    version: 1,
                    category: "medicine",
                    knowledgeState: "uncertain",
                    medicineText: "",
                    useContext: "",
                    statementText:
                      "Current medicines have not been established from the supplied paperwork.",
                    sourceName: "Supplied consultation paperwork",
                    sourceTimingText: "Original report time not supplied",
                    evidence:
                      "No actual use, stoppage, prescription or administration inferred.",
                    recordedAt: reviewAt,
                    recordedBy: "doctor",
                  },
                ],
              },
            ],
      observations:
        n % 4 !== 2
          ? []
          : [
              {
                publicId: reviewId("OBS", n),
                versions: [
                  {
                    version: 1,
                    label: "Prior Observation Context",
                    valueKind: "text",
                    valueText:
                      "Prior measurements are described in the supplied consultation paperwork; numeric values and units are not available in this account.",
                    sourceName: "Supplied consultation paperwork",
                    sourceTimingText: "Original measurement time not supplied",
                    evidence:
                      "Documentary source context only; no measurement performed by this entry.",
                    recordedAt: reviewAt,
                    recordedBy: "doctor",
                  },
                ],
              },
            ],
      notes:
        n % 8 === 0
          ? []
          : [
              {
                publicId: reviewId("NTE", n),
                version: 1,
                kind: "consultation",
                authorId: "doctor",
                authoredAt: reviewAt,
                bodyText: `Consultation record for ${person.recordedName}.\nReason: ${["Routine follow-up", "Review of previous records", "Dental review", "General health consultation"][n % 4]!}.\nHistory and supporting documents recorded. Further work remains in the linked plan.`,
                attestation:
                  n % 3 ? { actorId: "doctor", at: reviewLater } : undefined,
              },
            ],
    });
    states.planStore.plans.push({
      ...scope,
      publicId: planId,
      patientId: person.publicId,
      authorId: "doctor",
      versions: [
        {
          ...versionMeta,
          recordedBy: "doctor",
          consultationId,
          title: [
            "Follow-Up Care",
            "Dental Review",
            "Investigation Review",
            "Ongoing Care Plan",
          ][n % 4]!,
          items: [
            {
              intentId: reviewId("INT", n),
              versionId: reviewId("PIV", n),
              name: "Review Supporting Records",
              instructions:
                "Arrange the next review after the requested records are available.",
            },
          ],
        },
      ],
    });
    states.diagnosticsStore.requests.push({
      ...scope,
      publicId: reviewId("INV", n),
      patientId: person.publicId,
      consultationId,
      sourceKind: "consultation",
      requestedAt: reviewAt,
      requestedBy: "doctor",
      contextText: "Linked consultation investigation request",
      items: [
        {
          id: reviewId("INI", n),
          label: [
            "Complete Blood Count",
            "Routine Urine Examination",
            "Blood Glucose Report",
            "Previous Imaging Report",
          ][n % 4]!,
          reports:
            n % 3 === 0
              ? []
              : [
                  {
                    version: 1,
                    sourceReference: `LAB-DEC-${1000 + n}`,
                    receivedAt: reviewLater,
                    recordedBy: "administrator",
                    review:
                      n % 3 === 1
                        ? {
                            at: reviewLater,
                            actorId: "doctor",
                            note: "Supporting report reviewed and retained with the consultation.",
                          }
                        : undefined,
                  },
                ],
        },
      ],
    });
    states.followUpStore.items.push({
      ...scope,
      publicId: reviewId("FUP", n),
      patientId: person.publicId,
      createdAt: reviewAt,
      createdBy: "doctor",
      revision: 1,
      actionText: [
        "Obtain Previous Report",
        "Arrange Follow-Up",
        "Clarify Referral Details",
      ][n % 3]!,
      reasonText: "Supporting information is needed for the next review.",
      maintainingFunction: "Care Coordination",
      ownerId: n % 2 ? "doctor" : "administrator",
      intendedOn: reviewDate,
      source: { kind: "consultation", id: consultationId },
      sourceLabel: "Consultation",
      state: n % 4 === 0 ? "resolved" : n % 4 === 1 ? "accepted" : "proposed",
      events: [
        {
          kind: "proposed",
          at: reviewAt,
          actorId: "doctor",
          note: "Follow-up recorded.",
        },
        ...(n % 4 === 0
          ? [
              {
                kind: "resolved" as const,
                at: reviewLater,
                actorId: "doctor",
                note: "Requested record received.",
                resolutionEvidence:
                  "Supporting record checked in the consultation.",
              },
            ]
          : n % 4 === 1
            ? [
                {
                  kind: "accepted" as const,
                  at: reviewLater,
                  actorId: "doctor",
                  note: "Next action accepted.",
                },
              ]
            : []),
      ],
    });
    states.prescriptionStore.prescriptions.push({
      ...scope,
      publicId: reviewId("RXP", n),
      patientId: person.publicId,
      authorId: "doctor",
      versions: [
        {
          ...versionMeta,
          recordedBy: "doctor",
          data: {
            consultationId,
            authoredOn: reviewDate,
            items: [
              {
                lineId: reviewId("RXL", n),
                medicationText: "Oral Care Product",
                formText: "Pack",
                quantity: "1",
                quantityUnit: "Pack",
                directionsText:
                  "Product and instructions awaiting clinician confirmation; draft not issued.",
              },
            ],
          },
        },
      ],
    });
  }
}
