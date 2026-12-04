"use client";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { financeStore } from "../finance/local-repository";
import { collectionStore } from "../finance/collection-repository";
import { claimSourceStore } from "../finance/claim-source-repository";
import { refundSourceStore } from "../finance/refund-source-repository";
import { payableSourceStore } from "../finance/payable-source-repository";
import { settlementStore } from "../finance/settlement-repository";
import { stockStore } from "../stock/local-repository";
import {
  followUpStore,
  canReadFollowUp,
} from "../clinical/follow-up-repository";
import {
  conversationStore,
  canReadConversation,
} from "../coordination/local-repository";
/** Shared subscriptions only; metric and readable-population rules remain in their existing projection owners. Call inside the authorised report/widget. */
export function useFlowReportSources() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    patients = patientStore.useValue(),
    scheduling = schedulingStore.useValue(),
    clinical = clinicalStore.useValue();
  return {
    context,
    w,
    sources: {
      patients: patients.patients,
      appointments: scheduling.appointments,
      attendances: scheduling.attendances,
      consultations: clinical.consultations,
    },
  };
}
export function useFinancialReportSources() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    patients = patientStore.useValue(),
    hospital = hospitalStore.useValue(),
    finance = financeStore.useValue(),
    collections = collectionStore.useValue(),
    claims = claimSourceStore.useValue(),
    refunds = refundSourceStore.useValue(),
    obligations = payableSourceStore.useValue(),
    settlements = settlementStore.useValue();
  return {
    context,
    w,
    sources: {
      patients: patients.patients,
      stays: hospital.cases,
      summaries: finance.records,
      collections: collections.collections,
      claims: claims.rows,
      refunds: refunds.rows,
      obligations: obligations.rows,
      settlements: settlements.rows,
    },
  };
}
export function useResourceReportSources() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    stock = stockStore.useValue();
  return { context, w, stock };
}
export function useWorkReportSources() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    patients = patientStore.useValue(),
    followup = followUpStore.useValue(),
    conversations = conversationStore.useValue();
  return {
    context,
    w,
    sources: {
      patients: patients.patients,
      followups: followup.items.filter((row) => canReadFollowUp(row, context)),
      conversations: conversations.conversations.filter((row) =>
        canReadConversation(row, context),
      ),
    },
  };
}
