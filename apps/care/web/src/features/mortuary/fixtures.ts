import type { MortuaryView } from "@rikuj/care-contracts/mortuary-view";
/** Fictional UI examples; no real clinical, custody or civil action. */
export const initialRecords: { rows: MortuaryView[]; next: number } = {
  rows: [
    {
      sourceName: "Jaipur Hospital Coordination Desk",
      sourceTimingText: "3 December 2026, 10:00 IST",
      evidence:
        "Supplied coordination record; linked evidence retains its own scope",
      recordedAt: "2026-12-03T04:35:00Z",
      recordedBy: "administrator",
      publicId: "SVR-MOR-00000001",
      organizationId: "savera",
      facilityId: "hospital",
      patientId: "SVR-PAT-00000035",
      patientName: "Zoya Mir",
      title: "Preservation Request Follow-Up",
      declarationContext:
        "Supplied clinical declaration and summary references; this record does not declare a death",
      caseContext:
        "Hospital case record and issuer retained; civil registration remains separate",
      requestContext:
        "Relative requests short preservation while transport is arranged; relationship is a claim, not release authority",
      remainingWork:
        "Obtain a separate recorded response to the preservation request",
      events: [
        {
          sourceName: "Jaipur Hospital Coordination Desk",
          sourceTimingText: "3 December 2026, 10:00 IST",
          evidence:
            "Supplied coordination record; linked evidence retains its own scope",
          recordedAt: "2026-12-03T04:35:00Z",
          recordedBy: "administrator",
          publicId: "SVR-MOR-00000001-A1",
          kind: "preservation_request",
          scopeText:
            "Request for preservation pending a separately evidenced response",
          responsibleContext: "Named source team in the supplied account",
          remainingWork: "Review the next separately recorded step",
          documentIds: [],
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
      publicId: "SVR-MOR-00000002",
      organizationId: "savera",
      facilityId: "north",
      patientId: "SVR-PAT-00000001",
      patientName: "Asha Sharma",
      title: "External Documentation Follow-Up",
      declarationContext:
        "Supplied clinical declaration and summary references; this record does not declare a death",
      caseContext:
        "Hospital case record and issuer retained; civil registration remains separate",
      requestContext:
        "Relative requests short preservation while transport is arranged; relationship is a claim, not release authority",
      remainingWork:
        "Clarify external source references; no local physical receipt recorded",
      events: [],
    },
  ],
  next: 3,
};
