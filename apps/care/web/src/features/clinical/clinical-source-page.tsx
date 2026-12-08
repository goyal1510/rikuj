"use client";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { useLocalActionContext } from "../local/use-action-context";
import { useContact } from "./use-contact";
import { clinicalStore } from "./local-repository";
import {
  selectClinicalSource,
  type ClinicalSourceKind,
} from "./clinical-source-selection";
import { patientHistoryStatementSources } from "./history-statement-sources";
import { AssessmentVersionDetails } from "./assessment-version-details";
import { ObservationVersionDetails } from "./observation-version-details";
import { HistoryVersionDetails } from "./history-version-details";
import { MedicineReviewDetails } from "./medicine-review-details";
import { historyStatementLabel } from "@rikuj/care-contracts/clinical-history-view";
export function ClinicalSourcePage({
  consultation,
  record,
  kind,
  version,
}: {
  consultation: string;
  record: string;
  kind: ClinicalSourceKind;
  version?: string;
}) {
  const context = useLocalActionContext(),
    contact = useContact(consultation),
    state = clinicalStore.useValue();
  const selected = contact
    ? selectClinicalSource(contact, kind, record, version)
    : undefined;
  if (!selected || !contact)
    return (
      <UnavailablePage title="Source Record Not Available In This Workspace" />
    );
  const key =
    kind === "assessment"
      ? "clinical.assessmentVersion"
      : kind === "observation"
        ? "clinical.observationVersion"
        : kind === "history"
          ? "clinical.historyVersion"
          : "clinical.medicineReview";
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get(key).title} reference={record} />
      {selected.kind === "medicine-review" ? (
        <FormSection title="Recorded Review">
          <MedicineReviewDetails
            review={selected.value}
            statements={patientHistoryStatementSources(
              state.consultations,
              consultation,
              context,
            ).map((row) => row.statement)}
            expanded
          />
        </FormSection>
      ) : (
        <FormSection
          title={`${selected.kind === "assessment" ? selected.value.certaintyText : selected.kind === "observation" ? selected.value.label : historyStatementLabel(selected.value)} · Version ${selected.value.version}`}
        >
          {selected.hasLaterVersion && (
            <StatusBadge tone="neutral">Later Version Exists</StatusBadge>
          )}
          {selected.kind === "assessment" ? (
            <AssessmentVersionDetails
              value={selected.value}
              consultation={contact.publicId}
              observations={contact.observations ?? []}
              expanded
            />
          ) : selected.kind === "observation" ? (
            <ObservationVersionDetails value={selected.value} />
          ) : (
            <HistoryVersionDetails value={selected.value} />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
