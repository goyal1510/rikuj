import { equipmentSchema } from "@rikuj/care-contracts/equipment-view";
import { facilityWorkSchema } from "@rikuj/care-contracts/facility-work-view";
import { dietarySchema } from "@rikuj/care-contracts/dietary-view";
import { linenMovementSchema } from "@rikuj/care-contracts/linen-view";
import { wasteHandoverSchema } from "@rikuj/care-contracts/waste-view";
import { supportCaseSchema } from "@rikuj/care-contracts/support-case-view";
import {
  connectionSchema,
  deliveryCaseSchema,
} from "@rikuj/care-contracts/connection-view";
import { stewardshipSchema } from "@rikuj/care-contracts/stewardship-view";
import { presentationConfigSchema } from "@rikuj/care-contracts/presentation-config-view";
import { emergencySchema } from "@rikuj/care-contracts/emergency-view";
import { theatreSchema } from "@rikuj/care-contracts/theatre-view";
import { dialysisSchema } from "@rikuj/care-contracts/dialysis-view";
import { maternitySchema } from "@rikuj/care-contracts/maternity-view";
import type { ReviewStates, ReviewPerson } from "./model";
import {
  sourceEvidence,
  sourceRecord,
  scopeOf,
  reviewId,
  versionMeta,
} from "./model";

