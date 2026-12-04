"use client";
import {
  engagementInputSchema,
  type EngagementInput,
  type EngagementView,
} from "@rikuj/care-contracts/engagement-view";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordRevision,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  type LocalActionContext,
} from "../local/action-context";
import { directoryRepository } from "../directories/local-repository";
import { facilities } from "../../config/workspace";
type State = LocalRecordState<EngagementView>;
const records = createLocalRecordStore<EngagementView>({
  storageKey: "rikuj.local.engagements.v1",
  duty: "operations",
  canRead: (row, context) =>
    row.organizationId === context.organizationId &&
    Boolean(row.versions.at(-1)?.facilityIds.includes(context.facilityId)),
  unavailable: "Engagement Is Unavailable",
});
export const engagementStore = records.store;
export function engagementsFor(state: State, context: LocalActionContext) {
  return records.readable(state, context);
}
/** Historical context is visible only in both its own and the current engagement site scope. */
export function engagementVersionFor(
  row: EngagementView,
  context: LocalActionContext,
  version?: number,
) {
  if (
    row.organizationId !== context.organizationId ||
    !row.versions.at(-1)?.facilityIds.includes(context.facilityId)
  )
    return undefined;
  const selected =
    version === undefined
      ? row.versions.at(-1)
      : row.versions.find((v) => v.version === version);
  return selected?.facilityIds.includes(context.facilityId)
    ? selected
    : undefined;
}
function assertSites(ids: string[], context: LocalActionContext) {
  const actor = assertLocalDuty(context, "operations");
  if (
    !ids.includes(context.facilityId) ||
    ids.some(
      (id) =>
        !(actor.facilities as readonly string[]).includes(id) ||
        !facilities.some(
          (site) =>
            site.id === id && site.organization === context.organizationId,
        ),
    )
  )
    throw new Error("Related Clinics Must Be Available In This Workspace");
}
export const engagementRepository = {
  save(
    input: EngagementInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = engagementInputSchema.parse(input);
    return records.transact(context, key, data, current, (state) => {
      assertSites(data.facilityIds, context);
      const person = directoryRepository.get(
        "professionals",
        data.personId,
        context,
      );
      if (!person || person.revision !== data.personRevision)
        throw new Error(
          "Person Record Changed Or Is Unavailable; Reload Before Saving",
        );
      if (data.facilityIds.some((id) => !person.facilityIds.includes(id)))
        throw new Error("Related Clinic Is Not Associated With This Person");
      const prior = current
        ? engagementsFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (
        current &&
        (!prior || prior.versions.at(-1)?.personId !== data.personId)
      )
        throw new Error("Engagement Is Unavailable For This Person");
      if (prior) assertSites(prior.versions.at(-1)!.facilityIds, context);
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      const row: EngagementView = {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-ENG-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            personName: person.name,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
      return row;
    });
  },
};
