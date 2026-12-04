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
type State = { version: 1; read: Record<string, true> };
const initial: State = { version: 1, read: {} };
export type InboxRow = {
  id: string;
  requestId: string;
  subject: string;
  patientName: string;
  messageId: string;
  kind: "request" | "reply" | "closed" | "reopened";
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
): InboxRow[] {
  assertLocalContext(context);
  return conversations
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
    })
    .sort((left, right) => right.at.localeCompare(left.at));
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
  request: "New Request",
  reply: "New Reply",
  closed: "Request Closed",
  reopened: "Request Reopened",
} as const;
