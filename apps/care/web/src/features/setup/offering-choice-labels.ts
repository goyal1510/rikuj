import { formatCivilDate } from "@rikuj/values/civil-date";

type OfferingChoice = {
  publicId: string;
  serviceName: string;
  effectiveFrom: string;
};

/** Preserve concise names unless repeated offerings need their effective-date context. */
export function offeringChoices(offers: readonly OfferingChoice[]) {
  const counts = new Map<string, number>();
  for (const offer of offers)
    counts.set(offer.serviceName, (counts.get(offer.serviceName) ?? 0) + 1);
  return offers.map((offer) => ({
    value: offer.publicId,
    label:
      (counts.get(offer.serviceName) ?? 0) > 1
        ? `${offer.serviceName} · From ${formatCivilDate(offer.effectiveFrom)}`
        : offer.serviceName,
  }));
}
