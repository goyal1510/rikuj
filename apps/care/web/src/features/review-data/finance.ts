import type { ReviewStates, ReviewPerson } from "./model";
import {
  reviewDate,
  reviewId,
  reviewLater,
  scopeOf,
  sourceRecord,
  versionMeta,
} from "./model";

export function addFinance(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter(
    (p) => p.index % 2 === 1 && p.index % 5 !== 0,
  )) {
    const n = person.index,
      scope = scopeOf(person),
      org = person.organizationId;
    const patientId = person.publicId,
      workId = reviewId("WRK", n, org),
      chargeId = reviewId("CHG", n, org),
      collectionId = reviewId("COL", n, org);
    const amount = String(500 + (n % 8) * 250),
      consultationId = states.clinicalStore.consultations.find(
        (row) => row.patientId === patientId,
      )?.publicId;
    states.performedWorkStore.records.push({
      ...scope,
      publicId: workId,
      patientId,
      authorId: "administrator",
      versions: [
        {
          ...versionMeta,
          data: {
            patientId,
            consultationId,
            name: "General Consultation",
            completion: "complete",
            performerBasis: "source_label",
            performerLabel: "Consulting Doctor",
            actualScopeText:
              "Consultation completed as recorded in the service register.",
            occurredFrom: reviewDate,
            quantity: "1",
            quantityUnit: "Consultation",
            sourceContext: "Consultation Service Register",
            documentIds: [],
            planLinks: [],
          },
        },
      ],
    });
    const charge = {
      patientId,
      workId,
      workVersion: 1,
      description: "General Consultation",
      currency: "INR",
      quantity: "1",
      quantityUnit: "Consultation",
      unitPrice: amount,
      priceBasis: "Per Consultation",
      lineAmount: amount,
      amountBasis: "Recorded charge for this consultation",
      workAssociationBasis: "Same patient and service-register entry",
      pricingContext: "Consultation fee recorded for this service",
    };
    states.chargeStore.charges.push({
      ...scope,
      publicId: chargeId,
      patientId,
      versions: [{ ...versionMeta, data: charge }],
    });
    states.billDraftStore.bills.push({
      ...scope,
      publicId: reviewId("BLD", n, org),
      patientId,
      versions: [
        {
          ...versionMeta,
          data: {
            patientId,
            title: "Consultation Bill",
            currency: "INR",
            scopeContext: "Consultation charge only",
            chargeLinks: [{ chargeId, chargeVersion: 1 }],
          },
          lines: [
            {
              chargeId,
              chargeVersion: 1,
              description: "General Consultation",
              lineAmount: amount,
              currency: "INR",
              workId,
              workVersion: 1,
              amountBasis: charge.amountBasis,
              workAssociationBasis: charge.workAssociationBasis,
            },
          ],
          frozen:
            n % 3 === 0
              ? { recordedAt: reviewLater, recordedBy: "administrator" }
              : undefined,
        },
      ],
    });
    states.estimateStore.estimates.push({
      ...scope,
      publicId: reviewId("EST", n, org),
      patientId,
      versions: [
        {
          ...versionMeta,
          data: {
            patientId,
            title: "Follow-Up Care Estimate",
            currency: "INR",
            pricingContext:
              "Proposed follow-up care; separate from completed service charges",
            statedTotal: "1500",
            totalBasis: "Three proposed consultations at INR 500 each",
            items: [
              {
                lineId: reviewId("ELN", n, org),
                description: "Follow-Up Consultations",
                quantity: "3",
                quantityUnit: "Consultation",
                unitPrice: "500",
                priceBasis: "Per Consultation",
                lineAmount: "1500",
                amountBasis:
                  "Proposed quantity multiplied by recorded unit price",
                planLinks: [],
              },
            ],
          },
        },
      ],
    });
    states.collectionStore.collections.push({
      ...scope,
      ...sourceRecord,
      publicId: collectionId,
      patientId,
      patientAssociationContext: "Payment record names this patient",
      payerContext: person.recordedName,
      recipientContext:
        person.facilityId === "hospital"
          ? "Hospital Collection Counter"
          : "Clinic Collection Counter",
      reportedAmount: amount,
      currency: "INR",
      purposeText: "Consultation Fee",
      modeText: ["UPI", "Cash", "Card"][n % 3]!,
      receiptReference: `RCPT-DEC-${1000 + n}`,
      receiptIssuer:
        person.organizationId === "savera"
          ? "Savera Health Collection Counter"
          : "Riverbend Health Collection Counter",
      events:
        n % 4 === 1
          ? []
          : [
              {
                ...sourceRecord,
                publicId: reviewId("CEV", n, org),
                recordedAt: reviewLater,
                outcome: "received",
                amount: n % 7 === 0 ? String(Number(amount) - 100) : amount,
                currency: "INR",
                recipientContext: "Operating Collection Account",
                reconciliationContext:
                  n % 7 === 0
                    ? "Source receipt is INR 100 below the reported amount; review remains open."
                    : "Receipt evidence confirms the reported collection amount; bill allocation is separate.",
              },
            ],
    });
    const arrangementId = reviewId("FND", n, org),
      fundingId = reviewId("FNC", n, org);
    states.fundingIntakeStore.arrangements.push({
      ...scope,
      publicId: arrangementId,
      patientId,
      versions: [
        {
          ...versionMeta,
          data: {
            name: [
              "Employer Medical Benefits",
              "Family Health Policy",
              "Self-Pay Arrangement",
            ][n % 3]!,
            arrangementTypeText: [
              "Employer Credit",
              "Private Health Insurance",
              "Self-Pay",
            ][n % 3]!,
            policyReference: `POL-${8000 + n}`,
            holderName: person.recordedName,
            sourceFrom: "2026-01-01",
            sourceThrough: "2026-12-31",
            sourceContext:
              "Patient-supplied funding details; eligibility and entitlement require separate verification.",
          },
        },
      ],
    });
    states.fundingCaseStore.rows.push({
      ...scope,
      ...sourceRecord,
      publicId: fundingId,
      patientId,
      purpose: [
        "Cashless Approval Follow-Up",
        "Employer Credit Confirmation",
        "Reimbursement Document Review",
      ][n % 3]!,
      routeText: ["Private Cashless", "Employer Credit", "Reimbursement"][
        n % 3
      ]!,
      serviceScope: "Recorded consultation and proposed follow-up care",
      coordinatingParty: "Health Benefits Desk",
      arrangementId,
      arrangementVersion: 1,
      periodContext: "December 2026 care request",
      coordinationContext: "Funding desk to review supporting documents",
      documentIds: [],
      documents: [],
      events: [],
    });
    const observation = {
      ...sourceRecord,
      scopeText: "Supplied claim packet awaiting payer assessment",
      periodContext: "December 2026",
      amount,
      currency: "INR",
      amountContext: "Claimed amount; not confirmed payment",
      documentIds: [],
    };
    states.claimSourceStore.rows.push({
      ...scope,
      ...observation,
      publicId: reviewId("CLM", n, org),
      patientId,
      sourceReference: `CLAIM-DEC-${3000 + n}`,
      referenceIssuer: "Health Benefits Desk",
      claimRouteText: Math.floor(n / 2) % 2 ? "Reimbursement" : "Cashless",
      payerContext: "Family Health Administration",
      claimantContext:
        Math.floor(n / 2) % 2
          ? person.recordedName
          : org === "savera"
            ? "Savera Health"
            : "Riverbend Health",
      recipientContext:
        Math.floor(n / 2) % 2
          ? person.recordedName
          : "Hospital Collection Account",
      fundingCaseId: fundingId,
      fundingSnapshot: {
        publicId: fundingId,
        purpose: states.fundingCaseStore.rows.at(-1)!.purpose,
        serviceScope: states.fundingCaseStore.rows.at(-1)!.serviceScope,
        eventIds: [],
      },
      documents: [],
      events:
        n % 3 === 0
          ? [
              {
                ...observation,
                publicId: reviewId("CSE", n, org),
                kind: "query",
                scopeText: "Itemised bill and consultation record requested",
                documents: [],
              },
            ]
          : [],
    });
    addFinancialReturns(states, person);
  }
}

