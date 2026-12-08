"use client";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { StatusBadge } from "@rikuj/ui/chips";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { ObservationVersionDetails } from "../clinical/observation-version-details";
import { AssessmentVersionDetails } from "../clinical/assessment-version-details";
import { hospitalStore, getLocalHospitalCase } from "./local-repository";
import { selectStayClinicalSource } from "./clinical-source-selection";
import {
  stayClinicalSourceHref,
  type StayClinicalSourceKind,
} from "./clinical-source-links";
import { pageRegistry } from "../../config/navigation";
export function StayClinicalSourcePage({
  stay,
  kind,
  recordId,
  version,
}: {
  stay: string;
  kind: StayClinicalSourceKind;
  recordId: string;
  version: string;
}) {
  const context = useLocalActionContext();
  hospitalStore.useValue();
  patientStore.useValue();
  const record = (() => {
    try {
      return getLocalHospitalCase(stay, context).record;
    } catch {
      return undefined;
    }
  })();
  const selected = record
    ? selectStayClinicalSource(record, kind, recordId, version)
    : undefined;
  if (!record || !selected)
    return (
      <UnavailablePage title="Source Record Not Available In This Workspace" />
    );
  const page =
    kind === "observation"
      ? "hospital.observationVersion"
      : "hospital.assessmentVersion";
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get(page).title} reference={recordId} />
      <FormSection
        title={`${selected.kind === "observation" ? selected.value.label : selected.value.certaintyText} · Version ${selected.value.version}`}
      >
        {selected.hasLaterVersion && (
          <StatusBadge tone="neutral">Later Version Exists</StatusBadge>
        )}
        {selected.kind === "observation" ? (
          <ObservationVersionDetails value={selected.value} />
        ) : (
          <AssessmentVersionDetails
            value={selected.value}
            consultation={stay}
            observations={record.observations ?? []}
            observationHref={(id, version) =>
              stayClinicalSourceHref("observation", stay, id, version)
            }
            expanded
          />
        )}
      </FormSection>
    </PageLayout>
  );
}
