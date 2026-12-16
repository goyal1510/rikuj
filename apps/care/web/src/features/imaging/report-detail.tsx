"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { documentStore, getLocalDocument } from "../documents/local-repository";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
export function ImagingReportDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "related";
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = imagingStore.useValue();
  patientStore.useValue();
  documentStore.useValue();
  const report = state.reports.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const study = state.studies.find(
    (r) => r.publicId === report?.studyId && inLocalScope(r, context),
  );
  const request = state.requests.find(
    (r) => r.publicId === study?.requestId && imagingInScope(r, context),
  );
  const pageKey =
    section === "related" ? "imaging.reportRelated" : "imaging.report";
  if (
    !report ||
    !study ||
    !request ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return <UnavailablePage title="Report Not Available In This Workspace" />;
  const reports = state.reports.filter(
    (r) => r.studyId === study.publicId && inLocalScope(r, context),
  );
  const prior = reports.find((r) => r.publicId === report.replacesReportId),
    replacements = reports.filter(
      (r) => r.replacesReportId === report.publicId,
    );
  let sourceDocument: ReturnType<typeof getLocalDocument> | undefined;
  if (report.documentId) {
    try {
      sourceDocument = getLocalDocument(report.documentId, context);
    } catch {
      /* Keep the supplied artifact; do not invent an available attachment. */
    }
  }
  const linkedDocument =
    sourceDocument &&
    request.subject.basis === "local_patient" &&
    sourceDocument.patientId === request.subject.patientId &&
    pageRegistry.isVisible("records.document", w.displayContext)
      ? sourceDocument
      : undefined;
  const link = (r: typeof report) => (
    <WorkspaceLink
      className="font-medium text-primary hover:underline"
      href={pageRegistry.build("imaging.report", { report: r.publicId })}
    >
      {r.title} · {r.sourceVersionText}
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
                  study: study.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Another Report
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("imaging.studyReports", {
                  study: study.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Study Reports
              </WorkspaceLink>
            </DropdownMenuItem>
            {linkedDocument && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.document", {
                    document: linkedDocument.publicId,
                  })}
                >
                  <ActionIcon intent="document" />

                  {linkedDocument.name}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      <FormSection title="Report Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: imagingSubjectLabel(request, context),
            },
            { key: "title", label: "Report Title", value: report.title },
            {
              key: "version",
              label: "Source Version Context",
              value: report.sourceVersionText,
            },
            {
              key: "issuer",
              label: "Issuing Organisation",
              value: report.sourceIssuer,
            },
          ]}
        />
      </FormSection>
      {section === "overview" ? (
        <>
          <FormSection title="Report Context">
            <RecordFieldList
              fields={[
                {
                  key: "reference",
                  label: "Source Report Reference",
                  value: report.sourceReference ?? "Not Recorded",
                },
                {
                  key: "author",
                  label: "Reporting Doctor As Supplied",
                  value: report.sourceAuthor ?? "Not Recorded",
                },
                {
                  key: "issue",
                  label: "Source Issue Context",
                  value: report.sourceIssueContext,
                },
                {
                  key: "recorded",
                  label: "Recorded",
                  value: `${formatInstant(report.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === report.recordedBy)?.name ?? "Recording Account Unavailable"}`,
                },
                ...(report.documentId
                  ? [
                      {
                        key: "document",
                        label: "Source Document",
                        value: linkedDocument ? (
                          <WorkspaceLink
                            className="text-primary hover:underline"
                            href={pageRegistry.build("records.document", {
                              document: linkedDocument.publicId,
                            })}
                          >
                            {linkedDocument.name}
                          </WorkspaceLink>
                        ) : (
                          "Not Available In This Context"
                        ),
                      },
                    ]
                  : []),
              ]}
            />
          </FormSection>
          <FormSection title="Supplied Report Content">
            <div className="whitespace-pre-wrap text-sm leading-7">
              {report.content}
            </div>
          </FormSection>
        </>
      ) : (
        <FormSection title="Related Reports">
          {report.replacesReportId &&
            (prior ? (
              <div className="grid gap-2 text-sm">
                <div>Earlier Report</div>
                {link(prior)}
                <p>{report.changeReason}</p>
              </div>
            ) : (
              <EmptyState title="Earlier Report Not Available" />
            ))}
          {replacements.map((r) => (
            <div className="grid gap-2 text-sm" key={r.publicId}>
              <div>Replacement Report</div>
              {link(r)}
              <p>{r.changeReason}</p>
            </div>
          ))}
          {!report.replacesReportId && !replacements.length && (
            <EmptyState title="No Related Replacement Reports Recorded" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
