"use client";
import {
  medicineReviewVersionsChanged,
  historyStatementLabel,
  type MedicineReviewView,
  type ClinicalHistoryStatement,
} from "@rikuj/care-contracts/clinical-history-view";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@rikuj/ui/collapsible";
import { StatusBadge } from "@rikuj/ui/chips";
import {
  ClinicalRecordedAt,
  HistoryVersionDetails,
} from "./history-version-details";
export function MedicineReviewDetails({
  review,
  statements,
  expanded = false,
}: {
  review: MedicineReviewView;
  statements: readonly ClinicalHistoryStatement[];
  expanded?: boolean;
}) {
  return (
    <>
      {medicineReviewVersionsChanged(review, statements) && (
        <StatusBadge tone="warning">Statement Changed Since Review</StatusBadge>
      )}
      <RecordFieldList
        fields={[
          { key: "scope", label: "Review Scope", value: review.scopeText },
          { key: "result", label: "Review Findings", value: review.resultText },
          {
            key: "remaining",
            label: "Remaining Work Or Uncertainty",
            value: review.remainingWork,
          },
          {
            key: "recorded",
            label: "Recorded",
            value: (
              <ClinicalRecordedAt
                at={review.recordedAt}
                by={review.recordedBy}
              />
            ),
          },
        ]}
      />
      <Collapsible defaultOpen={expanded}>
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm">
            Reviewed Statement Versions
          </Button>
        </CollapsibleTrigger>
        <CollapsibleContent className="grid gap-4 pt-4">
          {review.statements.map((selected) => {
            const current = statements
              .find((row) => row.publicId === selected.statementId)
              ?.versions.at(-1);
            return (
              <section
                key={selected.statementId}
                className="grid gap-3 border-t pt-3"
              >
                <h4 className="break-words font-medium">
                  {historyStatementLabel(selected.version)} · Version{" "}
                  {selected.version.version}
                </h4>
                {current?.version !== selected.version.version && (
                  <StatusBadge tone="warning">
                    {!current
                      ? "Source Statement Unavailable"
                      : current.version > selected.version.version
                        ? "Newer Statement Recorded"
                        : "Different Statement Version"}
                  </StatusBadge>
                )}
                <HistoryVersionDetails value={selected.version} />
              </section>
            );
          })}
        </CollapsibleContent>
      </Collapsible>
    </>
  );
}
