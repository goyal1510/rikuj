"use client";
import {
  hospitalIntakeSchema,
  type HospitalIntakeInput,
} from "@rikuj/care-contracts/hospital-view";
import {
  assertLocalDuty,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { facilities } from "../../config/workspace";
import { hospitalStore } from "./local-repository";
export function recordHospitalIntake(
  input: HospitalIntakeInput,
  context: LocalActionContext,
  key: string,
) {
  assertLocalDuty(context, "hospital");
  const data = hospitalIntakeSchema.parse(input);
  if (
    !facilities.some(
      (facility) =>
        facility.id === context.facilityId &&
        facility.kind === "hospital" &&
        facility.organization === context.organizationId,
    )
  )
    throw new Error("Choose A Hospital Workspace");
  if (!patientRepository.get(context, data.patientId))
    throw new Error("Patient Not Found In This Workspace");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = hospitalStore.read(),
    signature = JSON.stringify({ data, context }),
    prior = state.cases.find((row) => row.intakeReceipt?.key === key);
  if (prior) {
    if (prior.intakeReceipt?.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    return prior;
  }
  const numbers = state.cases
      .map((row) => Number(row.publicId.split("-").at(-1)))
      .filter(Number.isSafeInteger),
    next = Math.max(0, ...numbers) + 1;
  if (!Number.isSafeInteger(next))
    throw new Error("Stay Reference Range Exceeded");
  const row = {
    publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-STY-${String(next).padStart(8, "0")}`,
    organizationId: context.organizationId,
    facilityId: context.facilityId,
    patientId: data.patientId,
    recommendation: {
      source: data.recommendationText,
      sourceName: data.sourceName,
      sourceTimingText: data.sourceTimingText,
      evidence: data.evidence,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    },
    intakeReceipt: { key, signature },
    bedAllocations: [],
    movements: [],
    nursingReceipts: [],
    summaries: [],
  };
  hospitalStore.write({ ...state, cases: [...state.cases, row] });
  return row;
}
