"use client";
import { sourceMoneyText } from "@rikuj/care-contracts/source-money-view";
import type { SourceFinancialObservation } from "@rikuj/care-contracts/source-financial-observation-view";
import type {
  RecordedSourceEvidence,
  SourceDocumentSnapshot,
} from "@rikuj/care-contracts/source-evidence-view";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { profiles } from "../../config/workspace";
import { SourceDocumentLinks } from "../documents/source-document-links";
type Activity = Omit<SourceFinancialObservation, "periodContext"> & {
  periodContext?: string;
} & RecordedSourceEvidence & {
    publicId: string;
    kind: string;
    recipientContext?: string;
    documents: SourceDocumentSnapshot[];
  };
export function SourceActivityHistory({
  events,
  options,
  timezone,
}: {
  events: Activity[];
  options: readonly { value: string; label: string }[];
  timezone: string;
}) {
  return events.length ? (
    events.map((event) => (
      <div
        key={event.publicId}
        className="grid gap-3 border-b pb-5 last:border-0"
      >
        <div className="font-medium">
          {options.find((option) => option.value === event.kind)?.label ??
            "Source Activity"}{" "}
        </div>
        <p className="whitespace-pre-wrap break-words">{event.scopeText}</p>
        {event.periodContext && (
          <p className="text-sm">{event.periodContext}</p>
        )}
        {(event.sourceFrom || event.sourceThrough) && (
          <p className="text-sm">
            {event.sourceFrom
              ? formatCivilDate(event.sourceFrom)
              : "Start Not Supplied"}{" "}
            –{" "}
            {event.sourceThrough
              ? formatCivilDate(event.sourceThrough)
              : "End Not Supplied"}
          </p>
        )}
        <p className="text-sm">Source Amount: {sourceMoneyText(event)}</p>
        {event.amountContext && (
          <p className="whitespace-pre-wrap break-words text-sm">
            {event.amountContext}
          </p>
        )}
        {event.recipientContext && (
          <p className="whitespace-pre-wrap break-words text-sm">
            Source Recipient: {event.recipientContext}
          </p>
        )}
        {event.sourceReference && (
          <p className="text-sm">
            {event.sourceReference} · {event.referenceIssuer}
          </p>
        )}
        <p className="text-sm">
          {event.sourceName} · {event.sourceTimingText}
        </p>
        <p className="whitespace-pre-wrap break-words text-sm">
          {event.evidence}
        </p>
        <SourceDocumentLinks documents={event.documents} />
        <p className="text-sm text-muted-foreground">
          Recorded {formatInstant(event.recordedAt, timezone)} ·{" "}
          {profiles.find((profile) => profile.id === event.recordedBy)?.name ??
            "Recording Account Unavailable"}
        </p>
      </div>
    ))
  ) : (
    <p className="text-sm text-muted-foreground">No Source Activity Recorded</p>
  );
}
