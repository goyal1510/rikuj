import {
  labRequestInputSchema,
  specimenInputSchema,
  labWorkInputSchema,
  labReportInputSchema,
} from "@rikuj/care-contracts/laboratory-view";
import {
  imagingRequestSchema,
  imagingStudySchema,
  imagingReportSchema,
} from "@rikuj/care-contracts/imaging-view";
import { labReferralSchema } from "@rikuj/care-contracts/lab-referral-view";
import type { ReviewStates, ReviewPerson } from "./model";
import {
  reviewAt,
  reviewDate,
  reviewId,
  reviewLater,
  scopeOf,
  sourceRecord,
  sourceEvidence,
  versionMeta,
} from "./model";

export function addDiagnostics(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter((p) => p.index % 5 === 0)) {
    const n = person.index,
      scope = scopeOf(person),
      id = (kind: string) => reviewId(kind, n, person.organizationId);
    const base = {
        ...scope,
        recordedAt: reviewAt,
        recordedBy: "administrator",
      },
      requestId = id("LAB"),
      itemId = id("LBI"),
      specimenId = id("SPC"),
      workId = id("LBW");
    states.laboratoryStore.requests.push({
      ...base,
      publicId: requestId,
      ...labRequestInputSchema.parse({
        subject: { basis: "local_patient", patientId: person.publicId },
        sourceDescription: "Consultation Investigation Request",
        requestingDoctorText: "Consulting Doctor",
        sourceRequestedOn: reviewDate,
        sourceTimingText: "Morning Consultation",
        items: [
          {
            name: "Complete Blood Count",
            specimenDescription: "Blood Sample",
            testingPartyText: "Savera Laboratory",
            reportingPartyText: "Savera Laboratory",
          },
        ],
      }),
      items: [
        {
          publicId: itemId,
          name: "Complete Blood Count",
          specimenDescription: "Blood Sample",
          testingPartyText: "Savera Laboratory",
          reportingPartyText: "Savera Laboratory",
          decision:
            n % 4
              ? {
                  disposition: "accepted",
                  reason: "Request accepted for the stated test",
                  sourceDecisionBy: "Laboratory Reception",
                  recordedAt: reviewAt,
                  recordedBy: "administrator",
                }
              : undefined,
        },
      ],
    });
    states.laboratoryStore.specimens.push({
      ...base,
      publicId: specimenId,
      ...specimenInputSchema.parse({
        requestId,
        itemIds: [itemId],
        labelText: `SAMPLE-${2000 + n}`,
        materialText: "Blood Sample",
        collectorLabel: "Sample Collection Team",
        collectedOn: reviewDate,
        sourceContext: "Collection register entry",
      }),
      events: [
        {
          kind: n % 9 === 0 ? "rejected" : "received",
          sourceParty: "Laboratory Reception",
          sourceTimingText: "02 Dec 2026 Morning",
          reason:
            n % 9 === 0 ? "Sample label requires clarification" : undefined,
          recordedAt: reviewAt,
          recordedBy: "administrator",
        },
      ],
    });
    if (n % 9 !== 0) {
      states.laboratoryStore.work.push({
        ...base,
        publicId: workId,
        ...labWorkInputSchema.parse({
          requestId,
          itemId,
          specimenIds: [specimenId],
          sourcePerformer: "Laboratory Team",
          sourceTimingText: "02 Dec 2026 Morning",
          suitabilityBasis: "Sample accepted under the recorded source check",
          completion: "completed",
          resultText:
            "Supporting result record available; interpretation belongs to the reviewing clinician.",
          methodText: "Method as stated on the source report",
        }),
      });
      states.labReportStore.reports.push({
        ...scope,
        publicId: id("LBR"),
        requestId,
        versions: [
          {
            ...versionMeta,
            ...labReportInputSchema.parse({
              requestId,
              workIds: [workId],
              title: "Blood Count Report",
              sourceReportReference: `LAB-REPORT-${2000 + n}`,
              content:
                "Laboratory result account retained with the source work. No clinical interpretation is generated.",
              sourceAuthor: "Reporting Laboratory",
              sourceContext: "Current laboratory source report",
            }),
            verification: { ...sourceRecord, recordedAt: reviewLater },
            issue:
              n % 2 ? { ...sourceRecord, recordedAt: reviewLater } : undefined,
          },
        ],
      });
    }
    if (n % 6 === 0 && n % 4 !== 0 && n % 9 !== 0)
      states.labReferralStore.rows.push({
        ...base,
        publicId: id("LRF"),
        subjectLabel: person.recordedName,
        itemName: "Complete Blood Count",
        requestSource: "Consultation Investigation Request",
        specimenSnapshots: [
          {
            publicId: specimenId,
            labelText: `SAMPLE-${2000 + n}`,
            materialText: "Blood Sample",
            eventCount: 1,
          },
        ],
        ...labReferralSchema.parse({
          ...sourceEvidence,
          requestId,
          itemId,
          specimenIds: [specimenId],
          expectedSourceStamp: JSON.stringify({
            request: states.laboratoryStore.requests.at(-1),
            item: states.laboratoryStore.requests.at(-1)!.items[0],
            specimens: [states.laboratoryStore.specimens.at(-1)],
          }),
          title: "Outside Laboratory Review",
          destination: "Lakeside Reference Laboratory",
          scopeText: "Confirm availability of the requested outside analysis",
          materialContext: "No material dispatch or testing inferred",
        }),
        events: [],
      });
    const imageRequestId = id("IMQ"),
      studyId = id("IMS");
    states.imagingStore.requests.push({
      ...base,
      publicId: imageRequestId,
      ...imagingRequestSchema.parse({
        subject: { basis: "local_patient", patientId: person.publicId },
        examination: "Previous Imaging Review",
        requestedAnatomy: "As Described In Referral",
        requestingDoctor: "Consulting Doctor",
        sourceTimingText: "02 Dec 2026",
        sourceContext: "Received imaging referral",
      }),
      events: [
        {
          kind: "accepted",
          sourceParty: "Imaging Reception",
          sourceTimingText: "02 Dec 2026 Morning",
          note: "Referral accepted for scheduling review",
          recordedAt: reviewAt,
          recordedBy: "administrator",
        },
      ],
    });
    if (n % 2 === 0) {
      states.imagingStore.studies.push({
        ...base,
        publicId: studyId,
        ...imagingStudySchema.parse({
          requestId: imageRequestId,
          examination: "Source Imaging Study",
          sourcePerformer: "Imaging Department",
          sourceTimingText: "02 Dec 2026 Morning",
          completion: "completed",
          sourceOutcome: "Study completion reported in the supplied record",
          sourceContext: "Imaging study register",
        }),
      });
      states.imagingStore.reports.push({
        ...base,
        publicId: id("IMR"),
        ...imagingReportSchema.parse({
          studyId,
          title: "Imaging Report",
          sourceIssuer: "Imaging Department",
          sourceVersionText: "Original Report",
          sourceIssueContext:
            "Supplied report record; receipt is not clinical review",
          content:
            "Source imaging report account retained. Clinical interpretation is not generated by the application.",
        }),
      });
    }
  }
}
