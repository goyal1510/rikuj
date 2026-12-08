"use client";
import { helpRequestStore } from "../personal/help-request-repository";
import { bloodRequestStore } from "../blood-service/local-repository";
import { followUpStore } from "../clinical/follow-up-repository";
import { clinicalStore } from "../clinical/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { planStore } from "../clinical/plan-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import {
  connectionStore,
  deliveryCaseStore,
} from "../configuration/connection-repository";
import { presentationStore } from "../configuration/presentation-repository";
import { stewardshipStore } from "../configuration/stewardship-repository";
import { conversationStore } from "../coordination/local-repository";
import { referralStore } from "../coordination/referral-repository";
import { transportStore } from "../coordination/transport-repository";
import { criticalCareStore } from "../critical-care/local-repository";
import { diagnosticsStore } from "../diagnostics/local-repository";
import { dialysisStore } from "../dialysis/local-repository";
import { directoryStore } from "../directories/local-repository";
import { correctionStore } from "../documents/correction-repository";
import { disclosureStore } from "../documents/disclosure-repository";
import { documentStore } from "../documents/local-repository";
import { emergencyStore } from "../emergency/local-repository";
import { billDraftStore } from "../finance/bill-repository";
import { chargeStore } from "../finance/charge-repository";
import { claimSourceStore } from "../finance/claim-source-repository";
import { collectionStore } from "../finance/collection-repository";
import { estimateStore } from "../finance/estimate-repository";
import { fundingCaseStore } from "../finance/funding-case-repository";
import { fundingIntakeStore } from "../finance/funding-intake-repository";
import { financeStore } from "../finance/local-repository";
import { payableSourceStore } from "../finance/payable-source-repository";
import { periodReviewStore } from "../finance/period-repository";
import { refundSourceStore } from "../finance/refund-source-repository";
import { settlementStore } from "../finance/settlement-repository";
import { homeArrangementStore } from "../home-services/arrangement-repository";
import { homeEquipmentStore } from "../home-services/equipment-repository";
import { homeHandoverStore } from "../home-services/handover-repository";
import { homeRequestStore } from "../home-services/request-repository";
import { homeServiceStore } from "../home-services/service-repository";
import { hospitalStore } from "../hospital/local-repository";
import { imagingStore } from "../imaging/local-repository";
import { laboratoryStore } from "../laboratory/local-repository";
import { labReferralStore } from "../laboratory/referral-repository";
import { labReportStore } from "../laboratory/report-repository";
import { maternityStore } from "../maternity/local-repository";
import { mortuaryStore } from "../mortuary/local-repository";
import { patientStore } from "../patients/local-repository";
import { referenceStore } from "../patients/reference-repository";
import { registrationReviewStore } from "../patients/registration-review-repository";
import { assignmentStore } from "../people/assignment-repository";
import { workforceAttendanceStore } from "../people/attendance-repository";
import { engagementStore } from "../people/engagement-repository";
import { payrollStore } from "../people/payroll-repository";
import { inboxReadStore } from "../personal/inbox-repository";
import { personalPreferencesStore } from "../personal/preferences-repository";
import { fulfilmentStore } from "../pharmacy/fulfilment-repository";
import { pharmacyStore } from "../pharmacy/local-repository";
import { supplyReturnStore } from "../pharmacy/return-repository";
import { supplyStore } from "../pharmacy/supply-repository";
import { purchaseOrderStore } from "../purchasing/order-repository";
import { goodsReceiptStore } from "../purchasing/receipt-repository";
import { purchaseRequestStore } from "../purchasing/request-repository";
import { supplierReturnStore } from "../purchasing/supplier-return-repository";
import { savedReportStore } from "../reports/saved-view-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { appointmentRequestStore } from "../scheduling/request-repository";
import { calendarStore } from "../setup/calendar-repository";
import { setupStore } from "../setup/local-repository";
import { tariffStore } from "../setup/tariff-repository";
import { stockCountStore } from "../stock/count-repository";
import { stockStore } from "../stock/local-repository";
import { supportCaseStore } from "../support/case-repository";
import { dietaryStore } from "../support/dietary-repository";
import { equipmentStore } from "../support/equipment-repository";
import { facilityWorkStore } from "../support/facility-work-repository";
import { linenStore } from "../support/linen-repository";
import { packHandoffStore } from "../support/pack-handoff-repository";
import {
  sterileCycleStore,
  packDispositionStore,
} from "../support/sterile-processing-repository";
import {
  sterileSetStore,
  sterilePackStore,
} from "../support/sterile-supply-repository";
import { wasteStore } from "../support/waste-repository";
import { theatreStore } from "../theatre/local-repository";

export const reviewStores = {
  deliveryCaseStore,
  sterilePackStore,
  packDispositionStore,
  bloodRequestStore,
  followUpStore,
  clinicalStore,
  performedWorkStore,
  planStore,
  prescriptionStore,
  connectionStore,
  presentationStore,
  stewardshipStore,
  conversationStore,
  referralStore,
  transportStore,
  criticalCareStore,
  diagnosticsStore,
  dialysisStore,
  directoryStore,
  correctionStore,
  disclosureStore,
  documentStore,
  emergencyStore,
  billDraftStore,
  chargeStore,
  claimSourceStore,
  collectionStore,
  estimateStore,
  fundingCaseStore,
  fundingIntakeStore,
  financeStore,
  payableSourceStore,
  periodReviewStore,
  refundSourceStore,
  settlementStore,
  homeArrangementStore,
  homeEquipmentStore,
  homeHandoverStore,
  homeRequestStore,
  homeServiceStore,
  hospitalStore,
  helpRequestStore,
  imagingStore,
  laboratoryStore,
  labReferralStore,
  labReportStore,
  maternityStore,
  mortuaryStore,
  patientStore,
  referenceStore,
  registrationReviewStore,
  assignmentStore,
  workforceAttendanceStore,
  engagementStore,
  payrollStore,
  inboxReadStore,
  personalPreferencesStore,
  fulfilmentStore,
  pharmacyStore,
  supplyReturnStore,
  supplyStore,
  purchaseOrderStore,
  goodsReceiptStore,
  purchaseRequestStore,
  supplierReturnStore,
  savedReportStore,
  schedulingStore,
  appointmentRequestStore,
  calendarStore,
  setupStore,
  tariffStore,
  stockCountStore,
  stockStore,
  supportCaseStore,
  dietaryStore,
  equipmentStore,
  facilityWorkStore,
  linenStore,
  packHandoffStore,
  sterileCycleStore,
  sterileSetStore,
  wasteStore,
  theatreStore,
};