export function addSupport(states: ReviewStates, people: ReviewPerson[]) {
  for (const person of people.filter(
    (p) =>
      p.index % 10 === 0 || (p.facilityId === "hospital" && p.index % 12 === 1),
  )) {
    const n = person.index,
      scope = scopeOf(person),
      id = (kind: string) => reviewId(kind, n, person.organizationId);
    const row = { ...scope, ...sourceRecord, events: [] };
    states.equipmentStore.rows.push({
      ...row,
      publicId: id("EQU"),
      ...equipmentSchema.parse({
        ...sourceEvidence,
        name: [
          "Examination Couch",
          "Patient Monitor",
          "Mobility Chair",
          "Suction Unit",
        ][Math.floor(n / 6) % 4]!,
        identityContext: "Individually recorded equipment unit",
        locationContext: n % 12 ? "Consultation Room" : "Main Store",
        custodianContext: "Facilities Team",
        assetReference: `ASSET-${100 + n}`,
        assetIssuer: "Facilities Register",
      }),
    });
    states.facilityWorkStore.rows.push({
      ...row,
      publicId: id("FWK"),
      ...facilityWorkSchema.parse({
        ...sourceEvidence,
        title: [
          "Air Conditioning Service",
          "Examination Room Lighting",
          "Water Supply Check",
        ][Math.floor(n / 6) % 3]!,
        locationContext: "Consultation Wing",
        concern: "Scheduled inspection and maintenance request",
        impactContext: "Alternate room available while inspection is arranged",
        requestedTeam: "Facilities Maintenance",
      }),
    });
    states.linenStore.rows.push({
      ...row,
      publicId: id("LIN"),
      ...linenMovementSchema.parse({
        ...sourceEvidence,
        itemDescription: "Examination Linen",
        fromContext: "Clean Linen Store",
        toContext: "Consultation Rooms",
        conditionContext: "Clean Stock",
        quantity: "20",
        unitText: "Pieces",
        quantityContext: "Count recorded during dispatch",
      }),
    });
    states.wasteStore.rows.push({
      ...row,
      publicId: id("WST"),
      ...wasteHandoverSchema.parse({
        ...sourceEvidence,
        categoryContext: "Segregated Clinical Waste",
        collectionPoint: "Designated Collection Point",
        operatorContext: "Waste Collection Team",
        destinationContext: "Authorised Treatment Operator",
        generatingPeriodContext: "Morning Collection Round",
        measurementContext: "Two sealed containers; weight not established",
      }),
    });
    states.supportCaseStore.rows.push({
      ...row,
      publicId: id("SUP"),
      ownerName: "Anjali Sharma",
      patientName: person.recordedName,
      ...supportCaseSchema.parse({
        ...sourceEvidence,
        kind: n % 12 ? "incident" : "grievance",
        ownerId: "administrator",
        patientId: person.publicId,
        title:
          n % 12 ? "Appointment Communication Review" : "Waiting Time Concern",
        reportedCategory: "Service Experience",
        locationContext: "Reception",
        occurrenceContext: "Morning Clinic Session",
        subjectContext: person.recordedName,
        narrative:
          "Patient requested clarification about the appointment sequence.",
        immediateActions: "Reception acknowledged the concern.",
        responseContext: "Reply through the recorded appointment contact",
        restrictionContext: "Assigned review team only",
      }),
    });
    const connection = {
      ...sourceRecord,
      ...connectionSchema.parse({
        ...sourceEvidence,
        name: [
          "Laboratory Exchange",
          "Appointment Messages",
          "Payment Advice Import",
        ][Math.floor(n / 6) % 3]!,
        providerContext: "External Service Partner",
        accountContext: "Clinic Service Account Alias",
        scopeText: "Documented connection configuration; no live calls enabled",
        readinessContext: "Configuration Review Pending",
      }),
      version: 1,
    };
    states.connectionStore.rows.push({
      ...scope,
      publicId: id("IFC"),
      versions: [connection],
    });
    states.deliveryCaseStore.rows.push({
      ...row,
      publicId: id("DLV"),
      connectionSnapshot: connection,
      ...deliveryCaseSchema.parse({
        ...sourceEvidence,
        connectionId: id("IFC"),
        connectionVersion: 1,
        title: "Partner Delivery Follow-Up",
        intendedEffect: "Receive the expected source document",
        exceptionContext: "Expected document has not been received",
        nextOwner: "Operations Team",
      }),
    });
    states.stewardshipStore.rows.push({
      ...row,
      publicId: id("STW"),
      patientName: person.recordedName,
      ...stewardshipSchema.parse({
        ...sourceEvidence,
        purpose: "preservation_review",
        patientId: person.publicId,
        title: "Record Preservation Review",
        selectionContext:
          "Patient supporting records for the current care period",
        custodianContext: "Medical Records Team",
        policyContext:
          "Applicable retention and disclosure basis to be reviewed",
        periodContext: "December 2026",
        documents: [],
      }),
    });
    states.presentationStore.rows.push({
      ...scope,
      publicId: id("CFG"),
      versions: [
        {
          ...versionMeta,
          ...sourceEvidence,
          ...presentationConfigSchema.parse({
            ...sourceEvidence,
            kind: "message_template",
            code: `appointment_reminder_${n}`,
            name: "Appointment Reminder",
            purpose: "Appointment coordination",
            targetContext: "Clinic appointments",
            channel: "desk",
            body: "Hello {{patient_name}}, your appointment is on {{appointment_date}} at {{appointment_time}}.",
          }),
        },
      ],
    });
    if (person.facilityId !== "hospital") continue;
    states.dietaryStore.rows.push({
      ...row,
      publicId: id("DIT"),
      patientName: person.recordedName,
      ...dietarySchema.parse({
        ...sourceEvidence,
        title: "Ward Meal Coordination",
        patientId: person.publicId,
        beneficiaryContext: person.recordedName,
        instructionContext:
          "Confirm the current recorded dietary instruction with the ward team",
        mealContext: "Lunch Round",
        quantityContext: "Meal quantity to be confirmed by the ward team",
        destinationContext: "General Ward",
        requestedTeam: "Dietary Team",
      }),
    });
    states.emergencyStore.rows.push({
      ...row,
      publicId: id("EMW"),
      patientName: person.recordedName,
      ...emergencySchema.parse({
        ...sourceEvidence,
        patientId: person.publicId,
        title: "Emergency Desk Coordination",
        subjectDescription: person.recordedName,
        arrivalContext:
          "Reported arrival enquiry; clinical assessment not implied",
        responsibilityContext: "Receiving Team Confirmation Pending",
        packetContext: "Referral paperwork requested",
        pendingContext: "Confirm receiving responsibility",
      }),
    });
    states.theatreStore.rows.push({
      ...row,
      publicId: id("OTW"),
      patientName: person.recordedName,
      ...theatreSchema.parse({
        ...sourceEvidence,
        patientId: person.publicId,
        title: "Procedure Readiness Review",
        procedureContext: "Procedure paperwork coordination only",
        scheduleContext: "Operating slot not yet confirmed",
        teamContext: "Procedure Coordination Team",
        readinessContext: "Supporting documents under review",
        pendingContext: "Confirm readiness and scheduling separately",
      }),
    });
    states.dialysisStore.rows.push({
      ...row,
      publicId: id("DSW"),
      patientName: person.recordedName,
      ...dialysisSchema.parse({
        ...sourceEvidence,
        patientId: person.publicId,
        title: "Dialysis Session Coordination",
        courseContext: "Session request supplied for administrative review",
        sessionContext: "No performed session recorded",
        slotContext: "Slot And Machine Confirmation Pending",
        teamContext: "Renal Services Desk",
        pendingContext: "Confirm instructions and accepting team",
      }),
    });
    if (n % 12 === 1)
      states.maternityStore.rows.push({
        ...row,
        publicId: id("MCW"),
        maternalName: person.recordedName,
        ...maternitySchema.parse({
          ...sourceEvidence,
          maternalPatientId: person.publicId,
          title: "Maternal Record Coordination",
          pregnancyContext: "Supporting maternal record review",
          timingContext: "Supplied record period under clarification",
          maternalContext: person.recordedName,
          childContext: "No child association established",
          pendingContext: "Clarify supporting record context",
        }),
      });
  }
}
