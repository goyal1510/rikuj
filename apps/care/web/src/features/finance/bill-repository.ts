"use client";
import {
  billDraftSchema,
  type BillDraftInput,
  type BillDraftView,
  type BillDraftVersion,
} from "@rikuj/care-contracts/billing-preparation-view";
import {
  appendVersion,
  recordLatestVersionFact,
} from "@rikuj/values/version-history";
import { addDecimalAmounts } from "@rikuj/values/decimal";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { getCharge, chargeReviewContext } from "./charge-repository";
type State = {
  version: 1;
  next: number;
  bills: BillDraftView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, bills: [], receipts: {} };
export const billDraftStore = createBrowserStore(
  "rikuj.local.bill-drafts.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.bills) && state.receipts
      ? state
      : initial;
  },
);
export function getBillDraft(publicId: string, context: LocalActionContext) {
  const row = billDraftStore
    .read()
    .bills.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!row || !patientRepository.get(context, row.patientId))
    throw new Error("Bill Draft Not Available In This Workspace");
  return row;
}
export function billDraftTotal(version: BillDraftVersion) {
  if (
    version.lines.some(
      (line) =>
        line.lineAmount === undefined ||
        line.currency !== version.data.currency,
    )
  )
    return undefined;
  try {
    return version.lines.reduce(
      (amount, line) => addDecimalAmounts(amount, line.lineAmount!),
      "0",
    );
  } catch {
    return undefined;
  }
}
/** Human source labels for presentation; stored review facts retain exact identifiers. */
export function billReviewLabels(row: BillDraftView, notes: readonly string[]) {
  return notes.map((note) =>
    row.versions
      .at(-1)!
      .lines.reduce(
        (text, line) =>
          text.replaceAll(`${line.chargeId}:`, `${line.description}:`),
        note,
      ),
  );
}
export function billDraftReview(
  row: BillDraftView,
  context: LocalActionContext,
) {
  const version = row.versions.at(-1)!;
  const notes: string[] = [];
  for (const line of version.lines) {
    let charge;
    try {
      charge = getCharge(line.chargeId, context);
    } catch {
      notes.push(`${line.chargeId}: Charge Source Unavailable`);
      continue;
    }
    const latest = charge.versions.at(-1)!;
    if (latest.version !== line.chargeVersion)
      notes.push(`${line.chargeId}: Charge Has A Newer Version`);
    for (const note of chargeReviewContext(charge))
      notes.push(`${line.chargeId}: ${note}`);
    if (line.currency !== version.data.currency)
      notes.push(`${line.chargeId}: Charge Currency Differs From This Draft`);
    if (
      billDraftStore
        .read()
        .bills.some(
          (other) =>
            other.publicId !== row.publicId &&
            inLocalScope(other, context) &&
            other.versions.some(
              (version) =>
                version.frozen &&
                version.lines.some((item) => item.chargeId === line.chargeId),
            ),
        )
    )
      notes.push(
        `${line.chargeId}: Already Included In Another Frozen Review Draft`,
      );
  }
  if (billDraftTotal(version) === undefined)
    notes.push("Selected Charge Amounts Do Not Establish An Exact Draft Total");
  return [...new Set(notes)];
}
export const billDraftRepository = {
  save(
    input: BillDraftInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    basis = 0,
  ) {
    assertLocalDuty(context, "finance");
    const data = billDraftSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = billDraftStore.read();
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
          "Save Reference Was Used For Different Bill Draft Details",
        );
      return getBillDraft(prior.publicId, context);
    }
    if (!patientRepository.get(context, data.patientId))
      throw new Error("Patient Not Available In This Workspace");
    const existing = publicId ? getBillDraft(publicId, context) : undefined;
    if (existing && existing.patientId !== data.patientId)
      throw new Error("A Bill Draft Cannot Be Moved To Another Patient");
    if ((existing?.versions.at(-1)?.version ?? 0) !== basis)
      throw new Error("Bill Draft Changed; Reload Before Saving");
    if (existing && !data.changeReason)
      throw new Error("Record Why This Bill Draft Changes");
    const seen = new Set<string>();
    const lines = data.chargeLinks.map((link) => {
      if (seen.has(link.chargeId))
        throw new Error("Select Each Charge Only Once In This Draft");
      seen.add(link.chargeId);
      const charge = getCharge(link.chargeId, context);
      if (charge.patientId !== data.patientId)
        throw new Error("Charge Does Not Belong To This Patient");
      const version = charge.versions.find(
        (row) => row.version === link.chargeVersion,
      );
      if (!version) throw new Error("Charge Version Not Available");
      return {
        chargeId: charge.publicId,
        chargeVersion: version.version,
        description: version.data.description,
        lineAmount: version.data.lineAmount,
        currency: version.data.currency,
        workId: version.data.workId,
        workVersion: version.data.workVersion,
        amountBasis: version.data.amountBasis,
        workAssociationBasis: version.data.workAssociationBasis,
      };
    });
    const next: BillDraftVersion = {
      version: basis + 1,
      data,
      lines,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const row: BillDraftView = {
      publicId:
        existing?.publicId ??
        `${context.organizationId === "savera" ? "SVR" : "RVB"}-BDR-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      patientId: data.patientId,
      versions: appendVersion(existing?.versions ?? [], basis, next),
    };
    billDraftStore.write({
      ...state,
      next: state.next + (existing ? 0 : 1),
      bills: existing
        ? state.bills.map((item) =>
            item.publicId === row.publicId ? row : item,
          )
        : [...state.bills, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  freeze(
    publicId: string,
    version: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "finance");
    if (!key) throw new Error("A Save Reference Is Required");
    const state = billDraftStore.read();
    const signature = JSON.stringify({
      action: "freeze_review",
      publicId,
      version,
      context,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature)
        throw new Error("Save Reference Was Used For A Different Draft Review");
      return getBillDraft(prior.publicId, context);
    }
    const row = getBillDraft(publicId, context);
    if (row.versions.at(-1)?.version !== version)
      throw new Error("Bill Draft Changed; Review The Exact Latest Version");
    const notes = billDraftReview(row, context);
    if (notes.length) throw new Error(notes.join(" · "));
    const saved = {
      ...row,
      versions: recordLatestVersionFact(row.versions, version, "frozen", {
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      }),
    };
    billDraftStore.write({
      ...state,
      bills: state.bills.map((item) =>
        item.publicId === publicId ? saved : item,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
