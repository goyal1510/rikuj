import type { ServiceSessionView } from "@rikuj/care-contracts/scheduling-view";
import type { DirectoryEntry } from "@rikuj/care-contracts/directory-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { inLocalScope, type LocalActionContext } from "../local/action-context";
import type { LocalServiceOffer } from "./local-repository";
/** Current offering/directory context, not a historical clinician or service-name snapshot. */
export function sessionPresentation(
  session: ServiceSessionView,
  context: LocalActionContext,
  offers: readonly LocalServiceOffer[],
  entries: readonly DirectoryEntry[],
) {
  const offer = offers.find(
    (row) => row.publicId === session.offerId && inLocalScope(row, context),
  );
  const service = entries.find(
    (row) =>
      row.publicId === offer?.serviceId &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const serviceName = service?.name ?? "Service Unavailable";
  return {
    offer,
    serviceName,
    name: `${serviceName} · ${formatCivilDate(session.startsOn)} · ${session.startsAt}`,
  };
}

/** Existing history records preserve the state before this actual toggle. */
export function sessionChangeLabel(
  change: ServiceSessionView["history"][number],
) {
  return change.closed ? "Reopened For Bookings" : "Closed For Bookings";
}
