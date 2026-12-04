"use client";
import { claimSourceProgress } from "@rikuj/care-contracts/claim-source-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { StatusBadge } from "@rikuj/ui/chips";
import { EmptyState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { claimSourceStore } from "./claim-source-repository";
export function ClaimSourceLinks(
  props: (
    | { patientId: string; fundingCaseId?: never }
    | { fundingCaseId: string; patientId?: never }
  ) & { expectedPatientId?: string; showEmpty?: boolean },
) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = claimSourceStore.useValue();
  const rows = state.rows.filter(
    (row) =>
      inLocalScope(row, context) &&
      (!props.expectedPatientId || row.patientId === props.expectedPatientId) &&
      (props.patientId
        ? row.patientId === props.patientId
        : row.fundingCaseId === props.fundingCaseId),
  );
  if (!pageRegistry.isVisible("finance.claim", w.displayContext)) return null;
  if (!rows.length)
    return props.showEmpty ? (
      <EmptyState title="No Claim Source Linked" />
    ) : null;
  return (
    <FormSection title="Claims">
      {rows.map((row) => (
        <div
          key={row.publicId}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.claim", { claim: row.publicId })}
          >
            {row.sourceReference}
          </WorkspaceLink>
          <StatusBadge tone="neutral">{claimSourceProgress(row)}</StatusBadge>
        </div>
      ))}
    </FormSection>
  );
}
