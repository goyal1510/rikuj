"use client";
import { dialysisStore, dialysisFor } from "../dialysis/local-repository";
import { maternityStore, maternityFor } from "../maternity/local-repository";
import { theatreStore, theatreFor } from "../theatre/local-repository";
import { emergencyStore, emergencyFor } from "../emergency/local-repository";
import {
  criticalCareStore,
  criticalCareFor,
} from "../critical-care/local-repository";
import {
  followUpStore,
  canReadFollowUp,
} from "../clinical/follow-up-repository";
import { investigationReportRows } from "../diagnostics/report-projection";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { arrivalRows } from "../scheduling/arrival-presentation";
import { directoryVersion } from "../directories/directory-version";
import { recordVersionFromParameter } from "@rikuj/values/version-history";
import {
  parseDirectoryKind,
  getDirectoryDefinition,
} from "../directories/definition";
import { offeringPresentation } from "../setup/offering-presentation";
import { profiles } from "../../config/workspace";
import {
  savedReportStore,
  savedReportsFor,
} from "../reports/saved-view-repository";
import {
  presentationStore,
  presentationFor,
} from "../configuration/presentation-repository";
import {
  stewardshipStore,
  stewardshipFor,
} from "../configuration/stewardship-repository";
import {
  deliveryCaseStore,
  deliveryCasesFor,
  connectionStore,
  connectionsFor,
} from "../configuration/connection-repository";
import { calendarStore } from "../setup/calendar-repository";
import { setupStore } from "../setup/local-repository";
import { sessionPresentation } from "../setup/session-presentation";
import { tariffStore } from "../setup/tariff-repository";
import { supportCaseStore, supportCasesFor } from "../support/case-repository";
import {
  sterileCycleStore,
  sterileCyclesFor,
  packDispositionStore,
  packDispositionsFor,
} from "../support/sterile-processing-repository";
import {
  packHandoffStore,
  packHandoffsFor,
} from "../support/pack-handoff-repository";
import { packHandoffOptions } from "@rikuj/care-contracts/pack-handoff-view";
import { packDispositionOptions } from "@rikuj/care-contracts/sterile-processing-view";
import {
  sterilePackStore,
  sterilePacksFor,
  sterileSetStore,
  sterileSetsFor,
} from "../support/sterile-supply-repository";
import { dietaryStore, dietaryFor } from "../support/dietary-repository";
import { wasteStore, wasteFor } from "../support/waste-repository";
import { linenStore, linenFor } from "../support/linen-repository";
import { equipmentStore, equipmentFor } from "../support/equipment-repository";
import {
  facilityWorkStore,
  facilityWorkFor,
} from "../support/facility-work-repository";
import { payrollStore, payrollFor } from "../people/payroll-repository";
import {
  workforceAttendanceStore,
  workforceAttendanceFor,
} from "../people/attendance-repository";
import { workforceAttendanceLabel } from "@rikuj/care-contracts/workforce-attendance-view";
import {
  assignmentStore,
  assignmentsFor,
} from "../people/assignment-repository";
import {
  engagementStore,
  engagementVersionFor,
} from "../people/engagement-repository";
import {
  directoryStore,
  directoryRepository,
} from "../directories/local-repository";
import { billDraftStore } from "../finance/bill-repository";
import { chargeStore } from "../finance/charge-repository";
import { estimateStore } from "../finance/estimate-repository";
import { collectionStore } from "../finance/collection-repository";
import { claimSourceStore } from "../finance/claim-source-repository";
import { fundingCaseStore } from "../finance/funding-case-repository";
import { refundSourceStore } from "../finance/refund-source-repository";
import { refundRequestKindOptions } from "@rikuj/care-contracts/refund-source-view";
import {
  periodReviewStore,
  periodReviewsFor,
} from "../finance/period-repository";
import { settlementStore } from "../finance/settlement-repository";
import { payableSourceStore } from "../finance/payable-source-repository";
import { supplierReturnStore } from "../purchasing/supplier-return-repository";
import { goodsReceiptStore } from "../purchasing/receipt-repository";
import { purchaseOrderStore } from "../purchasing/order-repository";
import { purchaseRequestStore } from "../purchasing/request-repository";
import { purchaseRequestLabel } from "../purchasing/request-presentation";
import { stockCountStore } from "../stock/count-repository";
import { stockStore } from "../stock/local-repository";
import {
  fulfilmentStore,
  fulfilmentsFor,
} from "../pharmacy/fulfilment-repository";
import {
  supplyReturnStore,
  returnInScope,
} from "../pharmacy/return-repository";
import { supplyStore, supplyInScope } from "../pharmacy/supply-repository";
import {
  imagingStore,
  imagingInScope,
  imagingSubjectLabel,
} from "../imaging/local-repository";
import {
  labReferralStore,
  labReferralsFor,
} from "../laboratory/referral-repository";
import { labReportStore } from "../laboratory/report-repository";
import {
  homeHandoverStore,
  homeHandoversFor,
} from "../home-services/handover-repository";
import {
  homeEquipmentStore,
  homeEquipmentFor,
} from "../home-services/equipment-repository";
import {
  homeServiceStore,
  homeServicesFor,
} from "../home-services/service-repository";
import {
  homeRequestStore,
  homeRequestsFor,
} from "../home-services/request-repository";
import {
  homeArrangementStore,
  homeArrangementsFor,
} from "../home-services/arrangement-repository";
import {
  conversationStore,
  canReadConversation,
} from "../coordination/local-repository";
import {
  transportStore,
  transportFor,
} from "../coordination/transport-repository";
import {
  disclosureStore,
  disclosuresFor,
} from "../documents/disclosure-repository";
import {
  correctionStore,
  correctionsFor,
} from "../documents/correction-repository";
import { documentStore } from "../documents/local-repository";
import { referralStore } from "../coordination/referral-repository";
import { appointmentRequestStore } from "../scheduling/request-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { planStore } from "../clinical/plan-repository";
import { pageRegistry } from "../../config/navigation";
import { displayCapabilities, enabledModules } from "../../config/workspace";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { patientStore, patientRepository } from "../patients/local-repository";
import {
  bloodRequestStore,
  bloodRequestFor,
} from "../blood-service/local-repository";
import { mortuaryStore, mortuaryFor } from "../mortuary/local-repository";
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "../laboratory/local-repository";
import { diagnosticsStore } from "../diagnostics/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
export type RecordNavigation = NonNullable<
  ReturnType<typeof pageRegistry.recordNavigation>
