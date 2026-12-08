/** Local UI operating contexts, not authenticated grants or server policies. */
export const facilities = [
  {
    id: "north",
    organization: "savera",
    name: "North Clinic",
    kind: "clinic",
    timezone: "Asia/Kolkata",
  },
  {
    id: "hospital",
    organization: "savera",
    name: "Jaipur Hospital",
    kind: "hospital",
    timezone: "Asia/Kolkata",
  },
  {
    id: "riverbend",
    organization: "riverbend",
    name: "Riverbend Clinic",
    kind: "clinic",
    timezone: "Asia/Kolkata",
  },
] as const;
export const organizations = [
  { id: "savera", name: "Savera Health" },
  { id: "riverbend", name: "Riverbend Health" },
] as const;
export const profiles = [
  {
    id: "administrator",
    name: "Anjali Sharma",
    email: "anjali@rikuj.example",
    initials: "AS",
    facilities: ["north", "hospital", "riverbend"],
    primary: "north",
    capabilities: [
      "registration",
      "records",
      "disclosure_review",
      "case_review",
      "payroll",
      "stewardship",
      "emergency_coordination",
      "theatre_coordination",
      "critical_care_coordination",
      "maternity_coordination",
      "dialysis_coordination",
      "blood_coordination",
      "mortuary_coordination",
      "clinical",
      "hospital",
      "finance",
      "operations",
      "home_service",
    ],
  },
  {
    id: "doctor",
    name: "Dr Nandini Rao",
    email: "nandini@rikuj.example",
    initials: "NR",
    facilities: ["north", "hospital"],
    primary: "north",
    capabilities: [
      "clinical",
      "hospital_clinical",
      "home_service",
      "records",
      "emergency_coordination",
      "theatre_coordination",
      "critical_care_coordination",
      "maternity_coordination",
      "dialysis_coordination",
    ],
  },
  {
    id: "nurse",
    name: "Kavita Menon",
    email: "kavita@rikuj.example",
    initials: "KM",
    facilities: ["hospital"],
    primary: "hospital",
    capabilities: [
      "hospital_nursing",
      "home_service",
      "records",
      "emergency_coordination",
      "theatre_coordination",
      "critical_care_coordination",
      "maternity_coordination",
      "dialysis_coordination",
    ],
  },
  {
    id: "reception",
    name: "Rohan Mehta",
    email: "rohan@rikuj.example",
    initials: "RM",
    facilities: ["north"],
    primary: "north",
    capabilities: ["registration", "records"],
  },
] as const;
export type WorkspaceState = {
  version: 1;
  profileId: string;
  facilityId: string;
};
export const initialWorkspace: WorkspaceState = {
  version: 1,
  profileId: "administrator",
  facilityId: "north",
};
export function resolveWorkspace(value: unknown): WorkspaceState {
  if (!value || typeof value !== "object") return initialWorkspace;
  const input = value as Partial<WorkspaceState>;
  const profile = profiles.find((item) => item.id === input.profileId);
  if (!profile || input.version !== 1) return initialWorkspace;
  const allowed = profile.facilities as readonly string[];
  return {
    version: 1,
    profileId: profile.id,
    facilityId:
      input.facilityId && allowed.includes(input.facilityId)
        ? input.facilityId
        : profile.primary,
  };
}
export function enabledModules(facilityId: string) {
  const base = [
    "patients",
    "scheduling",
    "clinical",
    "home",
    "diagnostics",
    "pharmacy",
    "finance",
    "records",
    "stock",
    "purchasing",
    "personal",
    "people",
    "support",
    "operations",
    "reports",
    "directories",
    "administration",
  ];
  return new Set(
    facilities.find((item) => item.id === facilityId)?.kind === "hospital"
      ? [...base, "hospital"]
      : base,
  );
}
/** Local presentation of the canonical C08 query presets, not a server grant. */
export function displayPresets(profileId: string) {
  const profile = profiles.find((item) => item.id === profileId);
  return new Set([
    "my_work",
    ...((profile?.capabilities as readonly string[] | undefined)?.includes(
      "operations",
    )
      ? ["team_backlog"]
      : []),
  ]);
}
export function displayCapabilities(profileId: string) {
  const profile = profiles.find((item) => item.id === profileId) ?? profiles[0];
  const duties = profile.capabilities as readonly string[];
  return new Set([
    "care.communications.notifications.search",
    "care.work.items.search",
    "care.patients.search",
    "care.appointments.search",
    "care.appointments.detail",
    "care.patients.detail",
    "care.reception.attendance.search",
    "care.directory.facilities.search",
    "care.directory.facilities.detail",
    "care.people.professionals.search",
    "care.people.professionals.detail",
    "care.records.evidence.search",
    "care.referral.request",
    "care.referral.record_response",
    ...(duties.includes("records")
      ? ["care.task.open", "care.task.accept", "care.task.complete"]
      : []),
    ...(duties.includes("records")
      ? [
          "care.records.disclosures.search",
          "care.records.disclosures.detail",
          "care.disclosure.request",
          "care.quality.incidents.search",
          "care.quality.incidents.detail",
          "care.incident.report",
          "care.grievance.open",
          "care.quality.grievances.search",
          "care.quality.grievances.detail",
        ]
      : []),
    ...(duties.includes("disclosure_review")
      ? [
          "care.disclosure.propose_selection",
          "care.disclosure.seal",
          "care.disclosure.approve",
          "care.disclosure.deliver",
        ]
      : []),
    ...(duties.includes("stewardship")
      ? [
          "care.retention_rule.record",
          "care.hold.impose",
          "care.disposition.propose",
        ]
      : []),
    ...(duties.includes("payroll")
      ? ["care.pay.propose_input", "care.pay.instruct"]
      : []),
    ...(duties.includes("blood_coordination")
      ? ["care.blood.components.search"]
      : []),
    ...(duties.includes("mortuary_coordination") ? ["care.death.record"] : []),
    ...(duties.includes("registration")
      ? [
          "care.registration.create",
          "care.registration.correct",
          "care.funding.coverages.search",
          "care.coverage.record",
          "care.appointment.confirm",
          "care.appointment.reschedule",
          "care.appointment.cancel",
          "care.attendance.register",
          "care.queue.enter",
        ]
      : []),
    ...(duties.includes("clinical")
      ? [
          "care.clinical.consultations.search",
          "care.clinical.consultations.detail",
        ]
      : []),
    ...(duties.includes("home_service") ? ["care.home.record_service"] : []),
    ...(profile.id === "doctor"
      ? [
          "care.consultation.start",
          "care.note.draft",
          "care.plan.draft",
          "care.work.record",
          "care.prescription.draft",
          "care.task.open",
          "care.prescription.issue",
          "care.note.sign",
          "care.note.addendum",
        ]
      : []),
    ...(duties.includes("hospital") ||
    duties.includes("hospital_clinical") ||
    duties.includes("hospital_nursing")
      ? [
          "care.hospital.stays.search",
          "care.hospital.stays.detail",
          "care.hospital.nursing.search",
          "care.hospital.discharges.search",
        ]
      : []),
    ...(duties.includes("finance")
      ? [
          "care.billing.bills.search",
          "care.billing.bills.detail",
          "care.finance.collections.search",
          "care.finance.collections.detail",
          "care.funding.claims.search",
          "care.funding.claims.detail",
          "care.refund.request",
          "care.refund.decide",
          "care.refund.instruct",
          "care.claim.open",
          "care.claim.record_query",
          "care.claim.respond_query",
          "care.claim.record_decision",
          "care.claim.record_settlement",
          "care.coverage.coordinate",
          "care.coverage.record_activity",
          "care.collection.record",
          "care.collection.confirm",
          "care.estimate.prepare",
          "care.charge.prepare",
          "care.bill.prepare",
        ]
      : []),
    ...(duties.includes("operations")
      ? [
          "care.task.assign",
          "care.work.items.search",
          "care.reports.runs.search",
          "care.access.authority.search",
          "care.people.workforce.search",
          "care.people.workforce.detail",
          "care.tariff.draft",
          "care.template.draft",
          "care.connection.configure",
          "care.integrations.operations.search",
          "care.integrations.operations.detail",
          "care.template.publish",
          "care.option.present",
          "care.service.offer",
          "care.product.record",
          "care.payer.record",
          "care.party.record",
          "care.terminology.record_concepts",
          "care.engagement.record",
          "care.assignment.propose",
          "care.support.requests.search",
          "care.support.requests.detail",
          "care.support.request",
          "care.linen.record_movement",
          "care.diet.record_instruction",
          "care.meal.record_fulfilment",
          "care.transport.arrange",
          "care.home_care.requests.search",
          "care.home_care.requests.detail",
          "care.home.request",
          "care.home.accept",
          "care.home.schedule",
          "care.home.assign",
          "care.transport.record_arrival",
          "care.sterile_set.assemble",
          "care.sterile_set.record_use",
          "care.sterile_cycle.record",
          "care.sterile_cycle.release",
          "care.waste.record_handover",
          "care.waste.record_disposal",
          "care.assets.maintenance.search",
          "care.assets.maintenance.detail",
          "care.device.record_unit",
          "care.asset.record_fault",
          "care.asset.record_repair",
          "care.asset.confirm_restoration",
          "care.support.accept",
          "care.utility.record",
          "care.attendance.record",
          "care.diagnostics.laboratory.accessions.search",
          "care.diagnostics.laboratory.accessions.detail",
          "care.lab.accept_request",
          "care.lab.record_result",
          "care.specimen.record",
          "care.specimen.record_custody",
          "care.diagnostics.imaging.studies.search",
          "care.diagnostics.imaging.studies.detail",
          "care.study.record",
          "care.study.link_report",
          "care.pharmacy.dispensing.search",
          "care.pharmacy.dispensing.detail",
          "care.dispense.prepare",
          "care.dispense.confirm",
          "care.supply.record_return",
          "care.stock.movements.search",
          "care.stock.movements.detail",
          "care.stock.record_count",
          "care.purchasing.orders.search",
          "care.purchasing.orders.detail",
          "care.purchase.request",
          "care.purchase.draft_order",
          "care.purchase.issue_order",
          "care.delivery.record",
          "care.delivery.record_acceptance",
          "care.supplier.record_return",
          "care.stock.record_movement",
        ]
      : []),
  ]);
}
