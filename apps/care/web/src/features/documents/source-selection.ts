"use client";
import type { SourceDocumentSnapshot } from "@rikuj/care-contracts/source-evidence-view";
import type { LocalActionContext } from "../local/action-context";
import { getLocalDocument, type LocalDocument } from "./local-repository";
import { patientRepository } from "../patients/local-repository";
import { assertLocalContext, inLocalScope } from "../local/action-context";
import { facilities } from "../../config/workspace";
import { formatRecordedLabel } from "@rikuj/values/instant";

/** Same readable, scoped choices for sharing and referral forms; labels never become identity keys. */
export function sourceDocumentChoices(
  documents: readonly LocalDocument[],
  patientId: string | undefined,
  context: LocalActionContext,
) {
  assertLocalContext(context);
  if (!patientId || !patientRepository.get(context, patientId)) return [];
  const zone = facilities.find(
    (site) => site.id === context.facilityId,
  )!.timezone;
  return documents
    .filter((doc) => doc.patientId === patientId && inLocalScope(doc, context))
    .map((doc) => ({
      value: doc.publicId,
      label: formatRecordedLabel(`${doc.name} · ${doc.purpose}`, doc.at, zone),
    }));
}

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
