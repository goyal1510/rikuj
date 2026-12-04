"use client";
import type { ServiceSessionView } from "@rikuj/care-contracts/scheduling-view";
import { isCivilDate } from "@rikuj/values/civil-date";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { operatingDate } from "../patients/local-repository";
import { initialServiceOffers, offeredServices } from "./local-repository";
export type SessionInput = Pick<
  ServiceSessionView,
  "offerId" | "startsOn" | "startsAt" | "endsOn" | "endsAt" | "bookingCapacity"
>;
const initial: {
  version: 1;
  sessions: ServiceSessionView[];
  next: number;
  receipts: Record<string, { signature: string; publicId: string }>;
} = {
  version: 1,
  sessions: initialServiceOffers.map((offer, index) => ({
    publicId: `SVR-SES-${String(index + 1).padStart(8, "0")}`,
    organizationId: offer.organizationId,
    facilityId: offer.facilityId,
    offerId: offer.publicId,
    startsOn: operatingDate,
    startsAt: "09:00",
    endsOn: operatingDate,
    endsAt: "17:00",
    bookingCapacity: 8,
    closed: false,
    recordedAt: "2026-12-01T04:00:00Z",
    recordedBy: "administrator",
    history: [],
  })),
  next: 7,
  receipts: {},
};
export const calendarStore = createBrowserStore(
  "rikuj.local.calendars.v1",
  initial,
  (value) => {
    const state = value as typeof initial;
    return state?.version === 1 &&
      Array.isArray(state.sessions) &&
      state.receipts
      ? state
      : initial;
  },
);
const clock = /^([01]\d|2[0-3]):[0-5]\d$/;
export function sessionContains(
  session: ServiceSessionView,
  date: string,
  time: string,
) {
  const value = `${date}T${time}`;
  return (
    value >= `${session.startsOn}T${session.startsAt}` &&
    value < `${session.endsOn}T${session.endsAt}`
  );
}
export function availableSessions(
  context: LocalActionContext,
  offerId: string,
  date: string,
) {
  return calendarStore
    .read()
    .sessions.filter(
      (session) =>
        inLocalScope(session, context) &&
        !session.closed &&
        session.offerId === offerId &&
        date >= session.startsOn &&
        date <= session.endsOn,
    );
}
export const calendarRepository = {
  create(input: SessionInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    if (
      !isCivilDate(input.startsOn) ||
      !isCivilDate(input.endsOn) ||
      !clock.test(input.startsAt) ||
      !clock.test(input.endsAt)
    )
      throw new Error("Enter Valid Session Dates And Times");
    if (
      `${input.endsOn}T${input.endsAt}` <= `${input.startsOn}T${input.startsAt}`
    )
      throw new Error("Session End Must Follow Its Start");
    if (
      input.bookingCapacity !== undefined &&
      (!Number.isSafeInteger(input.bookingCapacity) ||
        input.bookingCapacity < 1)
    )
      throw new Error(
        "Enter A Positive Whole Booking Capacity Or Leave It Blank",
      );
    if (!key) throw new Error("A Save Reference Is Required");
    const state = calendarStore.read();
    const signature = JSON.stringify({ input, context });
    const receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error(
          "This Save Reference Was Used For Different Session Details",
        );
      return state.sessions.find(
        (session) => session.publicId === receipt.publicId,
      )!;
    }
    if (
      !offeredServices(context, input.startsOn).some(
        (offer) => offer.publicId === input.offerId,
      )
    )
      throw new Error("Choose An Active Offering Applicable On The Start Date");
    const session: ServiceSessionView = {
      ...input,
      publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SES-${String(state.next).padStart(8, "0")}`,
      organizationId: context.organizationId,
      facilityId: context.facilityId,
      closed: false,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
      history: [],
    };
    calendarStore.write({
      ...state,
      next: state.next + 1,
      sessions: [...state.sessions, session],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: session.publicId },
      },
    });
    return session;
  },
  setClosed(publicId: string, closed: boolean, context: LocalActionContext) {
    assertLocalDuty(context, "operations");
    const state = calendarStore.read();
    const record = state.sessions.find(
      (session) =>
        session.publicId === publicId && inLocalScope(session, context),
    );
    if (!record) throw new Error("Session Not Available In This Workspace");
    if (record.closed === closed) return;
    calendarStore.write({
      ...state,
      sessions: state.sessions.map((session) =>
        session === record
          ? {
              ...session,
              closed,
              history: [
                ...session.history,
                {
                  at: new Date().toISOString(),
                  actorId: context.actorId,
                  closed: session.closed,
                },
              ],
            }
          : session,
      ),
    });
  },
};
