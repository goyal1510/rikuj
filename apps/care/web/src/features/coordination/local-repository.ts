"use client";
import {
  conversationInputSchema,
  type ConversationInput,
  type ConversationView,
  type ConversationMessage,
} from "@rikuj/care-contracts/conversation-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { getLocalDocument } from "../documents/local-repository";
import { profiles } from "../../config/workspace";
const initial: {
  version: 1;
  conversations: ConversationView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = { version: 1, conversations: [], next: 1, receipts: {} };
export const conversationStore = createBrowserStore(
  "rikuj.local.conversations.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.conversations) &&
      state.receipts
      ? state
      : initial;
  },
);
export function canReadConversation(
  row: ConversationView,
  context: LocalActionContext,
) {
  const profile = assertLocalContext(context);
  return (
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.patientId)) &&
    (row.createdBy === context.actorId ||
      row.ownerId === context.actorId ||
      (profile.capabilities as readonly string[]).includes("operations"))
  );
}
function checkDocuments(
  ids: string[],
  patientId: string,
  context: LocalActionContext,
) {
  for (const id of new Set(ids)) {
    if (getLocalDocument(id, context).patientId !== patientId)
      throw new Error("An Attachment Belongs To A Different Patient");
  }
}
function checkContext(data: ConversationInput, context: LocalActionContext) {
  if (!patientRepository.get(context, data.patientId))
    throw new Error("Patient Not Found In This Workspace");
  if (
    data.contextKind === "hospital" &&
    !hospitalStore
      .read()
      .cases.some(
        (row) =>
          row.publicId === data.contextReference &&
          row.patientId === data.patientId &&
          inLocalScope(row, context),
      )
  )
    throw new Error(
      "Hospital Record Does Not Match This Patient And Workspace",
    );
  if (
    data.contextKind === "consultation" &&
    !clinicalStore
      .read()
      .consultations.some(
        (row) =>
          row.publicId === data.contextReference &&
          row.patientId === data.patientId &&
          inLocalScope(row, context) &&
          row.clinicianId === context.actorId,
      )
  )
    throw new Error("Choose Your Own Consultation For This Patient");
  if (
    data.contextKind === "document" &&
    getLocalDocument(data.contextReference!, context).patientId !==
      data.patientId
  )
    throw new Error("The Document Belongs To A Different Patient");
  checkDocuments(data.documentIds, data.patientId, context);
}
function receipt(key: string, signature: string, context: LocalActionContext) {
  if (!key) throw new Error("A Save Reference Is Required");
  const existing = conversationStore.read().receipts[key];
  if (!existing) return;
  if (existing.signature !== signature)
    throw new Error("Save Reference Was Used For Different Details");
  const row = conversationStore
    .read()
    .conversations.find(
      (row) =>
        row.publicId === existing.publicId && canReadConversation(row, context),
    );
  if (!row) throw new Error("Saved Request Not Available");
  return row;
}
export const conversationRepository = {
  open(input: ConversationInput, context: LocalActionContext, key: string) {
    assertLocalContext(context);
    const data = conversationInputSchema.parse(input);
    const signature = JSON.stringify({ action: "open", data, context });
    const replay = receipt(key, signature, context);
    if (replay) return replay;
    checkContext(data, context);
    const owner = profiles.find((profile) => profile.id === data.ownerId);
    if (
      !owner ||
      !(owner.facilities as readonly string[]).includes(context.facilityId)
    )
      throw new Error("Choose A Recipient Assigned To This Site");
    if (data.ownerId === context.actorId)
      throw new Error("Choose Another Recipient For The Request");
    const state = conversationStore.read();
    const prefix = context.organizationId === "savera" ? "SVR" : "RVB";
    const publicId = `${prefix}-REQ-${String(state.next).padStart(8, "0")}`;
    const row: ConversationView = {
      publicId,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      patientId: data.patientId,
      subject: data.subject,
      ownerId: data.ownerId,
      createdBy: context.actorId,
      contextKind: data.contextKind,
      contextReference: data.contextReference,
      revision: 1,
      state: "open",
      messages: [
        {
          publicId: `${publicId}/1`,
          body: data.body,
          documentIds: [...new Set(data.documentIds)],
          actorId: context.actorId,
          at: new Date().toISOString(),
          kind: "request",
        },
      ],
    };
    conversationStore.write({
      ...state,
      next: state.next + 1,
      conversations: [...state.conversations, row],
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return row;
  },
  record(
    publicId: string,
    expectedRevision: number,
    kind: Exclude<ConversationMessage["kind"], "request">,
    body: string,
    documentIds: string[],
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    const text = body.trim();
    if (!text)
      throw new Error(kind === "reply" ? "Enter A Reply" : "Enter The Reason");
    if (text.length > 10000)
      throw new Error("Keep The Message Within 10000 Characters");
    if (documentIds.length > 10) throw new Error("Choose Up To 10 Documents");
    const signature = JSON.stringify({
      publicId,
      expectedRevision,
      kind,
      text,
      documentIds,
      context,
    });
    const replay = receipt(key, signature, context);
    if (replay) return replay;
    const state = conversationStore.read();
    const record = state.conversations.find(
      (row) => row.publicId === publicId && canReadConversation(row, context),
    );
    if (!record) throw new Error("Request Not Available In This Workspace");
    if (
      record.createdBy !== context.actorId &&
      record.ownerId !== context.actorId
    )
      throw new Error("Only Request Participants Can Record A Reply");
    if (record.revision !== expectedRevision)
      throw new Error(
        "Conversation Changed. Reload The Current Messages Before Saving",
      );
    if (kind !== "reply" && record.createdBy !== context.actorId)
      throw new Error("The Requester Records Closure Or Reopening");
    if (
      kind === "reopened" ? record.state !== "closed" : record.state !== "open"
    )
      throw new Error("Request State Changed. Review The Current Conversation");
    checkDocuments(documentIds, record.patientId, context);
    const row: ConversationView = {
      ...record,
      state:
        kind === "closed"
          ? "closed"
          : kind === "reopened"
            ? "open"
            : record.state,
      revision: record.revision + 1,
      messages: [
        ...record.messages,
        {
          publicId: `${record.publicId}/${record.revision + 1}`,
          body: text,
          documentIds: [...new Set(documentIds)],
          actorId: context.actorId,
          at: new Date().toISOString(),
          kind,
        },
      ],
    };
    conversationStore.write({
      ...state,
      conversations: state.conversations.map((item) =>
        item === record ? row : item,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return row;
  },
};
