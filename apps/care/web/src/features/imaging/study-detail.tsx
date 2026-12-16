"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { sourceWorkOutcomeLabel } from "@rikuj/care-contracts/source-work-view";
import { imagingStudyFields } from "@rikuj/care-contracts/imaging-view";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
export function ImagingStudyDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "reports" | "corrections";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = imagingStore.useValue();
  patientStore.useValue();
  const study = state.studies.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const request = state.requests.find(
    (r) => r.publicId === study?.requestId && imagingInScope(r, context),
  );
  const pageKey =
    section === "reports"
      ? "imaging.studyReports"
      : section === "corrections"
        ? "imaging.studyCorrections"
        : "imaging.study";
  if (!study || !request || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Imaging Study Not Available In This Workspace" />
    );
  const studies = state.studies.filter(
    (r) => r.requestId === request.publicId && inLocalScope(r, context),
  );
  const reports = state.reports.filter(
    (r) => r.studyId === study.publicId && inLocalScope(r, context),
  );
  const prior = studies.find((r) => r.publicId === study.correctionOf),
    corrections = studies.filter((r) => r.correctionOf === study.publicId);
  const studyLink = (r: typeof study) => (
    <WorkspaceLink
      className="font-medium text-primary hover:underline"
      href={pageRegistry.build("imaging.study", { study: r.publicId })}
    >
      {formatRecordedLabel(r.examination, r.recordedAt, w.facility.timezone)}
    </WorkspaceLink>
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          pageRegistry.isVisible("imaging.reportNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("imaging.reportNew", {
                  study: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Supplied Report
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("imaging.requestStudies", {
                  request: request.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Request Studies
              </WorkspaceLink>
            </DropdownMenuItem>
            {pageRegistry.isVisible("imaging.studyNew", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("imaging.studyNew", {
                    request: request.publicId,
                  })}
                >
                  <ActionIcon intent="record" />
                  Record Source Study
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      <FormSection title="Study Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: imagingSubjectLabel(request, context),
            },
            {
              key: "exam",
              label: "Source Examination",
              value: study.examination,
            },
            {
              key: "outcome",
              label: "Source Outcome",
              value: (
                <StatusBadge
                  tone={
                    study.completion === "completed" ? "success" : "warning"
                  }
                >
                  {sourceWorkOutcomeLabel(study.completion)}
                </StatusBadge>
              ),
            },
            {
              key: "recorded",
              label: "Recorded",
              value: `${formatInstant(study.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === study.recordedBy)?.name ?? "Recording Account Unavailable"}`,
            },
          ]}
        />
      </FormSection>
      {section === "overview" ? (
        <>
          <FormSection title="Requested Imaging">
            <RecordFieldList
              fields={[
                {
                  key: "exam",
                  label: "Requested Examination",
                  value: request.examination,
                },
                {
                  key: "anatomy",
                  label: "Requested Anatomy",
                  value: request.requestedAnatomy ?? "Not Recorded",
                },
                {
                  key: "side",
                  label: "Requested Side",
                  value: request.requestedSide ?? "Not Recorded",
                },
              ]}
            />
          </FormSection>
          <FormSection title="Recorded Source Study">
            <RecordFieldList
              fields={imagingStudyFields
                .filter(
                  (f) =>
                    f.key !== "examination" &&
                    (study[f.key] ||
                      ["actualAnatomy", "actualSide"].includes(f.key)),
                )
                .map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: study[f.key] ?? "Not Recorded",
                }))}
            />
          </FormSection>
        </>
      ) : section === "reports" ? (
        <FormSection title="Supplied Reports">
          {reports.length ? (
            <ul className="grid gap-3">
              {reports.map((r) => (
                <li key={r.publicId}>
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("imaging.report", {
                      report: r.publicId,
                    })}
                  >
                    {r.title} · {r.sourceVersionText}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          ) : (
            <EmptyState title="No Supplied Reports Recorded" />
          )}
        </FormSection>
      ) : (
        <FormSection title="Correction History">
          {study.correctionOf &&
            (prior ? (
              <div className="grid gap-2 text-sm">
                <div>Earlier Entry</div>
                {studyLink(prior)}
                <p>{study.correctionReason}</p>
              </div>
            ) : (
              <EmptyState title="Earlier Study Not Available" />
            ))}
          {corrections.map((r) => (
            <div key={r.publicId} className="grid gap-2 text-sm">
              <div>Correction Entry</div>
              {studyLink(r)}
              <p>{r.correctionReason}</p>
            </div>
          ))}
          {!study.correctionOf && !corrections.length && (
            <EmptyState title="No Study Corrections Recorded" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
