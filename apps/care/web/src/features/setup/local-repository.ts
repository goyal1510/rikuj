"use client";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
import { profiles } from "../../config/workspace";
import { isCivilDate } from "@rikuj/values/civil-date";
export type LocalServiceOffer = {
  publicId: string;
  organizationId: string;
  facilityId: string;
  serviceId: string;
  clinicianId: string;
  effectiveFrom: string;
  active: boolean;
  recordedAt: string;
  recordedBy: string;
};
const initial: { version: 1; offers: LocalServiceOffer[]; next: number } = {
  version: 1,
  offers: ["north", "hospital"].flatMap((facilityId, site) =>
    [1, 2, 3].map((number) => ({
      publicId: `SVR-OFR-${String(site * 3 + number).padStart(8, "0")}`,
      organizationId: "savera",
      facilityId,
      serviceId: `SVR-SVC-${String(number).padStart(8, "0")}`,
      clinicianId: "doctor",
      effectiveFrom: "2026-12-01",
      active: true,
      recordedAt: "2026-12-01T04:00:00Z",
      recordedBy: "administrator",
    })),
  ),
  next: 7,
};
export const initialServiceOffers = initial.offers;
export const setupStore = createBrowserStore(
  "rikuj.local.setup.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.offers) &&
      Number.isSafeInteger(state.next)
      ? state
      : initial;
  },
);
export function offeredServices(
  context: LocalActionContext,
  localDate: string,
) {
  return setupStore
    .read()
    .offers.filter(
      (offer) =>
        inLocalScope(offer, context) &&
        offer.active &&
        offer.effectiveFrom <= localDate,
    )
    .flatMap((offer) => {
      const service = directoryRepository.get(
        "services",
        offer.serviceId,
        context,
      );
      return service?.kind === "services" &&
        service.status === "active" &&
        (!service.effectiveFrom || service.effectiveFrom <= localDate)
        ? [{ ...offer, serviceName: service.name }]
        : [];
    });
}
export const setupRepository = {
  offer(
    input: { serviceId: string; clinicianId: string; effectiveFrom: string },
    context: LocalActionContext,
  ) {
    assertLocalDuty(context, "operations");
    if (!isCivilDate(input.effectiveFrom))
      throw new Error("Enter A Valid Effective Date");
    const service = directoryRepository.get(
      "services",
      input.serviceId,
      context,
    );
    if (!service || service.status !== "active")
      throw new Error("Choose An Active Service In This Workspace");
    const clinician = profiles.find(
      (profile) => profile.id === input.clinicianId,
    );
    if (
      clinician?.id !== "doctor" ||
      !(clinician.facilities as readonly string[]).includes(context.facilityId)
    )
      throw new Error("Choose A Doctor Assigned To This Clinic");
    const state = setupStore.read();
    const existing = state.offers.find(
      (offer) =>
        inLocalScope(offer, context) &&
        offer.serviceId === input.serviceId &&
        offer.clinicianId === input.clinicianId &&
        offer.effectiveFrom === input.effectiveFrom,
    );
    if (existing) return existing;
    const offer: LocalServiceOffer = {
      ...input,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-OFR-${String(state.next).padStart(8, "0")}`,
      active: true,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    setupStore.write({
      ...state,
      next: state.next + 1,
      offers: [...state.offers, offer],
    });
    return offer;
  },
  setActive(publicId: string, active: boolean, context: LocalActionContext) {
    assertLocalDuty(context, "operations");
    const state = setupStore.read();
    if (
      !state.offers.some(
        (offer) => offer.publicId === publicId && inLocalScope(offer, context),
      )
    )
      throw new Error("Offering Not Available In This Workspace");
    setupStore.write({
      ...state,
      offers: state.offers.map((offer) =>
        offer.publicId === publicId ? { ...offer, active } : offer,
      ),
    });
  },
};
