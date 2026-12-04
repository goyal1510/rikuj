import { engagementInputSchema } from "@rikuj/care-contracts/engagement-view";
import { assignmentInputSchema } from "@rikuj/care-contracts/assignment-view";
import { workforceAttendanceSchema } from "@rikuj/care-contracts/workforce-attendance-view";
import { payrollSchema } from "@rikuj/care-contracts/payroll-view";
import type { ReviewStates } from "./model";
import {
  reviewId,
  sourceEvidence,
  sourceRecord,
  versionMeta,
  reviewDate,
} from "./model";

export function addPeople(states: ReviewStates) {
  const names = [
    "Neelam Sharma",
    "Suresh Yadav",
    "Maya Kapoor",
    "Vikram Rao",
    "Preeti Shah",
    "Ashok Jain",
    "Leena Bhat",
    "Manish Bansal",
    "Renu Sethi",
    "Sahil Malik",
    "Pallavi Das",
    "Ajay Mehta",
  ];
  for (const [index, name] of names.entries())
    for (const facilityId of ["north", "hospital", "riverbend"] as const) {
      const n =
          index +
          (facilityId === "north" ? 0 : facilityId === "hospital" ? 20 : 40),
        organizationId = facilityId === "riverbend" ? "riverbend" : "savera",
        scope = { organizationId, facilityId },
        id = (kind: string) => reviewId(kind, n, organizationId);
      const designation = [
        "Reception Coordinator",
        "Nursing Officer",
        "Laboratory Technician",
        "Stores Coordinator",
      ][index % 4]!;
      states.directoryStore.entries.push({
        publicId: id("PER"),
        organizationId,
        facilityIds: [facilityId],
        kind: "professionals",
        name,
        designation,
        engagementText: "Staff Engagement",
        status: "active",
        revision: 1,
        updatedAt: sourceRecord.recordedAt,
        history: [],
      });
      const engagement = {
        ...versionMeta,
        ...engagementInputSchema.parse({
          personId: id("PER"),
          personRevision: 1,
          facilityIds: [facilityId],
          relationship: "Employee",
          engagingParty:
            facilityId === "riverbend" ? "Riverbend Health" : "Savera Health",
          designation,
          effectiveFrom: "2026-11-01",
          periodContext: "Current staff engagement",
          sourceEvidence: "Appointment and joining record",
        }),
        personName: name,
      };
      states.engagementStore.rows.push({
        publicId: id("ENG"),
        organizationId,
        versions: [engagement],
      });
      const assignment = {
        ...versionMeta,
        ...assignmentInputSchema.parse({
          engagementId: id("ENG"),
          engagementVersion: 1,
          responsibility: designation,
          serviceContext: "Assigned department work",
          locationContext:
            facilityId === "hospital" ? "Hospital Services" : "Clinic Services",
          effectiveFrom: "2026-11-01",
          periodContext: "Current responsibility allocation",
          sourceState: "Assigned",
          sourceEvidence: "Responsibility allocation register",
        }),
        personId: id("PER"),
        personName: name,
        engagementDesignation: designation,
      };
      states.assignmentStore.rows.push({
        ...scope,
        publicId: id("ASN"),
        versions: [assignment],
      });
      states.workforceAttendanceStore.rows.push({
        ...scope,
        publicId: id("WFA"),
        versions: [
          {
            ...versionMeta,
            ...workforceAttendanceSchema.parse({
              ...sourceEvidence,
              personId: id("PER"),
              personRevision: 1,
              assignmentId: id("ASN"),
              assignmentVersion: 1,
              kind: index % 5 === 0 ? "absence" : "presence",
              activityDate: reviewDate,
              workContext:
                index % 5 === 0
                  ? "Reported absence; cover arrangement requested"
                  : "Attendance reported for allocated duty",
            }),
            personName: name,
            assignmentResponsibility: designation,
          },
        ],
      });
      states.payrollStore.rows.push({
        ...scope,
        publicId: id("PRL"),
        versions: [
          {
            ...versionMeta,
            ...sourceEvidence,
            ...payrollSchema.parse({
              ...sourceEvidence,
              engagementId: id("ENG"),
              engagementVersion: 1,
              title: "December Payroll Input",
              periodContext: "December 2026",
              inputContext:
                "Attendance and engagement source records supplied for payroll review",
              scopeText:
                "Input review only; no salary instruction or bank payment",
            }),
            engagementSnapshot: engagement,
          },
        ],
        events: [],
      });
    }
}
