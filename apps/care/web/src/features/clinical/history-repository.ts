"use client";
import { z } from "zod";
import { patientHistoryStatementSources } from "./history-statement-sources";
import { appendVersion } from "@rikuj/values/version-history";
import {
  clinicalHistorySchema,
  medicineReviewSchema,
  type ClinicalHistoryInput,
  type ClinicalHistoryVersion,
  type MedicineReviewInput,
  type MedicineReviewView,
} from "@rikuj/care-contracts/clinical-history-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type { LocalActionContext } from "../local/action-context";
import {
  clinicalStore,
  getAssignedLocalClinicalContact,
} from "./local-repository";
type State = ReturnType<typeof clinicalStore.read>;
function prepare(
  contactId: string,
  context: LocalActionContext,
  key: string,
  data: unknown,
) {
  if (!key) throw new Error("A Save Reference Is Required");
  const state = clinicalStore.read(),
    contact = getAssignedLocalClinicalContact(state, contactId, context);
  const signature = JSON.stringify({ contactId, context, data }),
    receipt = state.receipts[key];
  if (receipt && receipt.signature !== signature)
    throw new Error("Save Reference Was Used For Different Changes");
  return { state, contact, signature, receipt };
}
function persist(
  state: State,
  contact: ConsultationView,
  key: string,
  signature: string,
  childId: string,
  createsRecord: boolean,
) {
  clinicalStore.write({
    ...state,
    next: state.next + (createsRecord ? 1 : 0),
    consultations: state.consultations.map((row) =>
      row.publicId === contact.publicId ? contact : row,
    ),
    receipts: {
      ...state.receipts,
      [key]: { signature, recordId: contact.publicId, versionId: childId },
    },
  });
}
function reference(kind: string, state: State, context: LocalActionContext) {
  return `${context.organizationId === "savera" ? "SVR" : "RVB"}-${kind}-${String(state.next).padStart(8, "0")}`;
}
export const clinicalHistoryRepository = {
  record(
    contactId: string,
    input: ClinicalHistoryInput,
    expected: number,
    context: LocalActionContext,
    key: string,
    correction?: { statementId: string; reason: string },
  ) {
    const data = clinicalHistorySchema.parse(input);
    z.number().int().nonnegative().parse(expected);
    if (correction)
      z.object({
        statementId: z.string().min(1),
        reason: z
          .string()
          .trim()
          .min(1, "Record A Correction Reason")
          .max(5000),
      })
        .strict()
        .parse(correction);
    const { state, contact, signature, receipt } = prepare(
      contactId,
      context,
      key,
      { op: "history_statement", data, expected, correction },
    );
    if (receipt) {
      const saved = contact.historyStatements?.find(
        (row) => row.publicId === receipt.versionId,
      );
      if (!saved) throw new Error("History Statement Is Unavailable");
      return saved;
    }
    const original = correction
      ? contact.historyStatements?.find(
          (row) => row.publicId === correction.statementId,
        )
      : undefined;
    if (correction && !original)
      throw new Error("Original History Statement Is Unavailable");
    if (original && original.category !== data.category)
      throw new Error("A Correction Cannot Change The History Category");
    const id =
      original?.publicId ??
      reference(data.category === "allergy" ? "CAS1" : "CMUS", state, context);
    const versions = appendVersion<ClinicalHistoryVersion>(
      original?.versions ?? [],
      expected,
      {
        ...data,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        ...(correction ? { correctionReason: correction.reason.trim() } : {}),
      },
    );
    const saved = { publicId: id, category: data.category, versions };
    persist(
      state,
      {
        ...contact,
        historyStatements: original
          ? (contact.historyStatements ?? []).map((row) =>
              row.publicId === id ? saved : row,
            )
          : [...(contact.historyStatements ?? []), saved],
      },
      key,
      signature,
      id,
      !original,
    );
    return saved;
  },
  reviewMedicines(
    contactId: string,
    input: MedicineReviewInput,
    expectedReviews: number,
    context: LocalActionContext,
    key: string,
  ) {
    const data = medicineReviewSchema.parse(input);
    z.number().int().nonnegative().parse(expectedReviews);
    const { state, contact, signature, receipt } = prepare(
      contactId,
      context,
      key,
      { op: "medicine_review", data, expectedReviews },
    );
    if (receipt) {
      const saved = contact.medicineReviews?.find(
        (row) => row.publicId === receipt.versionId,
      );
      if (!saved) throw new Error("Medicine Review Is Unavailable");
      return saved;
    }
    if ((contact.medicineReviews?.length ?? 0) !== expectedReviews)
      throw new Error("Medicine Reviews Changed; Reopen The Current Context");
    const statements = data.statements.map((selection) => {
      const matches = patientHistoryStatementSources(
        state.consultations,
        contactId,
        context,
      ).filter(
        (row) =>
          row.statement.publicId === selection.statementId &&
          row.statement.category === "medicine",
      );
      const source = matches.length === 1 ? matches[0] : undefined;
      const version = source?.statement.versions.at(-1);
      if (!version || version.version !== selection.version)
        throw new Error(
          "Medicine Statement Changed Or Is Unavailable; Review The Current Version",
        );
      return {
        statementId: selection.statementId,
        sourceConsultationId: source!.sourceContact.publicId,
        version: structuredClone(version),
      };
    });
    const saved: MedicineReviewView = {
      ...data,
      statements,
      publicId: reference("CMR", state, context),
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    persist(
      state,
      {
        ...contact,
        medicineReviews: [...(contact.medicineReviews ?? []), saved],
      },
      key,
      signature,
      saved.publicId,
      true,
    );
    return saved;
  },
};
