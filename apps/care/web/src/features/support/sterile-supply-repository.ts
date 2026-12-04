"use client";
import {
  sterileSetSchema,
  sterilePackSchema,
  type SterileSetInput,
  type SterileSetView,
  type SterilePackInput,
  type SterilePackView,
} from "@rikuj/care-contracts/sterile-supply-view";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordRevision,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
const sets = createLocalRecordStore<SterileSetView>({
    storageKey: "rikuj.local.sterile-sets.v1",
    duty: "operations",
    canRead: inLocalScope,
    unavailable: "Set Is Unavailable",
  }),
  packs = createLocalRecordStore<SterilePackView>({
    storageKey: "rikuj.local.sterile-packs.v1",
    duty: "operations",
    canRead: inLocalScope,
    unavailable: "Pack Is Unavailable",
  });
export const sterileSetStore = sets.store,
  sterilePackStore = packs.store;
export const sterileSetsFor = (
  state: LocalRecordState<SterileSetView>,
  context: LocalActionContext,
) => sets.readable(state, context);
export const sterilePacksFor = (
  state: LocalRecordState<SterilePackView>,
  context: LocalActionContext,
) => packs.readable(state, context);
export const sterileSupplyRepository = {
  saveSet(
    input: SterileSetInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = sterileSetSchema.parse(input);
    return sets.transact(context, key, data, current, (state) => {
      const prior = current
        ? sterileSetsFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (current && !prior) throw new Error("Set Not Found In This Workspace");
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      return {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-STS-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
    });
  },
  recordPack(
    input: SterilePackInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = sterilePackSchema.parse(input);
    return packs.transact(context, key, data, undefined, (state) => {
      const set = sterileSetsFor(sterileSetStore.read(), context).find(
          (row) => row.publicId === data.setId,
        ),
        version = set?.versions.find(
          (version) => version.version === data.setVersion,
        );
      if (!version) throw new Error("Set Version Not Found In This Workspace");
      return {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SPK-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        setName: version.name,
        contentsSnapshot: structuredClone(version.contents),
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
      };
    });
  },
};
