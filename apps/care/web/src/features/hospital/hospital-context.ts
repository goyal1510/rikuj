"use client";
import { facilities, profiles } from "../../config/workspace";
import {
  assertLocalDuty,
  type LocalActionContext,
} from "../local/action-context";
/** Fixture service/site boundary only. This is not a real clinical privilege or service enablement grant. */
export function hasLocalHospitalDuty(
  context: LocalActionContext,
  duty: string,
) {
  return (
    facilities.some(
      (f) =>
        f.id === context.facilityId &&
        f.organization === context.organizationId &&
        f.kind === "hospital",
    ) &&
    profiles.some(
      (p) =>
        p.id === context.actorId &&
        (p.facilities as readonly string[]).includes(context.facilityId) &&
        (p.capabilities as readonly string[]).includes(duty),
    )
  );
}
export function assertLocalHospitalDuty(
  context: LocalActionContext,
  duty: string,
) {
  assertLocalDuty(context, duty);
  if (!hasLocalHospitalDuty(context, duty))
    throw new Error("Choose An Available Hospital Workspace");
}
