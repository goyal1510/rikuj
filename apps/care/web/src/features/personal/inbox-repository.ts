"use client";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { patientRepository } from "../patients/local-repository";
import type { ConversationView } from "@rikuj/care-contracts/conversation-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  type LocalActionContext,
} from "../local/action-context";
import {
  conversationStore,
  canReadConversation,
} from "../coordination/local-repository";
import {
  followUpStore,
  canReadFollowUp,
} from "../clinical/follow-up-repository";
import type { FollowUpView } from "@rikuj/care-contracts/follow-up-view";
import { pageRegistry } from "../../config/navigation";
type State = { version: 1; read: Record<string, true> };
const initial: State = { version: 1, read: {} };
export type InboxRow = {
  id: string;
  source: "request" | "followup";
  sourceId: string;
  requestId?: string;
  subject: string;
  patientName: string;
  messageId: string;
  kind:
    | "request"
    | "reply"
    | "closed"
    | "reopened"
    | "handover_proposed"
    | "handover_accepted"
    | "handover_declined"
    | "handover_withdrawn";
  fromId: string;
  at: string;
  read: boolean;
};
export const inboxReadStore = createBrowserStore(
  "rikuj.personal.inbox-read.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && state.read ? state : initial;
  },
);
const readKey = (actorId: string, id: string) => `${actorId}/${id}`;
export function inboxRows(
  context: LocalActionContext,
  conversations: ConversationView[] = conversationStore.read().conversations,
  read: State = inboxReadStore.read(),
  followUps: FollowUpView[] = followUpStore.read().items,
): InboxRow[] {
  assertLocalContext(context);
  const requests: InboxRow[] = conversations
    .filter(
      (row) =>
        (row.createdBy === context.actorId ||
          row.ownerId === context.actorId) &&
        canReadConversation(row, context),
    )
    .flatMap((row) => {
      const patient = patientRepository.get(context, row.patientId);
      if (!patient) return [];
      return [...row.messages]
        .reverse()
        .filter((message) => message.actorId !== context.actorId)
        .map((message) => {
          const id = `${row.organizationId}/${row.facilityId}/${row.publicId}/${message.publicId}`;
          return {
            id,
            source: "request" as const,
            sourceId: row.publicId,
            requestId: row.publicId,
            subject: row.subject,
            patientName: patientDisplayName(patient),
            messageId: message.publicId,
            kind: message.kind,
            fromId: message.actorId,
            at: message.at,
            read: read.read[readKey(context.actorId, id)] === true,
          };
        });
    });
  const handovers: InboxRow[] = followUps
    .filter((row) => canReadFollowUp(row, context))
    .flatMap((row) => {
      const patient = patientRepository.get(context, row.patientId);
      if (!patient) return [];
      return (row.handovers ?? []).flatMap((handover) => {
        const updates: InboxRow[] = [];
        const append = (
          phase: string,
          kind: InboxRow["kind"],
          fromId: string,
          at: string,
        ) => {
          if (fromId === context.actorId) return;
          const id = `${row.organizationId}/${row.facilityId}/${row.publicId}/handover/${handover.number}/${phase}`;
          updates.push({
            id,
            source: "followup",
            sourceId: row.publicId,
            subject: row.actionText,
            patientName: patientDisplayName(patient),
            messageId: `handover/${handover.number}/${phase}`,
            kind,
            fromId,
            at,
            read: read.read[readKey(context.actorId, id)] === true,
          });
        };
        if (handover.receiverId === context.actorId)
          append(
            "proposed",
            "handover_proposed",
            handover.proposedBy,
            handover.proposedAt,
          );
        if (
          handover.state !== "pending" &&
          handover.decidedBy &&
          handover.decidedAt &&
          [
            handover.proposedBy,
            handover.fromOwnerId,
            handover.receiverId,
          ].includes(context.actorId)
        )
          append(
            "decision",
            `handover_${handover.state}`,
            handover.decidedBy,
            handover.decidedAt,
          );
        return updates;
      });
    });
  return [...requests, ...handovers].sort(
    (left, right) =>
      right.at.localeCompare(left.at) || left.id.localeCompare(right.id),
  );
}
/** Notification source navigation is shared by the bell and the full inbox. */
export function inboxSourceHref(row: InboxRow) {
  return row.source === "followup"
    ? pageRegistry.build("clinical.followUpHandover", {
        followup: row.sourceId,
      })
    : pageRegistry.build("records.request", { request: row.sourceId });
}
export const inboxRepository = {
  setRead(id: string, value: boolean, context: LocalActionContext) {
    const row = inboxRows(context).find((row) => row.id === id);
    if (!row)
      throw new Error("Notification Source Not Available In This Workspace");
    const state = inboxReadStore.read();
    const key = readKey(context.actorId, row.id);
    const read = { ...state.read };
    if (value) read[key] = true;
    else delete read[key];
    inboxReadStore.write({ ...state, read });
  },
  markAllRead(context: LocalActionContext) {
    const rows = inboxRows(context);
    const state = inboxReadStore.read();
    inboxReadStore.write({
      ...state,
      read: {
        ...state.read,
        ...Object.fromEntries(
          rows.map((row) => [readKey(context.actorId, row.id), true as const]),
        ),
      },
    });
  },
};
export const inboxKindLabels = {
  handover_proposed: "Handover Proposed",
  handover_accepted: "Handover Accepted",
  handover_declined: "Handover Declined",
  handover_withdrawn: "Handover Withdrawn",
  request: "New Request",
  reply: "New Reply",
  closed: "Request Closed",
  reopened: "Request Reopened",
} as const;
