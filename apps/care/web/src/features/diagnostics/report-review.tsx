"use client";
import { useState } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage, ErrorState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { diagnosticsStore, diagnosticsRepository } from "./local-repository";
export function ReportReview({
  requestId,
  itemId,
  version,
}: {
  requestId: string;
  itemId: string;
  version: string;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = diagnosticsStore.useValue();
  const patients = patientStore.useValue();
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const clearDirty = useUnsavedChanges(Boolean(note));
  const request = state.requests.find(
    (row) =>
      row.publicId === requestId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const item = request?.items.find((row) => row.id === itemId);
  const report =
    /^[1-9]\d*$/.test(version) && Number.isSafeInteger(Number(version))
      ? item?.reports.find((row) => row.version === Number(version))
      : undefined;
  const patient = patients.patients.find(
    (row) =>
      row.publicId === request?.patientId &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  if (!request || !item || !report || !patient)
    return (
      <UnavailablePage title="Report Version Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={`${item.label} · ${investigationReceiptLabels.version} ${report.version}`}
        reference={requestId}
        secondaryActions={
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build("clinical.request", {
                request: requestId,
              })}
            >
              Investigation Request
            </WorkspaceLink>
          </DropdownMenuItem>
        }
      />
      <FormSection title="Report Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            { key: "item", label: "Investigation", value: item.label },
            {
              key: "version",
              label: investigationReceiptLabels.version,
              value: String(report.version),
            },
            {
              key: "review",
              label: "Review",
              value: (
                <StatusBadge tone={report.review ? "success" : "warning"}>
                  {report.review ? "Reviewed" : "Awaiting Review"}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      <FormSection title="Received Source">
        <dl className="grid gap-4 text-sm sm:grid-cols-2">
          {[
            ["Source Reference", report.sourceReference],
            [
              "Received At",
              formatInstant(report.receivedAt, w.facility.timezone),
            ],
            [
              "Receipt Recorded By",
              profiles.find((profile) => profile.id === report.recordedBy)
                ?.name ?? "Recording Account Unavailable",
            ],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="mt-1 break-words">{value}</dd>
            </div>
          ))}
        </dl>
      </FormSection>
      {report.source?.kind === "laboratory" && (
        <FormSection title="Received Laboratory Report">
          <RecordFieldList
            fields={[
              {
                key: "title",
                label: "Report Title",
                value: report.source.snapshot.title,
              },
              {
                key: "version",
                label: investigationReceiptLabels.laboratoryVersion,
                value: String(report.source.sourceVersion),
              },
              {
                key: "author",
                label: "Report Author As Supplied",
                value: report.source.snapshot.sourceAuthor,
              },
              {
                key: "context",
                label: "Report Source Context",
                value: report.source.snapshot.sourceContext,
              },
              {
                key: "basis",
                label: "Report And Investigation Association Basis",
                value: report.source.associationBasis,
              },
              {
                key: "issued",
                label: "Source Issue Timing As Supplied",
                value: report.source.snapshot.issue.sourceTimingText,
              },
            ]}
          />
          <p className="whitespace-pre-wrap break-words text-sm">
            {report.source.snapshot.content}
          </p>
          {pageRegistry.isVisible("lab.reportVersion", w.displayContext) && (
            <WorkspaceLink
              className="text-sm text-primary hover:underline"
              href={pageRegistry.build("lab.reportVersion", {
                report: report.source.reportId,
                version: String(report.source.sourceVersion),
              })}
            >
              Open Laboratory Source Version
            </WorkspaceLink>
          )}
        </FormSection>
      )}
      {report.review ? (
        <FormSection title="Recorded Review">
          <p className="whitespace-pre-wrap text-sm">{report.review.note}</p>
          <p className="text-sm text-muted-foreground">
            {profiles.find((profile) => profile.id === report.review?.actorId)
              ?.name ?? "Reviewing Account Unavailable"}{" "}
            · {formatInstant(report.review.at, w.facility.timezone)}
          </p>
        </FormSection>
      ) : context.actorId === "doctor" ? (
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              diagnosticsRepository.review(
                request.publicId,
                itemId,
                report.version,
                note,
                context,
              );
              clearDirty();
              setNote("");
              setError("");
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Record Review",
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormField name="reviewNote" label="Review And Next Action">
            {(props) => (
              <Textarea
                {...props}
                value={note}
                onChange={(event) => setNote(event.target.value)}
              />
            )}
          </FormField>
          <FormActions>
            <Button type="submit">
              Record Receipt {report.version} Review
            </Button>
          </FormActions>
        </form>
      ) : null}
    </PageLayout>
  );
}
