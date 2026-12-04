"use client";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useState } from "react";
import type { HospitalCaseView } from "@rikuj/care-contracts/hospital-view";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import {
  Sheet,
  SheetHeader,
  SheetTitle,
  SheetContent,
  SheetTrigger,
} from "@rikuj/ui/sheet";
import { useWorkspace } from "../workspace/workspace-provider";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { hospitalRepository } from "./local-repository";
export function SummaryEditor({ record }: { record: HospitalCaseView }) {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const latest = record.summaries.at(-1);
  const [body, setBody] = useState(latest?.bodyText ?? "");
  const [expected, setExpected] = useState(latest?.version ?? 0);
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [error, setError] = useState("");
  const [review, setReview] = useState(false);
  const canEdit = w.profile.id === "doctor" && !record.departure;
  return (
    <FormSection title="Discharge Summary">
      {error && (
        <ErrorState
          title={error}
          action={
            (latest?.version ?? 0) !== expected ? (
              <ReloadRecordButton
                onDiscard={() => {
                  setDirty(false);
                  clearDirty();
                }}
              />
            ) : undefined
          }
        />
      )}{" "}
      {canEdit && (
        <form
          className="grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const saved = hospitalRepository.saveSummary(
                record.publicId,
                body,
                expected,
                context,
              );
              setExpected(saved.summaries.at(-1)!.version);
              setDirty(false);
              clearDirty();
              setError("");
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Save Summary",
              );
            }
          }}
        >
          <FormField name="summaryBody" label="Summary Text">
            {(props) => (
              <Textarea
                {...props}
                className="min-h-48"
                value={body}
                onChange={(event) => {
                  setBody(event.target.value);
                  setDirty(true);
                }}
              />
            )}
          </FormField>
          <FormActions>
            <Button type="submit" variant="outline">
              Save Summary Draft
            </Button>
            <Sheet open={review} onOpenChange={setReview}>
              <SheetTrigger asChild>
                <Button
                  type="button"
                  disabled={dirty || !latest || Boolean(latest.signedAt)}
                >
                  Review Saved Summary
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>
                    Review Summary Version {latest?.version}
                  </SheetTitle>
                </SheetHeader>
                <div className="grid gap-5 overflow-y-auto p-5">
                  <p className="whitespace-pre-wrap text-sm leading-7">
                    {latest?.bodyText}
                  </p>
                  <Button
                    onClick={() => {
                      try {
                        if (latest)
                          hospitalRepository.signSummary(
                            record.publicId,
                            latest.version,
                            context,
                          );
                        setReview(false);
                      } catch (e) {
                        setError(
                          e instanceof Error
                            ? e.message
                            : "Unable To Sign Summary",
                        );
                        setReview(false);
                      }
                    }}
                  >
                    Sign Summary Version {latest?.version}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </FormActions>
        </form>
      )}
      <div className="grid gap-4">
        {record.summaries.map((summary) => (
          <div
            key={summary.version}
            className="grid gap-2 rounded-md border p-4"
          >
            <div className="flex gap-3 text-sm font-medium">
              <span>Version {summary.version}</span>
              <StatusBadge tone={summary.signedAt ? "success" : "neutral"}>
                {summary.signedAt ? "Signed" : "Saved Draft"}
              </StatusBadge>
            </div>
            <p className="whitespace-pre-wrap text-sm leading-7">
              {summary.bodyText}
            </p>
          </div>
        ))}
      </div>
    </FormSection>
  );
}
