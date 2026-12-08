"use client";
import { patientStore } from "../patients/local-repository";
import { useLocalActionContext } from "../local/use-action-context";
import { conversationStore } from "../coordination/local-repository";
import { followUpStore } from "../clinical/follow-up-repository";
import { inboxReadStore, inboxRows } from "./inbox-repository";
export function useInbox() {
  const context = useLocalActionContext();
  const source = conversationStore.useValue();
  patientStore.useValue();
  const followUps = followUpStore.useValue();
  const read = inboxReadStore.useValue();
  return inboxRows(context, source.conversations, read, followUps.items);
}
