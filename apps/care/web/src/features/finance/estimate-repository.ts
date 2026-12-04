"use client";
import {
  estimateInputSchema,
  type EstimateInput,
  type EstimateView,
  type EstimateVersion,
} from "@rikuj/care-contracts/billing-preparation-view";
import { addDecimalAmounts } from "@rikuj/values/decimal";
import { appendVersion } from "@rikuj/values/version-history";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { planStore } from "../clinical/plan-repository";
type State = {
  version: 1;
  next: number;
  estimates: EstimateView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, estimates: [], receipts: {} };
export const estimateStore = createBrowserStore(
  "rikuj.local.estimates.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.estimates) &&
      state.receipts
      ? state
      : initial;
  },
);
export function estimateLineTotal(version: EstimateVersion) {
  if (version.data.items.some((item) => item.lineAmount === undefined))
    return undefined;
  try {
    return version.data.items.reduce(
      (total, item) => addDecimalAmounts(total, item.lineAmount!),
      "0",
    );
  } catch {
    return undefined;
  }
}
export function getEstimate(publicId: string, context: LocalActionContext) {
  const row = estimateStore
    .read()
    .estimates.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row || !patientRepository.get(context, row.patientId))
    throw new Error("Estimate Not Available In This Workspace");
  return row;
}
export const estimateRepository = {
  save(
    input: EstimateInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    basis = 0,
  ) {
    assertLocalDuty(context, "finance");
    const data = estimateInputSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = estimateStore.read();
    const signature = JSON.stringify({
      action: "save",
      data,
      context,
      publicId,
      basis,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error(
          "Save Reference Was Used For Different Estimate Details",
        );
      return getEstimate(prior.publicId, context);
    }
    if (!patientRepository.get(context, data.patientId))
      throw new Error("Patient Not Available In This Workspace");
    const existing = publicId ? getEstimate(publicId, context) : undefined;
    const latest = existing?.versions.at(-1);
    if (existing?.patientId && existing.patientId !== data.patientId)
      throw new Error("An Estimate Cannot Be Moved To Another Patient");
    if ((latest?.version ?? 0) !== basis)
      throw new Error("Estimate Changed; Reload Before Saving");
    if (existing && !data.changeReason)
      throw new Error("Record Why This Estimate Changes");
    let next = state.next;
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const ref = (kind: string) =>
      `${prefix}-${kind}-${String(next++).padStart(8, "0")}`;
    const seen = new Set<string>();
    const items = data.items.map((item) => {
      if (
        item.lineId &&
        !latest?.data.items.some((line) => line.lineId === item.lineId)
      )
        throw new Error("Estimate Line Does Not Belong To The Prior Version");
      if (item.lineId && seen.has(item.lineId))
        throw new Error("Estimate Lines Must Be Distinct");
      const lineId = item.lineId ?? ref("ELN");
      seen.add(lineId);
      const links = new Set<string>();
      for (const link of item.planLinks) {
        const plan = planStore
          .read()
          .plans.find(
            (plan) =>
              plan.publicId === link.planId &&
              plan.patientId === data.patientId &&
              inLocalScope(plan, context),
          );
        const version = plan?.versions.find(
          (version) => version.version === link.planVersion,
        );
        if (
          !version?.items.some((item) => item.versionId === link.itemVersionId)
        )
          throw new Error(
            "Planned Item Does Not Belong To This Patient And Exact Version",
          );
        const pair = `${link.planId}:${link.planVersion}:${link.itemVersionId}`;
        if (links.has(pair))
          throw new Error("Planned Item Is Linked Twice To This Estimate Line");
        links.add(pair);
      }
      return { ...item, lineId };
    });
    const version: EstimateVersion = {
      version: basis + 1,
      data: { ...data, items },
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const row: EstimateView = {
      publicId: existing?.publicId ?? ref("EST"),
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      patientId: data.patientId,
      versions: appendVersion(existing?.versions ?? [], basis, version),
    };
    estimateStore.write({
      ...state,
      next,
      estimates: existing
        ? state.estimates.map((item) =>
            item.publicId === row.publicId ? row : item,
          )
        : [...state.estimates, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
};
