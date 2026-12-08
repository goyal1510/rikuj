"use client";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useState } from "react";
import { investigationReceiptLabels } from "@rikuj/care-contracts/investigation-view";
import { FormSection, FormField } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { inLocalScope } from "../local/action-context";
import { diagnosticsStore, diagnosticsRepository } from "./local-repository";
import { ReportReceipt } from "./report-receipt";
export function InvestigationPanel({
  caseId,
  requestId,
  showReports = true,
}: {
  caseId?: string;
  requestId?: string;
  showReports?: boolean;
}) {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const state = diagnosticsStore.useValue();
  const request = state.requests.find(
    (item) =>
      Boolean(caseId || requestId) &&
      (!caseId || item.caseId === caseId) &&
      (!requestId || item.publicId === requestId) &&
      inLocalScope(item, context),
  );
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const clearDirty = useUnsavedChanges(Boolean(note));
  const clinical = w.profile.id === "doctor";
  const operations = w.profile.id === "administrator";
  const run = (fn: () => void) => {
    try {
      fn();
      clearDirty();
      setNote("");
      setError("");
    } catch (e) {
      setError(
        e instanceof Error ? e.message : "Unable To Update Investigation",
      );
    }
  };
  return (
    <FormSection title="Investigations">
      {error && <ErrorState title={error} />}
      {request &&
        !requestId &&
        pageRegistry.isVisible("clinical.request", w.displayContext) && (
          <Button asChild variant="outline" className="w-fit">
            <WorkspaceLink
              href={pageRegistry.build("clinical.request", {
                request: request.publicId,
              })}
            >
              Open Investigation Request
            </WorkspaceLink>
          </Button>
        )}
      <div className="grid gap-3">
        {request ? (
          request.items.map((item) => (
            <div
              key={item.id}
              role="group"
              aria-label={item.label}
              className="grid gap-3 rounded-md border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-sm font-medium">{item.label}</span>
                <StatusBadge
                  tone={
                    item.cancelledAt
                      ? "neutral"
                      : item.reports.at(-1)?.review
                        ? "success"
                        : "warning"
                  }
                >
                  {item.cancelledAt
                    ? "Cancelled"
                    : item.reports.at(-1)?.review
                      ? "Reviewed"
                      : item.reports.length
                        ? "Review Needed"
                        : "Report Pending"}
                </StatusBadge>
              </div>
              {item.requestNote && (
                <p className="whitespace-pre-wrap text-sm">
                  {item.requestNote}
                </p>
              )}
              {!item.cancelledAt && (
                <div className="grid gap-3">
                  {operations && (
                    <div className="flex flex-wrap gap-2">
                      <ReportReceipt
                        key={
                          context.organizationId +
                          "/" +
                          context.facilityId +
                          "/" +
                          request.publicId +
                          "/" +
                          item.id
                        }
                        requestId={request.publicId}
                        patientId={request.patientId}
                        itemId={item.id}
                        itemLabel={item.label}
                      />
                    </div>
                  )}
                  {clinical &&
                    item.reports.at(-1) &&
                    !item.reports.at(-1)?.review && (
                      <Button
                        className="w-fit"
                        size="sm"
                        onClick={() =>
                          run(() =>
                            diagnosticsRepository.review(
                              request.publicId,
                              item.id,
                              item.reports.at(-1)!.version,
                              note,
                              context,
                            ),
                          )
                        }
                      >
                        Record {item.label} Review
                      </Button>
                    )}
                  {clinical && !item.reports.length && (
                    <Button
                      className="w-fit"
                      variant="outline"
                      size="sm"
                      onClick={() =>
                        run(() =>
                          diagnosticsRepository.cancel(
                            request.publicId,
                            item.id,
                            note,
                            context,
                          ),
                        )
                      }
                    >
                      Cancel {item.label}
                    </Button>
                  )}
                </div>
              )}
              {item.cancelReason && (
                <p className="text-sm">{item.cancelReason}</p>
              )}
              {showReports &&
                item.reports.map((report) => (
                  <div
                    key={report.version}
                    className="text-xs text-muted-foreground"
                  >
                    {investigationReceiptLabels.version} {report.version} ·{" "}
                    {report.sourceReference} ·{" "}
                    {report.review
                      ? `Reviewed: ${report.review.note}`
                      : "Not Yet Reviewed"}
                  </div>
                ))}
            </div>
          ))
        ) : (
          <EmptyState title="No Investigations Requested" />
        )}
      </div>
      {clinical && request && (
        <FormField name="reviewNote" label="Review Or Cancellation Note">
          {(props) => (
            <Input
              {...props}
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          )}
        </FormField>
      )}
      {clinical && !request && caseId && (
        <Button
          className="w-fit"
          variant="outline"
          onClick={() =>
            run(() => {
              diagnosticsRepository.request(caseId, context);
            })
          }
        >
          Record Investigation Request
        </Button>
      )}
    </FormSection>
  );
}
