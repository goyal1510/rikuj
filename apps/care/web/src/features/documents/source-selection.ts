"use client";
import type { SourceDocumentSnapshot } from "@rikuj/care-contracts/source-evidence-view";
import type { LocalActionContext } from "../local/action-context";
import { getLocalDocument } from "./local-repository";
/** Records the selected local source metadata only; never releases or sends the file. */
export function selectLocalSourceDocuments(
  ids: string[],
  patientId: string,
  context: LocalActionContext,
): SourceDocumentSnapshot[] {
  if (new Set(ids).size !== ids.length)
    throw new Error("Select Each Document Once");
  return ids.map((id) => {
    const document = getLocalDocument(id, context);
    if (document.patientId !== patientId)
      throw new Error("A Document Belongs To A Different Patient");
    return {
      publicId: document.publicId,
      name: document.name,
      hash: document.hash,
      purpose: document.purpose,
    };
  });
}
