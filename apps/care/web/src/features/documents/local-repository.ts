"use client";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { getLocalFile, hashLocalFile } from "./local-file-store";
export type LocalDocument = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  patientId: string;
  consultationId?: string;
  name: string;
  type: string;
  size: number;
  hash: string;
  purpose: string;
  at: string;
  actorId: string;
  blobKey: string;
  commandId: string;
};
type DocumentState = { version: 1; next: number; documents: LocalDocument[] };
export const documentStore = createBrowserStore<DocumentState>(
  "rikuj.local.documents.v1",
  { version: 1, next: 1, documents: [] },
  (value) => {
    const state = value as DocumentState;
    return state?.version === 1 && Array.isArray(state.documents)
      ? state
      : { version: 1, next: 1, documents: [] };
  },
);

export function getLocalDocument(
  publicId: string,
  context: LocalActionContext,
) {
  assertLocalContext(context);
  const record = documentStore
    .read()
    .documents.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (!record || !patientRepository.get(context, record.patientId))
    throw new Error("Document Not Available In This Workspace");
  return record;
}
export async function readLocalDocument(
  publicId: string,
  context: LocalActionContext,
) {
  const record = getLocalDocument(publicId, context);
  const blob = await getLocalFile(record.blobKey);
  if (!blob)
    throw new Error(
      "Attachment File Is Unavailable. Metadata Has Been Preserved.",
    );
  if (blob.size !== record.size || (await hashLocalFile(blob)) !== record.hash)
    throw new Error("Attachment Contents Do Not Match The Recorded File");
  return { record, blob };
}