>;
export type WorkspaceRecord = RecordNavigation & {
  name: string;
  headerTitle: string;
};
type SourceStore = {
  subscribe: (listener: () => void) => () => void;
  snapshot: () => string;
  serverSnapshot: () => string;
};
/** Only active-family source stores are observed; shell geometry never remounts when the family changes. */
export const recordContextSources: Readonly<
  Record<string, readonly SourceStore[]>
> = {
  directory_entry: [directoryStore],
  directory_entry_version: [directoryStore],
  home_handover: [homeHandoverStore],
  home_equipment: [homeEquipmentStore, homeServiceStore],
  home_service: [homeServiceStore, patientStore],
  home_request: [homeRequestStore, patientStore],
  home_arrangement: [homeArrangementStore, homeRequestStore, patientStore],
  conversation: [conversationStore, patientStore],
  transport: [transportStore, patientStore],
  disclosure: [disclosureStore, patientStore],
  correction: [correctionStore, patientStore],
  document: [documentStore, patientStore],
  referral: [referralStore, patientStore],
  plan: [planStore, patientStore],
  consultation: [clinicalStore, patientStore],
  follow_up: [followUpStore, patientStore],
  prescription: [prescriptionStore, patientStore],
  work: [performedWorkStore, patientStore],
  patient: [patientStore],
  appointment: [schedulingStore, patientStore],
  arrival: [schedulingStore, patientStore],
  appointment_request: [appointmentRequestStore, patientStore],
  stay: [hospitalStore, patientStore],
  investigation: [diagnosticsStore, patientStore],
  investigation_report_version: [diagnosticsStore, patientStore],
  lab_request: [laboratoryStore, patientStore],
  lab_specimen: [laboratoryStore, patientStore],
  lab_report: [labReportStore, laboratoryStore, patientStore],
  lab_referral: [labReferralStore, laboratoryStore, patientStore],
  pharmacy_fulfilment: [fulfilmentStore, patientStore],
  service_offering: [setupStore, directoryStore],
  workspace_account: [],
  saved_report_view: [savedReportStore],
  saved_report_view_version: [savedReportStore],
  presentation_definition: [presentationStore],
  presentation_definition_version: [presentationStore],
  stewardship_review: [stewardshipStore],
  delivery_exception: [deliveryCaseStore],
  connection: [connectionStore],
  connection_version: [connectionStore],
  service_session: [calendarStore, setupStore, directoryStore],
  tariff: [tariffStore],
  tariff_version: [tariffStore],
  incident_case: [supportCaseStore],
  grievance_case: [supportCaseStore],
  sterile_cycle: [sterileCycleStore],
  sterile_cycle_version: [sterileCycleStore],
  pack_handoff: [packHandoffStore, sterilePackStore],
  pack_disposition: [packDispositionStore, sterilePackStore],
  sterile_pack: [sterilePackStore],
  sterile_set: [sterileSetStore],
  sterile_set_version: [sterileSetStore],
  dietary_request: [dietaryStore, patientStore],
  waste_handover: [wasteStore],
  linen_movement: [linenStore],
  equipment_unit: [equipmentStore],
  facility_work: [facilityWorkStore],
  payroll: [payrollStore],
  payroll_version: [payrollStore],
  workforce_attendance: [workforceAttendanceStore],
  workforce_attendance_version: [workforceAttendanceStore],
  assignment: [assignmentStore],
  assignment_version: [assignmentStore],
  engagement: [engagementStore],
  engagement_version: [engagementStore],
  staff_person: [directoryStore],
  bill: [billDraftStore, patientStore],
  bill_version: [billDraftStore, patientStore],
  charge: [chargeStore, patientStore],
  charge_version: [chargeStore, patientStore],
  estimate: [estimateStore, patientStore],
  estimate_version: [estimateStore, patientStore],
  collection_source: [collectionStore, patientStore],
  claim_source: [claimSourceStore, patientStore],
  funding_work: [fundingCaseStore, patientStore],
  refund_source: [refundSourceStore, patientStore],
  period_review: [periodReviewStore],
  settlement_source: [settlementStore],
  payable_source: [payableSourceStore],
  supplier_return: [supplierReturnStore],
  purchase_receipt: [goodsReceiptStore],
  purchase_order: [purchaseOrderStore],
  purchase_order_version: [purchaseOrderStore],
  purchase_request: [purchaseRequestStore],
  stock_holding: [stockStore],
  stock_count: [stockCountStore, stockStore],
  pharmacy_supply: [supplyStore, patientStore],
  pharmacy_return: [supplyReturnStore, supplyStore, patientStore],
  imaging_request: [imagingStore, patientStore],
  imaging_study: [imagingStore, patientStore],
  imaging_report: [imagingStore, patientStore],
  dialysis_context: [
    dialysisStore,
    patientStore,
    planStore,
    performedWorkStore,
  ],
  maternity_context: [maternityStore, patientStore],
  theatre_context: [theatreStore, patientStore, planStore, performedWorkStore],
  emergency_context: [
    emergencyStore,
    patientStore,
    hospitalStore,
    clinicalStore,
  ],
  critical_context: [criticalCareStore, patientStore, hospitalStore],
  blood: [bloodRequestStore, patientStore],
  mortuary: [mortuaryStore, patientStore],
};
export function resolveWorkspaceRecord(
  navigation: RecordNavigation | undefined,
  context: LocalActionContext,
): WorkspaceRecord | null {
  if (!navigation) return null;
  if (
    !pageRegistry.isVisible(navigation.pageKey, {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    })
  )
    return null;
  try {
    assertLocalContext(context);
  } catch {
    return null;
  }
  if (
    navigation.family === "directory_entry" ||
    navigation.family === "directory_entry_version"
  ) {
    const kind = parseDirectoryKind(navigation.parameters.kind ?? "");
    const row = kind
      ? directoryRepository.get(kind, navigation.recordId, context)
      : undefined;
    if (!row || !kind) return null;
    const selected =
      navigation.family === "directory_entry_version"
        ? directoryVersion(
            row,
            recordVersionFromParameter(navigation.parameters.version ?? "") ??
              0,
          )
        : undefined;
    if (navigation.family === "directory_entry_version" && !selected)
      return null;
    const name = selected
      ? `${selected.value.name} · Version ${selected.version}`
      : row.name;
    const definition = getDirectoryDefinition(kind);
    const display = {
      capabilities: displayCapabilities(context.actorId),
      modules: enabledModules(context.facilityId),
    };
    const directory = pageRegistry.isVisible(definition.pageKey, display)
      ? {
          title: definition.title,
          href: pageRegistry.build(definition.pageKey),
        }
      : undefined;
    return {
      ...navigation,
      directory,
      name,
      headerTitle: [directory?.title, name, navigation.sectionTitle]
        .filter(Boolean)
        .join(" > "),
    };
  }
  if (
    navigation.family === "pack_handoff" ||
    navigation.family === "pack_disposition"
  ) {
    const handoff =
      navigation.family === "pack_handoff"
        ? packHandoffsFor(packHandoffStore.read(), context).find(
            (r) => r.publicId === navigation.recordId,
          )
        : undefined;
    const disposition =
      navigation.family === "pack_disposition"
        ? packDispositionsFor(packDispositionStore.read(), context).find(
            (r) => r.publicId === navigation.recordId,
          )
        : undefined;
    const row = handoff ?? disposition;
    if (!row) return null;
    const parent = pageRegistry.recordNavigation(
      handoff
        ? "support.sterilePackHandoffs"
        : "support.sterilePackDispositions",
      { pack: row.packId },
      {
        capabilities: displayCapabilities(context.actorId),
        modules: enabledModules(context.facilityId),
      },
    );
    const pack = resolveWorkspaceRecord(parent, context);
    if (!pack) return null;
    const title = handoff
      ? packHandoffOptions.find((o) => o.value === handoff.kind)!.label
      : packDispositionOptions.find(
          (o) => o.value === disposition!.disposition,
        )!.label;
    return {
      ...pack,
      pageKey: navigation.pageKey,
      parameters: navigation.parameters,
      sectionTitle: title,
      headerTitle: [pack.directory?.title, pack.name, title]
        .filter(Boolean)
        .join(" > "),
    };
  }
  let patientId: string | undefined;
  if (navigation.family === "arrival")
    patientId = arrivalRows(
      schedulingStore.read().attendances,
      patientStore.read().patients,
      context,
    ).find((row) => row.publicId === navigation.recordId)?.patientId;
  if (navigation.family === "patient") patientId = navigation.recordId;
  else if (navigation.family === "stay")
    patientId = hospitalStore
      .read()
      .cases.find(
        (row) =>
          row.publicId === navigation.recordId && inLocalScope(row, context),
      )?.patientId;
  if (navigation.family === "investigation")
    patientId = diagnosticsStore
      .read()
      .requests.find(
        (row) =>
          row.publicId === navigation.recordId && inLocalScope(row, context),
      )?.patientId;
  let recordName: string | undefined;
  if (navigation.family === "follow_up") {
    const row = followUpStore
      .read()
      .items.find(
        (row) =>
          row.publicId === navigation.recordId && canReadFollowUp(row, context),
      );
    patientId = row?.patientId;
    recordName = row?.actionText;
  }

  if (navigation.family === "investigation_report_version") {
    const version = recordVersionFromParameter(
      navigation.parameters.version ?? "",
    );
    const row = investigationReportRows(
      diagnosticsStore.read().requests,
      patientStore.read().patients,
      context,
    ).find(
      (row) =>
        row.requestId === navigation.recordId &&
        row.itemId === navigation.parameters.item &&
        row.version === version,
    );
    patientId = row?.patientId;
    recordName = row
      ? `${row.patient} · ${row.item} · ${investigationReceiptLabels.version} ${row.version}`
      : undefined;
  }

  if (navigation.family === "pharmacy_fulfilment") {
    const row = fulfilmentsFor(fulfilmentStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    patientId = row?.supplySnapshot.patientId;
    recordName = row?.title;
  }
  if (navigation.family === "pharmacy_return") {
    const row = supplyReturnStore
      .read()
      .requests.find(
        (r) => r.publicId === navigation.recordId && returnInScope(r, context),
      );
    const supply = row
      ? supplyStore
          .read()
          .supplies.find(
            (r) =>
              r.publicId === row.supplyId &&
              supplyInScope(r, context) &&
              r.patientId === row.patientId,
          )
      : undefined;
    patientId = supply ? row?.patientId : undefined;
    recordName = supply ? `${supply.suppliedDescription} · Return` : undefined;
  }
  if (navigation.family === "pharmacy_supply") {
    const row = supplyStore
      .read()
      .supplies.find(
        (r) => r.publicId === navigation.recordId && supplyInScope(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.suppliedDescription;
  }
  let sectionTitle = navigation.sectionTitle;
  if (navigation.family === "blood" || navigation.family === "mortuary") {
    const row =
      navigation.family === "blood"
        ? bloodRequestFor(bloodRequestStore.read(), context).find(
            (r) => r.publicId === navigation.recordId,
          )
        : mortuaryFor(mortuaryStore.read(), context).find(
            (r) => r.publicId === navigation.recordId,
          );
    patientId = row?.patientId;
    recordName = row?.title;
  }
  if (navigation.family === "plan") {
    const row = planStore
      .read()
      .plans.find(
        (p) => p.publicId === navigation.recordId && inLocalScope(p, context),
      );
    patientId = row?.patientId;
    recordName = row?.versions.at(-1)?.title;
  }
  if (navigation.family === "prescription") {
    const row = prescriptionStore
      .read()
      .prescriptions.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
  }
  if (navigation.family === "work") {
    const row = performedWorkStore
      .read()
      .records.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.versions.at(-1)?.data.name;
  }
  if (navigation.family === "consultation") {
    const row = clinicalStore
      .read()
      .consultations.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    if (
      navigation.pageKey === "clinical.edit" &&
      row?.notes.some((note) => note.attestation)
    )
      sectionTitle = "Addendum";
  }
  if (navigation.family === "appointment") {
    const row = schedulingStore
      .read()
      .appointments.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
  }
  if (navigation.family === "appointment_request") {
    const row = appointmentRequestStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
  }
  if (navigation.family === "referral") {
    const row = referralStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
  }
  if (navigation.family === "document") {
    const row = documentStore
      .read()
      .documents.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.name;
  }
  if (navigation.family === "correction") {
    const row = correctionsFor(correctionStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    patientId = row?.snapshot.patientId;
    recordName = row?.title;
  }
  if (navigation.family === "disclosure") {
    const row = disclosuresFor(disclosureStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    patientId = row?.patientId;
    recordName = row?.title;
  }
  if (navigation.family === "conversation") {
    const row = conversationStore
      .read()
      .conversations.find(
        (r) =>
          r.publicId === navigation.recordId && canReadConversation(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.subject;
  }
  if (navigation.family === "bill" || navigation.family === "bill_version") {
    const row = billDraftStore
      .read()
      .bills.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const selected =
      navigation.family === "bill_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    patientId = selected ? row?.patientId : undefined;
    recordName = selected
      ? `${selected.data.title}${navigation.family === "bill_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
  }
  let permitsNoPatientLink = false;
  if (navigation.family === "dialysis_context") {
    const row = dialysisFor(dialysisStore.read(), context).find(
      (row) => row.publicId === navigation.recordId,
    );
    patientId = row?.patientId;
    recordName = row?.title;
  }

  if (navigation.family === "maternity_context") {
    const row = maternityFor(maternityStore.read(), context).find(
      (row) => row.publicId === navigation.recordId,
    );
    patientId = row?.maternalPatientId;
    recordName = row?.title;
  }

  if (navigation.family === "theatre_context") {
    const row = theatreFor(theatreStore.read(), context).find(
      (row) => row.publicId === navigation.recordId,
    );
    patientId = row?.patientId;
    recordName = row?.title;
  }

  if (
    navigation.family === "emergency_context" ||
    navigation.family === "critical_context"
  ) {
    const row =
      navigation.family === "emergency_context"
        ? emergencyFor(emergencyStore.read(), context).find(
            (row) => row.publicId === navigation.recordId,
          )
        : criticalCareFor(criticalCareStore.read(), context).find(
            (row) => row.publicId === navigation.recordId,
          );
    patientId = row?.patientId;
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }

  if (
    navigation.family === "sterile_set" ||
    navigation.family === "sterile_set_version"
  ) {
    const row = sterileSetsFor(sterileSetStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "sterile_set_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.name}${navigation.family === "sterile_set_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (navigation.family === "sterile_pack") {
    const row = sterilePacksFor(sterilePackStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row
      ? (row.sourcePackReference ?? `${row.setName} · Physical Pack`)
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (
    navigation.family === "sterile_cycle" ||
    navigation.family === "sterile_cycle_version"
  ) {
    const row = sterileCyclesFor(sterileCycleStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "sterile_cycle_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.sourceCycleReference ?? selected.processingOrganisation}${navigation.family === "sterile_cycle_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (
    navigation.family === "incident_case" ||
    navigation.family === "grievance_case"
  ) {
    const kind =
      navigation.family === "incident_case" ? "incident" : "grievance";
    const row = supportCasesFor(supportCaseStore.read(), context).find(
      (r) => r.publicId === navigation.recordId && r.kind === kind,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }
  if (
    navigation.family === "tariff" ||
    navigation.family === "tariff_version"
  ) {
    const row = tariffStore
      .read()
      .tariffs.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const selected =
      navigation.family === "tariff_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.name}${navigation.family === "tariff_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (navigation.family === "service_session") {
    const row = calendarStore
      .read()
      .sessions.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row
      ? sessionPresentation(
          row,
          context,
          setupStore.read().offers,
          directoryStore.read().entries,
        ).name
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (
    navigation.family === "connection" ||
    navigation.family === "connection_version"
  ) {
    const row = connectionsFor(connectionStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "connection_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.name}${navigation.family === "connection_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (navigation.family === "delivery_exception") {
    const row = deliveryCasesFor(deliveryCaseStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "stewardship_review") {
    const row = stewardshipFor(stewardshipStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }
  if (
    navigation.family === "presentation_definition" ||
    navigation.family === "presentation_definition_version"
  ) {
    const row = presentationFor(presentationStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "presentation_definition_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.name}${navigation.family === "presentation_definition_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (
    navigation.family === "saved_report_view" ||
    navigation.family === "saved_report_view_version"
  ) {
    const row = savedReportsFor(savedReportStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "saved_report_view_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.name}${navigation.family === "saved_report_view_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }
  if (navigation.family === "workspace_account") {
    const row = profiles.find(
      (p) =>
        p.id === navigation.recordId &&
        (p.facilities as readonly string[]).includes(context.facilityId),
    );
    recordName = row?.name;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "service_offering") {
    const row = setupStore
      .read()
      .offers.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row
      ? offeringPresentation(row, context, directoryStore.read().entries).name
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "dietary_request") {
    const row = dietaryFor(dietaryStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    patientId = row?.patientId;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }

  if (navigation.family === "waste_handover") {
    const row = wasteFor(wasteStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row ? `${row.collectionPoint} · Waste Handover` : undefined;
    permitsNoPatientLink = Boolean(row);
  }

  if (navigation.family === "linen_movement") {
    const row = linenFor(linenStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.itemDescription;
    permitsNoPatientLink = Boolean(row);
  }

  if (navigation.family === "equipment_unit") {
    const row = equipmentFor(equipmentStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.name;
    permitsNoPatientLink = Boolean(row);
  }

  if (navigation.family === "facility_work") {
    const row = facilityWorkFor(facilityWorkStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }

  if (
    navigation.family === "payroll" ||
    navigation.family === "payroll_version"
  ) {
    const row = payrollFor(payrollStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "payroll_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.title}${navigation.family === "payroll_version" ? ` · Input ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }

  if (
    navigation.family === "workforce_attendance" ||
    navigation.family === "workforce_attendance_version"
  ) {
    const row = workforceAttendanceFor(
      workforceAttendanceStore.read(),
      context,
    ).find((r) => r.publicId === navigation.recordId);
    const selected =
      navigation.family === "workforce_attendance_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.personName} · ${workforceAttendanceLabel(selected.kind)}${navigation.family === "workforce_attendance_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }

  if (
    navigation.family === "assignment" ||
    navigation.family === "assignment_version"
  ) {
    const row = assignmentsFor(assignmentStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const selected =
      navigation.family === "assignment_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    recordName = selected
      ? `${selected.personName} · ${selected.responsibility}${navigation.family === "assignment_version" ? ` · Version ${selected.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(selected);
  }

  if (
    navigation.family === "engagement" ||
    navigation.family === "engagement_version"
  ) {
    const row = engagementStore
      .read()
      .rows.find((r) => r.publicId === navigation.recordId);
    const selected = row
      ? engagementVersionFor(
          row,
          context,
          navigation.family === "engagement_version"
            ? Number(navigation.parameters.version)
            : undefined,
        )
      : undefined;
    const exact =
      navigation.family !== "engagement_version" ||
      String(selected?.version) === navigation.parameters.version;
    recordName =
      selected && exact
        ? `${selected.personName} · ${selected.relationship}${navigation.family === "engagement_version" ? ` · Version ${selected.version}` : ""}`
        : undefined;
    permitsNoPatientLink = Boolean(recordName);
  }

  if (navigation.family === "staff_person") {
    const person = directoryRepository.get(
      "professionals",
      navigation.recordId,
      context,
    );
    recordName = person?.name;
    permitsNoPatientLink = Boolean(person);
  }

  if (
    navigation.family === "charge" ||
    navigation.family === "charge_version"
  ) {
    const row = chargeStore
      .read()
      .charges.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const version =
      navigation.family === "charge_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    patientId = version ? row?.patientId : undefined;
    recordName = version
      ? `${version.data.description}${navigation.family === "charge_version" ? ` · Version ${version.version}` : ""}`
      : undefined;
  }
  if (
    navigation.family === "estimate" ||
    navigation.family === "estimate_version"
  ) {
    const row = estimateStore
      .read()
      .estimates.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const version =
      navigation.family === "estimate_version"
        ? row?.versions.find(
            (v) => String(v.version) === navigation.parameters.version,
          )
        : row?.versions.at(-1);
    patientId = version ? row?.patientId : undefined;
    recordName = version
      ? `${version.data.title}${navigation.family === "estimate_version" ? ` · Version ${version.version}` : ""}`
      : undefined;
  }
  if (navigation.family === "collection_source") {
    const row = collectionStore
      .read()
      .collections.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    if (row && !row.patientId) recordName = row.purposeText;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }
  if (navigation.family === "claim_source") {
    const row = claimSourceStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.sourceReference;
  }
  if (navigation.family === "funding_work") {
    const row = fundingCaseStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    recordName = row?.purpose;
  }
  if (navigation.family === "refund_source") {
    const row = refundSourceStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    patientId = row?.patientId;
    if (row && !row.patientId)
      recordName =
        row.sourceReference ??
        refundRequestKindOptions.find((o) => o.value === row.requestKind)
          ?.label;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }
  if (navigation.family === "period_review") {
    const row = periodReviewsFor(periodReviewStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.versions.at(-1)?.title;
    permitsNoPatientLink = Boolean(row?.versions.length);
  }
  if (navigation.family === "settlement_source") {
    const row = settlementStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row?.sourceBatchReference;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "payable_source") {
    const row = payableSourceStore
      .read()
      .rows.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row?.counterpartyName;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "supplier_return") {
    const row = supplierReturnStore
      .read()
      .returns.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row?.requestedDestination;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "purchase_receipt") {
    const row = goodsReceiptStore
      .read()
      .deliveries.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row?.deliveredDescription;
    permitsNoPatientLink = Boolean(row);
  }
  if (
    navigation.family === "purchase_order" ||
    navigation.family === "purchase_order_version"
  ) {
    const row = purchaseOrderStore
      .read()
      .orders.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const supplied = navigation.parameters.version;
    const version =
      supplied && Number.isSafeInteger(Number(supplied))
        ? row?.versions.find((v) => v.version === Number(supplied))
        : navigation.family === "purchase_order"
          ? row?.versions.at(-1)
          : undefined;
    recordName = version
      ? `${version.supplierName}${navigation.family === "purchase_order_version" ? ` · Version ${version.version}` : ""}`
      : undefined;
    permitsNoPatientLink = Boolean(version);
  }
  if (navigation.family === "purchase_request") {
    const row = purchaseRequestStore
      .read()
      .requests.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row
      ? `${purchaseRequestLabel(row)} · ${row.destinationText}`
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "stock_count") {
    const row = stockCountStore
      .read()
      .counts.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const holding = row
      ? stockStore
          .read()
          .holdings.find(
            (r) => r.publicId === row.holdingId && inLocalScope(r, context),
          )
      : undefined;
    recordName = row
      ? `${holding?.productDescription ?? "Source Count"} · ${row.countedQuantity} ${row.countedUnit}`
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "stock_holding") {
    const row = stockStore
      .read()
      .holdings.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    recordName = row
      ? `${row.productDescription} · ${row.locationText}`
      : undefined;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "lab_referral") {
    const row = labReferralsFor(labReferralStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const request = row
      ? laboratoryStore
          .read()
          .requests.find(
            (r) =>
              r.publicId === row.requestId && labRequestInScope(r, context),
          )
      : undefined;
    if (row && request) {
      recordName = row.title;
      patientId =
        request.subject.basis === "local_patient"
          ? request.subject.patientId
          : undefined;
      permitsNoPatientLink = request.subject.basis === "source_only";
    }
  }
  if (
    navigation.family === "imaging_study" ||
    navigation.family === "imaging_report"
  ) {
    const state = imagingStore.read();
    const report =
      navigation.family === "imaging_report"
        ? state.reports.find(
            (r) =>
              r.publicId === navigation.recordId && inLocalScope(r, context),
          )
        : undefined;
    const study = state.studies.find(
      (r) =>
        r.publicId ===
          (navigation.family === "imaging_study"
            ? navigation.recordId
            : report?.studyId) && inLocalScope(r, context),
    );
    const request = study
      ? state.requests.find(
          (r) => r.publicId === study.requestId && imagingInScope(r, context),
        )
      : undefined;
    if (study && request && (navigation.family === "imaging_study" || report)) {
      recordName = report?.title ?? study.examination;
      patientId =
        request.subject.basis === "local_patient"
          ? request.subject.patientId
          : undefined;
      permitsNoPatientLink = request.subject.basis === "source_only";
    }
  }
  if (navigation.family === "imaging_request") {
    const request = imagingStore
      .read()
      .requests.find(
        (r) => r.publicId === navigation.recordId && imagingInScope(r, context),
      );
    if (request) {
      recordName = imagingSubjectLabel(request, context);
      patientId =
        request.subject.basis === "local_patient"
          ? request.subject.patientId
          : undefined;
      permitsNoPatientLink = request.subject.basis === "source_only";
    }
  }
  if (navigation.family === "lab_report") {
    const report = labReportStore
      .read()
      .reports.find(
        (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
      );
    const request = report
      ? laboratoryStore
          .read()
          .requests.find(
            (r) =>
              r.publicId === report.requestId && labRequestInScope(r, context),
          )
      : undefined;
    if (report && request) {
      patientId =
        request.subject.basis === "local_patient"
          ? request.subject.patientId
          : undefined;
      recordName = report.versions.at(-1)?.title;
      permitsNoPatientLink = request.subject.basis === "source_only";
    }
  }
  if (navigation.family === "lab_specimen") {
    const state = laboratoryStore.read();
    const specimen = state.specimens.find(
      (r) => r.publicId === navigation.recordId && inLocalScope(r, context),
    );
    const request = specimen
      ? state.requests.find(
          (r) =>
            r.publicId === specimen.requestId && labRequestInScope(r, context),
        )
      : undefined;
    if (specimen && request) {
      patientId =
        request.subject.basis === "local_patient"
          ? request.subject.patientId
          : undefined;
      recordName = specimen.labelText;
      permitsNoPatientLink = request.subject.basis === "source_only";
    }
  }
  if (navigation.family === "lab_request") {
    const row = laboratoryStore
      .read()
      .requests.find(
        (r) =>
          r.publicId === navigation.recordId && labRequestInScope(r, context),
      );
    if (row) {
      patientId =
        row.subject.basis === "local_patient"
          ? row.subject.patientId
          : undefined;
      recordName = labSubjectLabel(row, context);
      permitsNoPatientLink = row.subject.basis === "source_only";
    }
  }
  if (navigation.family === "transport") {
    const row = transportFor(transportStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    patientId = row?.patientId;
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }
  if (navigation.family === "home_request") {
    const row = homeRequestsFor(homeRequestStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    patientId = row?.patientId;
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row && !row.patientId);
  }
  if (navigation.family === "home_arrangement") {
    const row = homeArrangementsFor(homeArrangementStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const request = row
      ? homeRequestsFor(homeRequestStore.read(), context).find(
          (r) => r.publicId === row.requestId,
        )
      : undefined;
    const version = request ? row?.versions.at(-1) : undefined;
    patientId = version?.patientId;
    recordName = version?.title;
    permitsNoPatientLink = Boolean(version && !version.patientId);
  }
  if (navigation.family === "home_service") {
    const row = homeServicesFor(homeServiceStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    const version = row?.versions.at(-1);
    patientId = version?.patientId;
    recordName = version?.title;
    permitsNoPatientLink = Boolean(version && !version.patientId);
  }
  if (navigation.family === "home_handover") {
    const row = homeHandoversFor(homeHandoverStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }
  if (navigation.family === "home_equipment") {
    const row = homeEquipmentFor(homeEquipmentStore.read(), context).find(
      (r) => r.publicId === navigation.recordId,
    );
    recordName = row?.title;
    permitsNoPatientLink = Boolean(row);
  }
  if (!patientId && !permitsNoPatientLink) return null;
  const patient = patientId
    ? patientRepository.get(context, patientId)
    : undefined;
  if (patientId && !patient) return null;
  const name =
    recordName ?? (patient ? patientDisplayName(patient) : undefined);
  if (!name) return null;
  return {
    ...navigation,
    name,
    sectionTitle,
    headerTitle: [navigation.directory?.title, name, sectionTitle]
      .filter(Boolean)
      .join(" > "),
  };
}
