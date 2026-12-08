"use client";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import {
  clinicalHistoryLabels,
  historyStatementLabel,
} from "@rikuj/care-contracts/clinical-history-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@rikuj/ui/collapsible";
import { EmptyState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { HistoryVersionDetails } from "./history-version-details";
import { MedicineReviewDetails } from "./medicine-review-details";
import { HistoryStatementEditor } from "./history-statement-editor";
import { MedicineReviewEditor } from "./medicine-review-editor";
import { clinicalStore } from "./local-repository";
import { useLocalActionContext } from "../local/use-action-context";
import { patientHistoryStatementSources } from "./history-statement-sources";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";

export function ConsultationHistoryStatements({
  contact,
}: {
  contact: ConsultationView;
}) {
  const w = useWorkspace(),
    canRecord = contact.clinicianId === w.profile.id;
  const context = useLocalActionContext(),
    state = clinicalStore.useValue();
  const sources = patientHistoryStatementSources(
    state.consultations,
    contact.publicId,
    context,
  );

  return (
    <div id="history-statements" className="grid gap-5">
      {(["allergy", "medicine"] as const).map((category) => {
        const rows = sources.filter(
          (row) => row.statement.category === category,
        );
        return (
          <FormSection key={category} title={clinicalHistoryLabels[category]}>
            {canRecord && (
              <div className="flex flex-wrap gap-2">
                <HistoryStatementEditor contact={contact} category={category} />
                {category === "medicine" && (
                  <MedicineReviewEditor contact={contact} sources={sources} />
                )}
              </div>
            )}
            {!rows.length && (
              <EmptyState
                title={
                  category === "allergy"
                    ? "No Allergy Statement Recorded"
                    : "No Medicine Use Statement Recorded"
                }
              />
            )}
            {rows.map(({ statement: row, sourceContact }) => {
              const latest = row.versions.at(-1)!;
              return (
                <section
                  key={row.publicId}
                  className="grid min-w-0 gap-4 rounded-md border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="break-words font-medium">
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("clinical.historyVersion", {
                          consultation: sourceContact.publicId,
                          statement: row.publicId,
                          version: String(latest.version),
                        })}
                      >
                        {historyStatementLabel(latest)}
                      </WorkspaceLink>
                    </h3>
                    {sourceContact.clinicianId === w.profile.id && (
                      <HistoryStatementEditor
                        contact={sourceContact}
                        category={category}
                        original={row}
                      />
                    )}
                  </div>
                  {sourceContact.publicId !== contact.publicId && (
                    <WorkspaceLink
                      className="text-sm text-primary hover:underline"
                      href={`${pageRegistry.build("clinical.detail", { consultation: sourceContact.publicId })}#history-statements`}
                    >
                      Source Consultation
                    </WorkspaceLink>
                  )}
                  <HistoryVersionDetails value={latest} />
                  {row.versions.length > 1 && (
                    <Collapsible>
                      <CollapsibleTrigger asChild>
                        <Button variant="outline" size="sm">
                          Previous Statement Versions
                        </Button>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="grid gap-4 pt-4">
                        {row.versions
                          .slice(0, -1)
                          .reverse()
                          .map((version) => (
                            <section
                              key={version.version}
                              className="grid gap-3 border-t pt-3"
                            >
                              <h4 className="font-medium">
                                <WorkspaceLink
                                  className="text-primary hover:underline"
                                  href={pageRegistry.build(
                                    "clinical.historyVersion",
                                    {
                                      consultation: sourceContact.publicId,
                                      statement: row.publicId,
                                      version: String(version.version),
                                    },
                                  )}
                                >
                                  Version {version.version}
                                </WorkspaceLink>
                              </h4>
                              <HistoryVersionDetails value={version} />
                            </section>
                          ))}
                      </CollapsibleContent>
                    </Collapsible>
                  )}
                </section>
              );
            })}
            {category === "medicine" &&
              (contact.medicineReviews ?? []).map((review, index) => (
                <section
                  key={review.publicId}
                  className="grid gap-4 rounded-md border p-4"
                >
                  <h3 className="font-medium">
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.medicineReview", {
                        consultation: contact.publicId,
                        review: review.publicId,
                      })}
                    >
                      Medicine Review {index + 1}
                    </WorkspaceLink>
                  </h3>
                  <MedicineReviewDetails
                    review={review}
                    statements={sources.map((row) => row.statement)}
                  />
                </section>
              ))}
          </FormSection>
        );
      })}
    </div>
  );
}
