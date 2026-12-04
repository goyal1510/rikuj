"use client";
import {
  sterileCycleSchema,
  packDispositionSchema,
  packCycleEvidence,
  type SterileCycleInput,
  type SterileCycleView,
  type PackDispositionInput,
  type PackDispositionView,
} from "@rikuj/care-contracts/sterile-processing-view";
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
import { sterilePackStore, sterilePacksFor } from "./sterile-supply-repository";
const cycles = createLocalRecordStore<SterileCycleView>({
    storageKey: "rikuj.local.sterile-cycles.v1",
    duty: "operations",
    canRead: inLocalScope,
    unavailable: "Cycle Is Unavailable",
  }),
  dispositions = createLocalRecordStore<PackDispositionView>({
    storageKey: "rikuj.local.pack-dispositions.v1",
    duty: "operations",
    canRead: inLocalScope,
    unavailable: "Disposition Is Unavailable",
  });
export const sterileCycleStore = cycles.store,
  packDispositionStore = dispositions.store;
export const sterileCyclesFor = (
  state: LocalRecordState<SterileCycleView>,
  context: LocalActionContext,
) => cycles.readable(state, context);
export const packDispositionsFor = (
  state: LocalRecordState<PackDispositionView>,
  context: LocalActionContext,
) => dispositions.readable(state, context);
export const sterileProcessingRepository = {
  saveCycle(
    input: SterileCycleInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = sterileCycleSchema.parse(input);
    return cycles.transact(context, key, data, current, (state) => {
      const prior = current
        ? sterileCyclesFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (current && !prior)
        throw new Error("Cycle Not Found In This Workspace");
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      const packs = sterilePacksFor(sterilePackStore.read(), context),
        packSnapshots = data.packIds.map((id) => {
          const pack = packs.find((pack) => pack.publicId === id);
          if (!pack)
            throw new Error("Physical Pack Not Found In This Workspace");
          return {
            publicId: pack.publicId,
            setId: pack.setId,
            setVersion: pack.setVersion,
            setName: pack.setName,
            sourcePackReference: pack.sourcePackReference,
            contentsSnapshot: structuredClone(pack.contentsSnapshot),
          };
        });
      return {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-SCY-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            packSnapshots,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
    });
  },
  recordDisposition(
    input: PackDispositionInput,
    expectedPackDispositions: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = packDispositionSchema.parse(input);
    return dispositions.transact(
      context,
      key,
      { data, expectedPackDispositions },
      undefined,
      (state) => {
        const pack = sterilePacksFor(sterilePackStore.read(), context).find(
          (pack) => pack.publicId === data.packId,
        );
        if (!pack) throw new Error("Pack Not Found In This Workspace");
        const previous = packDispositionsFor(state, context).filter(
          (row) => row.packId === pack.publicId,
        );
        if (
          !Number.isSafeInteger(expectedPackDispositions) ||
          previous.length !== expectedPackDispositions
        )
          throw new Error(
            "Pack Disposition Changed; Reload Before Recording A Statement",
          );
        const available = sterileCyclesFor(sterileCycleStore.read(), context),
          cycle = data.cycleId
            ? available.find((cycle) => cycle.publicId === data.cycleId)
            : undefined,
          version = cycle?.versions.find(
            (version) => version.version === data.cycleVersion,
          );
        if (
          data.cycleId &&
          (!version || !version.packIds.includes(pack.publicId))
        )
          throw new Error(
            "Cycle Version Does Not Include This Pack In This Workspace",
          );
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-SPD-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          packReference: pack.sourcePackReference,
          knownCycleEvidence: packCycleEvidence(pack.publicId, available),
          cycleResultAtCapture: version?.sourceResult,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        };
      },
    );
  },
};