function addFinancialReturns(states: ReviewStates, person: ReviewPerson) {
  const n = person.index,
    scope = scopeOf(person),
    org = person.organizationId;
  const patientId = person.publicId,
    collectionId = reviewId("COL", n, org),
    amount = String(500 + (n % 8) * 250);
  if (n % 3 === 0)
    states.refundSourceStore.rows.push({
      ...scope,
      ...sourceRecord,
      publicId: reviewId("RFD", n, org),
      patientId,
      collectionId,
      collectionSnapshot: {
        publicId: collectionId,
        reportedAmount: amount,
        currency: "INR",
        payerContext: person.recordedName,
        recipientContext:
          person.facilityId === "hospital"
            ? "Hospital Collection Counter"
            : "Clinic Collection Counter",
      },
      associationContext: "Linked to the original consultation collection",
      requestKind: Math.floor(n / 2) % 2 ? "credit" : "refund",
      requestedByContext: person.recordedName,
      recipientContext: "Original Paying Party",
      reason: "Review of additional advance after changed appointment",
      amount: "100",
      currency: "INR",
      amountContext:
        "Requested amount only; approval and payout not established",
      documentIds: [],
      documents: [],
      events: [],
    });
  if (n % 3 === 0)
    states.settlementStore.rows.push({
      ...scope,
      ...sourceRecord,
      publicId: reviewId("SET", n, org),
      sourceBatchReference: `BATCH-DEC-${5000 + n}`,
      referenceIssuer: "Collection Provider",
      providerContext: "Counter Collection Provider",
      accountContext: "Operating Collection Account",
      periodContext: "02 Dec 2026",
      currency: "INR",
      grossAmount: amount,
      feeAmount: "0",
      netAmount: amount,
      amountContext: "Provider batch totals awaiting bank evidence",
      collectionIds: [collectionId],
      collectionSnapshots: [
        {
          publicId: collectionId,
          reportedAmount: amount,
          currency: "INR",
          patientId,
        },
      ],
      associationBasis: "Receipt reference appears on provider batch",
      events: [],
      reviews: [],
    });
}
