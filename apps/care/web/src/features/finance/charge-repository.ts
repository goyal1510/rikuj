"use client";
import {
  chargeInputSchema,
  type ChargeInput,
  type ChargeView,
  type ChargeVersion,
} from "@rikuj/care-contracts/billing-preparation-view";
import { appendVersion } from "@rikuj/values/version-history";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
type State = {
  version: 1;
  next: number;
  charges: ChargeView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, charges: [], receipts: {} };
export const chargeStore = createBrowserStore(
  "rikuj.local.charge-drafts.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.charges) &&
      state.receipts
      ? state
      : initial;
  },
);
export function chargeReviewContext(row: ChargeView) {
  const current = row.versions.at(-1)!;
  const work = performedWorkStore
    .read()
    .records.find(
      (work) =>
        work.publicId === current.data.workId &&
        work.organizationId === row.organizationId &&
        work.facilityId === row.facilityId,
    );
  const notes: string[] = [];
  if (!work || work.versions.at(-1)?.version !== current.data.workVersion)
    notes.push("Work Has A Newer Or Unavailable Source Version");
  if (current.data.lineAmount === undefined)
    notes.push("Pricing Not Established");
  const overlaps = chargeStore
    .read()
    .charges.filter(
      (other) =>
        other.publicId !== row.publicId &&
        other.organizationId === row.organizationId &&
        other.facilityId === row.facilityId &&
        other.versions.at(-1)?.data.workId === current.data.workId,
    );
  if (overlaps.length)
    notes.push("Other Charge Drafts Reference This Work; Review For Overlap");
  return notes;
}
export function getCharge(publicId: string, context: LocalActionContext) {
  const row = chargeStore
    .read()
    .charges.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row || !patientRepository.get(context, row.patientId))
    throw new Error("Charge Draft Not Available In This Workspace");
  return row;
}
export const chargeRepository = {
  save(
    input: ChargeInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    basis = 0,
  ) {
    assertLocalDuty(context, "finance");
    const data = chargeInputSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = chargeStore.read();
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
        throw new Error("Save Reference Was Used For Different Charge Details");
      return getCharge(prior.publicId, context);
    }
    if (!patientRepository.get(context, data.patientId))
      throw new Error("Patient Not Available In This Workspace");
    const work = performedWorkStore
      .read()
      .records.find(
        (work) =>
          work.publicId === data.workId &&
          work.patientId === data.patientId &&
          inLocalScope(work, context),
      );
    const version = work?.versions.at(-1);
    if (!version || version.version !== data.workVersion)
      throw new Error("Choose The Exact Current Source Work Version");
    if (
      version.data.completion !== "complete" &&
      version.data.completion !== "partial"
    )
      throw new Error(
        "This Service Charge Draft Needs Recorded Complete Or Partial Work; Other Charge Types Remain Separate",
      );
    const existing = publicId ? getCharge(publicId, context) : undefined;
    if (existing && existing.patientId !== data.patientId)
      throw new Error("A Charge Cannot Be Moved To Another Patient");
    if ((existing?.versions.at(-1)?.version ?? 0) !== basis)
      throw new Error("Charge Changed; Reload Before Saving");
    if (existing && !data.changeReason)
      throw new Error("Record Why This Charge Draft Changes");
    const next: ChargeVersion = {
      version: basis + 1,
      data,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const row: ChargeView = {
      publicId:
        existing?.publicId ??
        `${context.organizationId === "savera" ? "SVR" : "RVB"}-CHG-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      patientId: data.patientId,
      versions: appendVersion(existing?.versions ?? [], basis, next),
    };
    chargeStore.write({
      ...state,
      next: state.next + (existing ? 0 : 1),
      charges: existing
        ? state.charges.map((item) =>
            item.publicId === row.publicId ? row : item,
          )
        : [...state.charges, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
};
