"use client";
import { refundSourceProgress } from "@rikuj/care-contracts/refund-source-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { StatusBadge } from "@rikuj/ui/chips";
import { EmptyState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { refundSourceStore } from "./refund-source-repository";
export function RefundSourceLinks(
  props: (
    | { patientId: string; collectionId?: never }
    | { collectionId: string; patientId?: never }
  ) & { expectedPatientId?: string; showEmpty?: boolean },
) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = refundSourceStore.useValue();
  const rows = state.rows.filter(
    (row) =>
      inLocalScope(row, context) &&
      (!props.expectedPatientId || row.patientId === props.expectedPatientId) &&
      (props.patientId
        ? row.patientId === props.patientId
        : row.collectionId === props.collectionId),
  );
  if (!pageRegistry.isVisible("finance.refund", w.displayContext)) return null;
  if (!rows.length)
    return props.showEmpty ? (
      <EmptyState title="No Credit Or Refund Request Linked" />
    ) : null;
  return (
    <FormSection title="Credit And Refund Requests">
      {rows.map((row) => (
        <div
          key={row.publicId}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.refund", {
              refund: row.publicId,
            })}
          >
            {row.amount ?? "Amount Not Supplied"} {row.currency ?? ""}
          </WorkspaceLink>
          <StatusBadge tone="neutral">{refundSourceProgress(row)}</StatusBadge>
        </div>
      ))}
    </FormSection>
  );
}
