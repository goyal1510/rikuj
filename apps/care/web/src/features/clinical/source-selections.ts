"use client";
import type {
  ClinicalPlanItemSelection,
  ClinicalWorkSelection,
} from "@rikuj/care-contracts/clinical-source-view";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { planStore } from "./plan-repository";
import { performedWorkStore } from "./performed-work-repository";
/** Local source selection only. Each consuming owner supplies and checks its actual fixture duty. */
export function localPlanItemSelections(
  patientId: string,
  context: LocalActionContext,
  ownerDuty: string,
): ClinicalPlanItemSelection[] {
  assertLocalDuty(context, ownerDuty);
  if (!patientRepository.get(context, patientId)) return [];
  return planStore
    .read()
    .plans.filter((p) => p.patientId === patientId && inLocalScope(p, context))
    .flatMap((p) =>
      p.versions.flatMap((v) =>
        v.items.map((i) => ({
          key: i.versionId,
          planId: p.publicId,
          planVersion: v.version,
          itemVersionId: i.versionId,
          name: i.name,
          targetText: i.targetText,
          title: v.title,
          recordedAt: v.recordedAt,
          recordedBy: v.recordedBy,
        })),
      ),
    );
}
export function localClinicalWorkSelections(
  patientId: string,
  context: LocalActionContext,
  ownerDuty: string,
): ClinicalWorkSelection[] {
  assertLocalDuty(context, ownerDuty);
  if (!patientRepository.get(context, patientId)) return [];
  return performedWorkStore
    .read()
    .records.filter(
      (w) => w.patientId === patientId && inLocalScope(w, context),
    )
    .flatMap((w) =>
      w.versions.map((v) => ({
        key: w.publicId + "/" + v.version,
        workId: w.publicId,
        version: v.version,
        data: structuredClone(v.data),
        recordedAt: v.recordedAt,
        recordedBy: v.recordedBy,
      })),
    );
}
