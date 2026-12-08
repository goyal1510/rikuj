"use client";
import type { ReceivedInvestigationSource } from "@rikuj/care-contracts/investigation-view";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";

export function ReceivedReportSource({
  source,
}: {
  source: ReceivedInvestigationSource;
}) {
  const w = useWorkspace();
  const laboratory = source.kind === "laboratory";
  const page = laboratory ? "lab.reportVersion" : "imaging.report";
  const url =
    source.kind === "laboratory"
      ? pageRegistry.build("lab.reportVersion", {
          report: source.reportId,
          version: String(source.sourceVersion),
        })
      : pageRegistry.build("imaging.report", { report: source.reportId });
  return (
    <FormSection
      title={
        laboratory ? "Received Laboratory Report" : "Received Imaging Report"
      }
    >
      <RecordFieldList
        fields={[
          { key: "title", label: "Report Title", value: source.snapshot.title },
          {
            key: "version",
            label: laboratory
              ? investigationReceiptLabels.laboratoryVersion
              : investigationReceiptLabels.imagingVersion,
            value:
              source.kind === "laboratory"
                ? String(source.sourceVersion)
                : source.snapshot.sourceVersionText,
          },
          {
            key: "author",
            label: "Report Author As Supplied",
            value: source.snapshot.sourceAuthor,
          },
          {
            key: "issuer",
            label: "Issuing Organisation",
            value:
              source.kind === "imaging"
                ? source.snapshot.sourceIssuer
                : undefined,
          },
          {
            key: "context",
            label: "Report Source Context",
            value:
              source.kind === "laboratory"
                ? source.snapshot.sourceContext
                : source.snapshot.sourceIssueContext,
          },
          {
            key: "basis",
            label: "Report And Investigation Association Basis",
            value: source.associationBasis,
          },
          {
            key: "issued",
            label: "Source Issue Timing As Supplied",
            value:
              source.kind === "laboratory"
                ? source.snapshot.issue.sourceTimingText
                : undefined,
          },
          {
            key: "replacement",
            label: "Source Replacement Reason",
            value:
              source.kind === "imaging"
                ? source.snapshot.changeReason
                : undefined,
          },
        ].filter((field) => field.value !== undefined)}
      />
      <p className="whitespace-pre-wrap break-words text-sm">
        {source.snapshot.content}
      </p>
      {pageRegistry.isVisible(page, w.displayContext) && (
        <WorkspaceLink
          className="text-sm text-primary hover:underline"
          href={url}
        >
          {laboratory
            ? "Open Laboratory Source Version"
            : "Open Imaging Source Artifact"}
        </WorkspaceLink>
      )}
    </FormSection>
  );
}
