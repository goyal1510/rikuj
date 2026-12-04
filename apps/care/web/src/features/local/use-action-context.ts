"use client";
import { useWorkspace } from "../workspace/workspace-provider";
export function useLocalActionContext() {
  const workspace = useWorkspace();
  return {
    organizationId: workspace.organization.id,
    facilityId: workspace.facility.id,
    actorId: workspace.profile.id,
  };
}
