import type { PatientScope } from "@rikuj/care-contracts/patient-view";
import { facilities, profiles } from "../../config/workspace";
export type LocalActionContext = PatientScope & { actorId: string };
/** Fixture duty checks only. These must be replaced by server-derived authority before real data. */
export function assertLocalContext(context: LocalActionContext) {
  const profile = profiles.find((item) => item.id === context.actorId);
  if (
    !profile ||
    !(profile.facilities as readonly string[]).includes(context.facilityId) ||
    !facilities.some(
      (item) =>
        item.id === context.facilityId &&
        item.organization === context.organizationId,
    )
  )
    throw new Error("This Action Is Not Available In This Workspace");
  return profile;
}
export function assertLocalDuty(context: LocalActionContext, duty: string) {
  const profile = assertLocalContext(context);
  if (!(profile.capabilities as readonly string[]).includes(duty))
    throw new Error("This Action Is Not Available In This Workspace");
  return profile;
}
export const inLocalScope = (
  row: { organizationId: string; facilityId: string },
  context: PatientScope,
) =>
  row.organizationId === context.organizationId &&
  row.facilityId === context.facilityId;
