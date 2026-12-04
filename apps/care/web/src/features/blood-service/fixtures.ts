import type { BloodRequestView } from "@rikuj/care-contracts/blood-service-view";
/** Fictional UI examples; no real clinical, custody or civil action. */
export const initialRecords: { rows: BloodRequestView[]; next: number } = {
  rows: [
    {
      sourceName: "Jaipur Hospital Coordination Desk",
      sourceTimingText: "3 December 2026, 10:00 IST",
      evidence:
        "Supplied coordination record; linked evidence retains its own scope",
      recordedAt: "2026-12-03T04:35:00Z",
      recordedBy: "administrator",
      publicId: "SVR-BCR-00000001",
      organizationId: "savera",
      facilityId: "hospital",
      patientId: "SVR-PAT-00000027",
      patientName: "Qasim Khan",
      title: "Component Receipt Follow-Up",
      componentContext:
        "One requested component; requested quantity is separate from issue or administration",
      sampleContext:
        "Sample S-19 and requesting record R-19, as supplied by the ward",
      requesterContext: "Dr Nandini Rao; source ward request",
      remainingWork: "Link actual ward receipt to the issued unit",
      events: [
        {
          sourceName: "Jaipur Hospital Coordination Desk",
          sourceTimingText: "3 December 2026, 10:00 IST",
          evidence:
            "Supplied coordination record; linked evidence retains its own scope",
          recordedAt: "2026-12-03T04:35:00Z",
          recordedBy: "administrator",
          publicId: "SVR-BCR-00000001-A1",
          kind: "unit_reference",
          scopeText: "Exact outside component label as supplied",
          responsibleContext: "Named source team in the supplied account",
          remainingWork: "Review the next separately recorded step",
          documentIds: [],
          supplierName: "Lakeside Blood Centre",
          unitReference: "LC-UNIT-19",
          componentLabel: "Packed Red Cells",
          labelContext:
            "Source group and expiry retained on accompanying label; no compatibility interpretation",
        },
        {
          sourceName: "Jaipur Hospital Coordination Desk",
          sourceTimingText: "3 December 2026, 10:00 IST",
          evidence:
            "Supplied coordination record; linked evidence retains its own scope",
          recordedAt: "2026-12-03T04:35:00Z",
          recordedBy: "administrator",
          publicId: "SVR-BCR-00000001-A2",
          kind: "issue",
          scopeText:
            "One component recorded as issued; ward receipt not yet supplied",
          responsibleContext: "Named source team in the supplied account",
          remainingWork: "Review the next separately recorded step",
          documentIds: [],
          relatedActivityId: "SVR-BCR-00000001-A1",
        },
      ],
    },
    {
      sourceName: "Jaipur Hospital Coordination Desk",
      sourceTimingText: "3 December 2026, 10:00 IST",
      evidence:
        "Supplied coordination record; linked evidence retains its own scope",
      recordedAt: "2026-12-03T04:35:00Z",
      recordedBy: "administrator",
      publicId: "SVR-BCR-00000002",
      organizationId: "savera",
      facilityId: "north",
      patientId: "SVR-PAT-00000001",
      patientName: "Asha Sharma",
      title: "External Component Request",
      componentContext:
        "One requested component; requested quantity is separate from issue or administration",
      sampleContext:
        "Sample S-19 and requesting record R-19, as supplied by the ward",
      requesterContext: "Dr Nandini Rao; source ward request",
      remainingWork:
        "Clarify external source references; no local physical receipt recorded",
      events: [],
    },
  ],
  next: 3,
};
