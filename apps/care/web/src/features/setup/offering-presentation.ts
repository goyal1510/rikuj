import { formatCivilDate } from "@rikuj/values/civil-date";
import type { DirectoryEntry } from "@rikuj/care-contracts/directory-view";
import { profiles } from "../../config/workspace";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import type { LocalServiceOffer } from "./local-repository";
/** Names describe current scoped configuration, not historical clinical authority. */
export function offeringPresentation(
  offer: LocalServiceOffer,
  context: LocalActionContext,
  entries: readonly DirectoryEntry[],
) {
  const service = entries.find(
    (row) =>
      row.publicId === offer.serviceId &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const doctor = profiles.find(
    (row) =>
      row.id === offer.clinicianId &&
      (row.facilities as readonly string[]).includes(context.facilityId),
  );
  const serviceName = inLocalScope(offer, context)
    ? (service?.name ?? "Service Unavailable")
    : "Service Unavailable";
  return {
    serviceName,
    doctorName: doctor?.name ?? "Doctor Account Unavailable",
    name: `${serviceName} · ${doctor?.name ?? "Doctor Account Unavailable"} · From ${formatCivilDate(offer.effectiveFrom)}`,
  };
}
