"use client";
import {
  followUpInputSchema,
  type FollowUpInput,
  type FollowUpView,
  type FollowUpAction,
  type FollowUpState,
  type FollowUpHandoverResult,
  pendingFollowUpHandover,
} from "@rikuj/care-contracts/follow-up-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { followUpSources, followUpSourceKey } from "./follow-up-sources";
const initial: {
  version: 1;
  items: FollowUpView[];
  next: number;
  receipts: Record<
    string,
    {
      signature: string;
      publicId: string;
      handoverResult?: FollowUpHandoverResult;
    }
  >;
} = { version: 1, items: [], next: 1, receipts: {} };
export const followUpStore = createBrowserStore(
  "rikuj.local.follow-up.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 && Array.isArray(state.items) && state.receipts
      ? state
      : initial;
  },
);
export function canReadFollowUp(
  row: FollowUpView,
  context: LocalActionContext,
) {
  const profile = assertLocalContext(context);
  return (
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.patientId)) &&
    (row.createdBy === context.actorId ||
      row.ownerId === context.actorId ||
      pendingFollowUpHandover(row)?.receiverId === context.actorId ||
      (profile.capabilities as readonly string[]).includes("operations"))
  );
}
function replay(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const receipt = followUpStore.read().receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Follow-Up Details");
  const record = followUpStore
    .read()
    .items.find(
      (row) =>
        row.publicId === receipt.publicId && canReadFollowUp(row, context),
    );
  if (!record) throw new Error("Saved Follow-Up Not Available");
  return record;
}
export const followUpRepository = {
  open(input: FollowUpInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "clinical");
    if (context.actorId !== "doctor")
      throw new Error(
        "Clinical Follow-Up Proposals Require The Authoring Doctor",
      );
    const data = followUpInputSchema.parse(input);
    const signature = JSON.stringify({ action: "open", data, context });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const source = followUpSources(data.patientId, context).find(
      (row) => row.value === followUpSourceKey(data.source),
    );
    if (!source)
      throw new Error("Source Does Not Match This Patient And Workspace");
    const receiver = profiles.find((profile) => profile.id === data.ownerId);
    if (
      !receiver ||
      !(receiver.facilities as readonly string[]).includes(context.facilityId)
    )
      throw new Error("Choose A Receiver Assigned To This Site");
    const state = followUpStore.read();
    const at = new Date().toISOString();
    const record: FollowUpView = {
      ...data,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-FUP-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      createdBy: context.actorId,
      createdAt: at,
      sourceLabel: source.label,
      revision: 1,
      state: "proposed",
      events: [
        {
          kind: "proposed",
          at,
          actorId: context.actorId,
          note: data.reasonText,
        },
      ],
    };
    followUpStore.write({
      ...state,
      next: state.next + 1,
      items: [...state.items, record],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: record.publicId },
      },
    });
    return record;
  },
  record(
    publicId: string,
    expectedRevision: number,
    action: FollowUpAction,
    note: string,
    resolutionEvidence: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    if (
      ![
        "accepted",
        "in_progress",
        "resolved",
        "deferred",
        "cancelled",
        "reopened",
      ].includes(action)
    )
      throw new Error("Choose A Supported Follow-Up Action");
    const text = note.trim();
    const evidence = resolutionEvidence.trim();
    if (action !== "accepted" && !text)
      throw new Error("Record The Action Reason");
    if (action === "resolved" && !evidence)
      throw new Error("Record The Evidence Supporting Resolution");
    if (text.length > 5000 || evidence.length > 5000)
      throw new Error("Keep The Action Details Within 5000 Characters");
    const signature = JSON.stringify({
      publicId,
      expectedRevision,
      action,
      text,
      evidence,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const state = followUpStore.read();
    const record = state.items.find(
      (row) => row.publicId === publicId && canReadFollowUp(row, context),
    );
    if (!record) throw new Error("Follow-Up Not Available In This Workspace");
    if (record.revision !== expectedRevision)
      throw new Error(
        "Follow-Up Changed. Load The Current Record Before Saving",
      );
    const closed = record.state === "resolved" || record.state === "cancelled";
    if (action === "reopened") {
      if (record.createdBy !== context.actorId || !closed)
        throw new Error("Only The Requester Can Reopen A Closed Follow-Up");
    } else if (action === "cancelled") {
      if (record.createdBy !== context.actorId || closed)
        throw new Error("Only The Requester Can Cancel An Open Follow-Up");
    } else {
      if (record.ownerId !== context.actorId)
        throw new Error(
          "Only The Intended Receiver Can Accept Or Progress This Work",
        );
      if (closed) throw new Error("This Follow-Up Is Closed");
      if (action === "accepted" && record.state !== "proposed")
        throw new Error("This Work Is Not Awaiting Acceptance");
      if (action !== "accepted" && record.state === "proposed")
        throw new Error("Accept The Work Before Recording Progress");
    }
    const nextState: FollowUpState =
      action === "reopened" ? "proposed" : action;
    const updated: FollowUpView = {
      ...record,
      revision: record.revision + 1,
      state: nextState,
      events: [
        ...record.events,
        {
          kind: action,
          at: new Date().toISOString(),
          actorId: context.actorId,
          note:
            text ||
            (action === "accepted" ? "Accepted By The Intended Receiver" : ""),
          resolutionEvidence: action === "resolved" ? evidence : undefined,
        },
      ],
    };
    followUpStore.write({
      ...state,
      items: state.items.map((row) => (row === record ? updated : row)),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return updated;
  },
};
