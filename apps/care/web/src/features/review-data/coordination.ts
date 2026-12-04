import { referralInputSchema } from "@rikuj/care-contracts/referral-view";
import { transportSchema } from "@rikuj/care-contracts/transport-view";
import { homeRequestSchema } from "@rikuj/care-contracts/home-request-view";
import { homeArrangementSchema } from "@rikuj/care-contracts/home-arrangement-view";
import { homeServiceSchema } from "@rikuj/care-contracts/home-service-view";
import { homeHandoverSchema } from "@rikuj/care-contracts/home-handover-view";
import { homeEquipmentSchema } from "@rikuj/care-contracts/home-equipment-view";
import { correctionInputSchema } from "@rikuj/care-contracts/correction-view";
import { disclosureSchema } from "@rikuj/care-contracts/disclosure-view";
import type { ReviewStates, ReviewPerson } from "./model";
import {
  sourceEvidence,
  sourceRecord,
  scopeOf,
  reviewId,
  reviewAt,
  reviewLater,
  reviewDate,
  versionMeta,
} from "./model";

export function addCoordination(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter((p) => p.index % 4 === 0)) {
    const n = person.index,
      scope = scopeOf(person),
      id = (kind: string) => reviewId(kind, n, person.organizationId),
      patientId = person.publicId;
    const base = { ...scope, ...sourceRecord },
      row = { ...base, events: [] };
    states.conversationStore.conversations.push({
      ...scope,
      publicId: id("CNV"),
      patientId,
      subject: [
        "Previous Report Needed",
        "Funding Details Requested",
        "Follow-Up Appointment",
        "Referral Letter Clarification",
      ][(n / 2) % 4]!,
      ownerId: "administrator",
      createdBy: "administrator",
      contextKind: "patient",
      revision: n % 6 === 0 ? 2 : 1,
      state: n % 6 === 0 ? "closed" : "open",
      messages: [
        {
          publicId: id("MSG"),
          body: "Please review the supporting records and confirm the next administrative action.",
          documentIds: [],
          actorId: "administrator",
          at: reviewAt,
          kind: "request",
        },
        ...(n % 6 === 0
          ? [
              {
                publicId: id("MSR"),
                body: "Required clarification recorded. This request is closed.",
                documentIds: [],
                actorId: "administrator",
                at: reviewLater,
                kind: "closed" as const,
              },
            ]
          : []),
      ],
    });
    states.appointmentRequestStore.rows.push({
      ...base,
      publicId: id("APR"),
      patientId,
      requestedService: "Follow-Up Consultation",
      timingPreference: "Next Available Afternoon",
      bookerContext: person.recordedName,
      contactPurpose: "Appointment confirmation through reception",
      sourceContext: "Reception Telephone Request",
      revision: 1,
      events: [],
    });
    states.referenceStore.references.push({
      ...base,
      publicId: id("PIR"),
      patientId,
      issuerName: "Previous Care Centre",
      referenceValue: `MRN-${4000 + n}`,
      referenceSystem: "Local Registration Number",
      sourceContext: "Patient-supplied previous record",
      reviewFlags: [],
    });
    states.referralStore.rows.push({
      ...row,
      publicId: id("RFL"),
      documents: [],
      ...referralInputSchema.parse({
        ...sourceEvidence,
        patientId,
        kind: "referral",
        senderContext: "Consultation Desk",
        destinationContext: "Lakeside Specialist Centre",
        requestedService: "Specialist Record Review",
        reason: "Supporting specialist opinion requested",
        decisionContext:
          "Referral request only; acceptance and actual care remain separate",
        coordinationContext: "Confirm recipient and appointment availability",
        documentIds: [],
      }),
    });
    if (n % 6 !== 0) continue;
    states.transportStore.rows.push({
      ...row,
      publicId: id("TRP"),
      patientName: person.recordedName,
      ...transportSchema.parse({
        ...sourceEvidence,
        patientId,
        title: "Patient Transport Enquiry",
        recipientContext: person.recordedName,
        originContext: "Clinic Reception",
        destinationContext: "Lakeside Specialist Centre",
        journeyContext: "Journey timing to be confirmed",
        assistanceContext:
          "Transport assistance requirements under clarification",
        requestedOperator: "Patient Transport Desk",
        referralId: id("RFL"),
      }),
    });
    const requestId = id("HCR"),
      arrangementId = id("HSA"),
      serviceId = id("HSV");
    states.homeRequestStore.rows.push({
      ...row,
      publicId: requestId,
      patientName: person.recordedName,
      ...homeRequestSchema.parse({
        ...sourceEvidence,
        patientId,
        title: "Home Assessment Request",
        patientContext: person.recordedName,
        requesterContext: "Patient request recorded by reception",
        requestedService: "Home Care Assessment",
        locationContext:
          "Patient address on registration record; confirm access before visit",
        timingContext: "Afternoon appointment requested",
        instructionContext:
          "Clinical instruction and service scope require team confirmation",
        receivingTeam: "Home Services Team",
        payerContext: "Self-Pay Enquiry",
      }),
    });
    const arrangement = {
      ...versionMeta,
      ...homeArrangementSchema.parse({
        ...sourceEvidence,
        requestId,
        requestEventCount: 0,
        title: "Home Assessment Arrangement",
        accountKind: "proposed",
        partiesContext: `${person.recordedName} And Home Services Team`,
        serviceScope: "Assessment visit only",
        careResponsibility: "Receiving clinician to confirm accepted scope",
        locationContext: "Patient residence",
        timingContext: "02 Dec 2026 Afternoon",
        instructionContext: "Confirm the instruction packet before attendance",
        staffingContext: "Named assessor with cover to be confirmed",
        payerContext: "Patient",
        commercialContext: "Fee confirmation remains open",
        equipmentContext: "No equipment delivery included",
        documentIds: [],
      }),
      requestTitle: "Home Assessment Request",
      patientId,
      patientName: person.recordedName,
    };
    states.homeArrangementStore.rows.push({
      ...scope,
      publicId: arrangementId,
      requestId,
      versions: [arrangement],
    });
    const service = {
      ...versionMeta,
      ...homeServiceSchema.parse({
        ...sourceEvidence,
        arrangementId,
        arrangementVersion: 1,
        title: "Home Assessment Allocation",
        assignedActorId: "administrator",
        scopeText: "Coordinate the proposed assessment",
        locationContext: "Patient residence",
        timingContext: "Afternoon allocation awaiting acceptance",
        plannedFromDate: reviewDate,
        plannedFromTime: "15:00",
        instructionContext: "Confirm receiving clinician and instructions",
        assignmentContext:
          "Coordination assignment only; not clinical performance",
      }),
      timeZone: "Asia/Kolkata",
      patientId,
      patientName: person.recordedName,
      arrangementTitle: arrangement.title,
      assignedName: "Anjali Sharma",
    };
    states.homeServiceStore.rows.push({
      ...scope,
      publicId: serviceId,
      arrangementId,
      versions: [service],
      events: [],
    });
    states.homeHandoverStore.rows.push({
      ...base,
      publicId: id("HHV"),
      senderName: "Anjali Sharma",
      receiverName:
        person.facilityId === "riverbend" ? "Anjali Sharma" : "Dr Nandini Rao",
      serviceTitle: service.title,
      patientName: person.recordedName,
      serviceScopeSnapshot: service.scopeText,
      instructionSnapshot: service.instructionContext,
      ...homeHandoverSchema.parse({
        ...sourceEvidence,
        serviceId,
        serviceVersion: 1,
        serviceEventCount: 0,
        receiverActorId:
          person.facilityId === "riverbend" ? "administrator" : "doctor",
        title: "Assessment Packet Follow-Up",
        scopeText: "Confirm instructions and accepting team",
        remainingContext: "Receiving confirmation remains open",
      }),
      events: [],
    });
    states.homeEquipmentStore.rows.push({
      ...row,
      publicId: id("HES"),
      serviceTitle: service.title,
      patientName: person.recordedName,
      ...homeEquipmentSchema.parse({
        ...sourceEvidence,
        title: "Mobility Chair Enquiry",
        recipientContext: person.recordedName,
        equipmentContext:
          "Mobility chair request; actual physical unit not selected",
        locationContext: "Patient residence",
        scopeText: "Confirm supply availability and instruction responsibility",
        commercialContext: "Hire terms awaiting confirmation",
        serviceId,
        serviceVersion: 1,
        serviceEventCount: 0,
      }),
    });
    const source = { kind: "patient" as const, id: patientId, version: 1 },
      stamp = "1";
    states.correctionStore.rows.push({
      ...row,
      publicId: id("RCR"),
      ownerName: "Anjali Sharma",
      ...correctionInputSchema.parse({
        ...sourceEvidence,
        source,
        sourceStamp: stamp,
        ownerId: "administrator",
        title: "Address Clarification",
        requesterContext: person.recordedName,
        requestedChange: "Confirm the current correspondence address",
        reasonText: "Patient reported an address change",
      }),
      snapshot: {
        source,
        patientId,
        patientName: person.recordedName,
        label: "Patient Registration",
        stamp,
      },
    });
    states.disclosureStore.rows.push({
      ...row,
      publicId: id("DSR"),
      patientName: person.recordedName,
      reviewerName: "Anjali Sharma",
      packets: [],
      ...disclosureSchema.parse({
        ...sourceEvidence,
        patientId,
        reviewerId: "administrator",
        title: "Care Summary Request",
        requesterContext: "Patient request recorded at reception",
        purposeText: "Continuity Of Care",
        recipientContext: "Named receiving clinician; verification pending",
        recordsContext:
          "Current consultation and supplied investigation records",
      }),
    });
  }
}
