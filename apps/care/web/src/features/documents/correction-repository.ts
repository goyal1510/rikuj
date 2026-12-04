"use client";
import {
  correctionInputSchema,
  correctionActivitySchema,
  correctionOwnerAccepted,
  type CorrectionInput,
  type CorrectionActivityInput,
  type CorrectionView,
} from "@rikuj/care-contracts/correction-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import {
  findCorrectionSource,
  correctionOwners,
  compatibleCorrectionResult,
} from "./correction-sources";
const records = createLocalRecordStore<CorrectionView>({
  storageKey: "rikuj.local.record-corrections.v1",
  duty: "records",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.snapshot.patientId)) &&
    (row.recordedBy === context.actorId ||
      row.ownerId === context.actorId ||
      Boolean(
        profiles
          .find((profile) => profile.id === context.actorId)
          ?.capabilities.some((duty) => duty === "operations"),
      )),
  unavailable: "Correction Request Is Unavailable",
});
export const correctionStore = records.store;
export const correctionsFor = (
  state: LocalRecordState<CorrectionView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const correctionRepository = {
  record(input: CorrectionInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "records");
    const data = correctionInputSchema.parse(input);
    return records.transact(context, key, data, undefined, (state) => {
      const source = findCorrectionSource(data.source, context);
      if (!source || source.stamp !== data.sourceStamp)
        throw new Error(
          "Source Changed Or Is Unavailable; Reload The Exact Record",
        );
      const owner = correctionOwners(source, context).find(
        (profile) => profile.id === data.ownerId,
      );
      if (!owner)
        throw new Error("Choose An Eligible Source Owner In This Clinic");
      return {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-RCR-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        ownerName: owner.name,
        snapshot: structuredClone(source),
        events: [],
      };
    });
  },
  activity(
    id: string,
    input: CorrectionActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "records");
    const data = correctionActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = correctionsFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Correction Request Not Found In This Workspace");
        if (row.events.length !== expectedEvents)
          throw new Error(
            "Correction History Changed; Load The Current Record",
          );
        if (
          [
            "accepted",
            "declined",
            "information_requested",
            "decision",
            "result_linked",
          ].includes(data.kind) &&
          row.ownerId !== context.actorId
        )
          throw new Error("Only The Named Source Owner Can Record This Action");
        if (
          ["withdrawal", "information_supplied"].includes(data.kind) &&
          row.recordedBy !== context.actorId
        )
          throw new Error("Only The Request Initiator Can Record This Account");
        if (
          row.events.some((event) => event.kind === "result_linked") &&
          [
            "accepted",
            "declined",
            "information_requested",
            "decision",
            "result_linked",
          ].includes(data.kind)
        )
          throw new Error(
            "Result History Is Preserved; Open A New Request For New Work",
          );
        if (
          ["decision", "result_linked"].includes(data.kind) &&
          !correctionOwnerAccepted(row)
        )
          throw new Error(
            "Accept The Correction Request Before Recording A Decision Or Result",
          );
        const result = data.resultSource
          ? findCorrectionSource(data.resultSource, context)
          : undefined;
        if (
          data.kind === "result_linked" &&
          (!result ||
            result.stamp !== data.resultStamp ||
            !compatibleCorrectionResult(row.snapshot, result))
        )
          throw new Error(
            "Link A Compatible Later Result For The Same Patient And Source Purpose",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
              ...(result ? { resultSnapshot: structuredClone(result) } : {}),
            },
          ],
        };
      },
    );
  },
};
