import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import type { ClinicalHistoryStatement } from "@rikuj/care-contracts/clinical-history-view";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
export type ClinicalHistorySource = {
  statement: ClinicalHistoryStatement;
  sourceContact: ConsultationView;
};
/** Patient-linked history within the existing clinic read scope. Source owners are not copied or reassigned. */
export function patientHistoryStatementSources(
  contacts: readonly ConsultationView[],
  contactId: string,
  context: LocalActionContext,
): ClinicalHistorySource[] {
  assertLocalContext(context);
  const current = contacts.find(
    (row) =>
      row.publicId === contactId &&
      inLocalScope(row, context) &&
      Boolean(patientRepository.get(context, row.patientId)),
  );
  if (!current) return [];
  return contacts
    .filter(
      (row) =>
        row.patientId === current.patientId && inLocalScope(row, context),
    )
    .flatMap((sourceContact) =>
      (sourceContact.historyStatements ?? [])
        .filter((statement) => statement.versions.length > 0)
        .map((statement) => ({ statement, sourceContact })),
    );
}
