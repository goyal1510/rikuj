"use client";
import { fundingCaseProgress } from "@rikuj/care-contracts/funding-case-view";
import { FormSection } from "@rikuj/ui/form-layout";
import { StatusBadge } from "@rikuj/ui/chips";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { fundingCaseStore } from "./funding-case-repository";
export function PatientFundingWorkLinks({ patientId }: { patientId: string }) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = fundingCaseStore.useValue();
  const rows = state.rows.filter(
    (row) => row.patientId === patientId && inLocalScope(row, context),
  );
  if (
    !pageRegistry.isVisible("finance.fundingcase", w.displayContext) ||
    !rows.length
  )
    return null;
  return (
    <FormSection title="Funding Work">
      {rows.map((row) => (
        <div
          key={row.publicId}
          className="flex flex-wrap items-center justify-between gap-3"
        >
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.fundingcase", {
              case: row.publicId,
            })}
          >
            {row.purpose}
          </WorkspaceLink>
          <StatusBadge tone="neutral">{fundingCaseProgress(row)}</StatusBadge>
        </div>
      ))}
    </FormSection>
  );
}
