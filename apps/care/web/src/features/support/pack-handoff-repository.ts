"use client";
import {
  packHandoffSchema,
  type PackHandoffInput,
  type PackHandoffView,
} from "@rikuj/care-contracts/pack-handoff-view";
import { packCycleEvidence } from "@rikuj/care-contracts/sterile-processing-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { sterilePackStore, sterilePacksFor } from "./sterile-supply-repository";
import {
  sterileCycleStore,
  sterileCyclesFor,
  packDispositionStore,
  packDispositionsFor,
} from "./sterile-processing-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { patientRepository } from "../patients/local-repository";
const records = createLocalRecordStore<PackHandoffView>({
  storageKey: "rikuj.local.pack-handoffs.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Pack Handoff Is Unavailable",
});
export const packHandoffStore = records.store;
export const packHandoffsFor = (
  state: LocalRecordState<PackHandoffView>,
  context: LocalActionContext,
) => records.readable(state, context);
export function packHandoffEvidence(
  packId: string,
  context: LocalActionContext,
) {
  return {
    cycleEvidence: packCycleEvidence(
      packId,
      sterileCyclesFor(sterileCycleStore.read(), context),
    ),
    dispositionIds: packDispositionsFor(packDispositionStore.read(), context)
      .filter((row) => row.packId === packId)
      .map((row) => row.publicId),
  };
}
export const packHandoffRepository = {
  record(
    input: PackHandoffInput,
    expectedPackEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = packHandoffSchema.parse(input);
    return records.transact(
      context,
      key,
      { data, expectedPackEvents },
      undefined,
      (state) => {
        const pack = sterilePacksFor(sterilePackStore.read(), context).find(
          (row) => row.publicId === data.packId,
        );
        if (!pack) throw new Error("Pack Not Found In This Workspace");
        const previous = packHandoffsFor(state, context).filter(
          (row) => row.packId === pack.publicId,
        );
        if (
          !Number.isSafeInteger(expectedPackEvents) ||
          previous.length !== expectedPackEvents
        )
          throw new Error("Pack Handoff History Changed; Reload Before Saving");
        if (
          data.relatedHandoffId &&
          !previous.some((row) => row.publicId === data.relatedHandoffId)
        )
          throw new Error("Earlier Account Does Not Belong To This Pack");
        const evidence = packHandoffEvidence(pack.publicId, context);
        if (
          data.dispositionId &&
          !evidence.dispositionIds.includes(data.dispositionId)
        )
          throw new Error(
            "Disposition Does Not Belong To This Pack In This Workspace",
          );
        const work = data.workId
          ? performedWorkStore
              .read()
              .records.find(
                (row) =>
                  row.publicId === data.workId && inLocalScope(row, context),
              )
          : undefined;
        const version = work?.versions.find(
          (version) => version.version === data.workVersion,
        );
        const patient = work
          ? patientRepository.get(context, work.patientId)
          : undefined;
        if (data.workId && (!work || !version || !patient))
          throw new Error(
            "Clinical Work Version Is Unavailable In This Workspace",
          );
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-PHF-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          packReference: pack.sourcePackReference,
          knownCycleEvidence: evidence.cycleEvidence,
          knownDispositionIds: evidence.dispositionIds,
          ...(work && version && patient
            ? {
                workSnapshot: {
                  patientId: work.patientId,
                  patientName: patient.recordedName,
                  name: version.data.name,
                  completion: version.data.completion,
                  actualScopeText: version.data.actualScopeText,
                },
              }
            : {}),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        };
      },
    );
  },
};
