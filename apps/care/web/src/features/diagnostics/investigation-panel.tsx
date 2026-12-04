"use client";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useState } from "react";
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
  const [source, setSource] = useState("");
  const [note, setNote] = useState("");
  const clearDirty = useUnsavedChanges(Boolean(source) || Boolean(note));
  const clinical = w.profile.id === "doctor";
  const operations = w.profile.id === "administrator";
  const run = (fn: () => void) => {
    try {
      fn();
      clearDirty();
      setSource("");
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
            <div key={item.id} className="grid gap-3 rounded-md border p-4">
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
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          run(() =>
                            diagnosticsRepository.receive(
                              request.publicId,
                              item.id,
                              source,
                              context,
                            ),
                          )
                        }
                      >
                        Record {item.label} Report Receipt
                      </Button>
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
                    Version {report.version} · {report.sourceReference} ·{" "}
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
      {operations && request && (
        <FormField name="reportSource" label="Report Source Reference">
          {(props) => (
            <Input
              {...props}
              value={source}
              onChange={(e) => setSource(e.target.value)}
            />
          )}
        </FormField>
      )}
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
