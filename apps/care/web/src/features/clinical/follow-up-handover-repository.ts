"use client";
import {
  followUpHandoverSchema,
  pendingFollowUpHandover,
  type FollowUpView,
  type FollowUpHandoverResult,
} from "@rikuj/care-contracts/follow-up-view";
import { profiles, displayCapabilities } from "../../config/workspace";
import {
  assertLocalContext,
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { followUpStore, canReadFollowUp } from "./follow-up-repository";

type State = ReturnType<typeof followUpStore.read>;
function reasonText(value: string) {
  const text = value.trim();
  if (!text || text.length > 5000)
    throw new Error("Record A Reason Within 5000 Characters");
  return text;
}
function replay(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const state = followUpStore.read(),
    receipt = state.receipts[key];
  if (!receipt) return;
  if (receipt.signature !== signature || !receipt.handoverResult)
    throw new Error("Save Reference Was Used For Different Handover Details");
  const row = state.items.find(
    (item) => item.publicId === receipt.publicId && inLocalScope(item, context),
  );
  if (!row || !patientRepository.get(context, row.patientId))
    throw new Error("Handover Receipt Is Not Available In This Workspace");
  // A receiver may have lost current-work visibility after declining. Replay
  // returns only their original acknowledgement, never the current work body.
  return { ...receipt.handoverResult };
}
function load(
  publicId: string,
  expectedRevision: number,
  context: LocalActionContext,
) {
  const state = followUpStore.read();
  const row = state.items.find(
    (item) => item.publicId === publicId && canReadFollowUp(item, context),
  );
  if (!row) throw new Error("Follow-Up Not Available In This Workspace");
  if (row.revision !== expectedRevision)
    throw new Error("Follow-Up Changed; Load The Current Work Before Saving");
  return { state, row };
}
function save(
  state: State,
  original: FollowUpView,
  saved: FollowUpView,
  key: string,
  signature: string,
  number: number,
  outcome: FollowUpHandoverResult["outcome"],
) {
  const result = {
    publicId: saved.publicId,
    revision: saved.revision,
    number,
    outcome,
  };
  followUpStore.write({
    ...state,
    items: state.items.map((row) => (row === original ? saved : row)),
    receipts: {
      ...state.receipts,
      [key]: { signature, publicId: saved.publicId, handoverResult: result },
    },
  });
  return result;
}

export const followUpHandoverRepository = {
  propose(
    publicId: string,
    expectedRevision: number,
    input: { receiverId: string; reason: string },
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = followUpHandoverSchema.parse(input);
    const signature = JSON.stringify({
      action: "handover_propose",
      publicId,
      expectedRevision,
      data,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const { state, row } = load(publicId, expectedRevision, context);
    if (["resolved", "cancelled"].includes(row.state))
      throw new Error("Closed Work Cannot Be Handed Over");
    if (pendingFollowUpHandover(row))
      throw new Error("Resolve Or Withdraw The Existing Handover First");
    const receiver = profiles.find((profile) => profile.id === data.receiverId);
    if (
      !receiver ||
      !(receiver.facilities as readonly string[]).includes(
        context.facilityId,
      ) ||
      !displayCapabilities(receiver.id).has("care.task.accept")
    )
      throw new Error("Choose A Task Receiver Assigned To This Site");
    if (receiver.id === row.ownerId)
      throw new Error("Choose A Receiver Different From The Current Owner");
    const at = new Date().toISOString(),
      number = (row.handovers?.length ?? 0) + 1;
    const saved: FollowUpView = {
      ...row,
      revision: row.revision + 1,
      handovers: [
        ...(row.handovers ?? []),
        {
          number,
          proposedRevision: row.revision + 1,
          fromOwnerId: row.ownerId,
          fromState: row.state,
          receiverId: receiver.id,
          reason: data.reason,
          proposedBy: context.actorId,
          proposedAt: at,
          state: "pending",
        },
      ],
      events: [
        ...row.events,
        {
          kind: "handover_proposed",
          actorId: context.actorId,
          at,
          note: data.reason,
        },
      ],
    };
    return save(state, row, saved, key, signature, number, "pending");
  },
  respond(
    publicId: string,
    expectedRevision: number,
    proposalNumber: number,
    decision: "accept" | "decline",
    reason: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    if (!displayCapabilities(context.actorId).has("care.task.accept"))
      throw new Error("Handover Response Is Not Available");
    if (!["accept", "decline"].includes(decision))
      throw new Error("Choose A Supported Handover Response");
    const text = decision === "decline" ? reasonText(reason) : reason.trim();
    if (text.length > 5000)
      throw new Error("Keep The Response Within 5000 Characters");
    const signature = JSON.stringify({
      action: "handover_response",
      publicId,
      expectedRevision,
      proposalNumber,
      decision,
      text,
      context,
    });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const { state, row } = load(publicId, expectedRevision, context),
      proposal = pendingFollowUpHandover(row);
    if (
      !proposal ||
      proposal.number !== proposalNumber ||
      proposal.receiverId !== context.actorId
    )
      throw new Error(
        "Only The Named Receiver Can Respond To This Pending Handover",
      );
    if (
      decision === "accept" &&
      (row.revision !== proposal.proposedRevision ||
        row.ownerId !== proposal.fromOwnerId ||
        ["resolved", "cancelled"].includes(row.state))
    )
      throw new Error(
        "Work Changed Since This Handover; Ask The Lead To Propose Again",
      );
    const at = new Date().toISOString(),
      outcome = decision === "accept" ? "accepted" : "declined";
    const note = text || "Handover Accepted By The Named Receiver";
    const saved: FollowUpView = {
      ...row,
      ownerId: decision === "accept" ? context.actorId : row.ownerId,
      state: decision === "accept" ? "accepted" : row.state,
      revision: row.revision + 1,
      handovers: row.handovers!.map((item) =>
        item.number === proposal.number
          ? {
              ...item,
              state: outcome,
              decidedAt: at,
              decidedBy: context.actorId,
              decisionReason: note,
            }
          : item,
      ),
      events: [
        ...row.events,
        {
          kind:
            decision === "accept" ? "handover_accepted" : "handover_declined",
          at,
          actorId: context.actorId,
          note,
        },
      ],
    };
    return save(state, row, saved, key, signature, proposal.number, outcome);
  },
  withdraw(
    publicId: string,
    expectedRevision: number,
    proposalNumber: number,
    reason: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const text = reasonText(reason),
      signature = JSON.stringify({
        action: "handover_withdraw",
        publicId,
        expectedRevision,
        proposalNumber,
        text,
        context,
      });
    const prior = replay(key, signature, context);
    if (prior) return prior;
    const { state, row } = load(publicId, expectedRevision, context),
      proposal = pendingFollowUpHandover(row);
    if (
      !proposal ||
      proposal.number !== proposalNumber ||
      proposal.proposedBy !== context.actorId
    )
      throw new Error(
        "Only The Proposing Lead Can Withdraw This Pending Handover",
      );
    const at = new Date().toISOString();
    const saved: FollowUpView = {
      ...row,
      revision: row.revision + 1,
      handovers: row.handovers!.map((item) =>
        item.number === proposal.number
          ? {
              ...item,
              state: "withdrawn",
              decidedBy: context.actorId,
              decidedAt: at,
              decisionReason: text,
            }
          : item,
      ),
      events: [
        ...row.events,
        {
          kind: "handover_withdrawn",
          at,
          actorId: context.actorId,
          note: text,
        },
      ],
    };
    return save(
      state,
      row,
      saved,
      key,
      signature,
      proposal.number,
      "withdrawn",
    );
  },
};
