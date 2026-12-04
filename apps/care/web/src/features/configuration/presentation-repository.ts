"use client";
import {
  presentationConfigSchema,
  type PresentationConfigInput,
  type PresentationConfigView,
} from "@rikuj/care-contracts/presentation-config-view";
import {
  sourceEvidenceSchema,
  type SourceEvidenceInput,
} from "@rikuj/care-contracts/source-evidence-view";
import {
  appendVersion,
  recordLatestVersionFact,
} from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
const records = createLocalRecordStore<PresentationConfigView>({
  storageKey: "rikuj.local.presentation-config.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Configuration Is Unavailable",
});
export const presentationStore = records.store;
export const presentationFor = (
  state: LocalRecordState<PresentationConfigView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const presentationRepository = {
  save(
    input: PresentationConfigInput,
    context: LocalActionContext,
    key: string,
    current?: { id: string; expectedVersion: number },
  ) {
    assertLocalDuty(context, "operations");
    const data = presentationConfigSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "save", data, current },
      undefined,
      (state) => {
        const prior = current
          ? presentationFor(state, context).find(
              (r) => r.publicId === current.id,
            )
          : undefined;
        if (current && !prior)
          throw new Error("Configuration Not Found In This Workspace");
        const first = prior?.versions[0];
        if (first && (first.kind !== data.kind || first.code !== data.code))
          throw new Error(
            "Keep Configuration Kind And Code Stable; Create A Separate Definition For Another Identity",
          );
        if (prior && !data.changeReason)
          throw new Error("Explain The Configuration Version Change");
        if (
          presentationFor(state, context).some(
            (r) =>
              r.publicId !== prior?.publicId &&
              r.versions[0]?.kind === data.kind &&
              r.versions[0]?.code === data.code,
          )
        )
          throw new Error(
            "This Configuration Code Already Exists In This Clinic",
          );
        return {
          publicId:
            prior?.publicId ??
            `${context.organizationId === "savera" ? "SVR" : "RVB"}-CFG-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          versions: appendVersion(
            prior?.versions ?? [],
            current?.expectedVersion ?? 0,
            {
              ...data,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ),
        };
      },
    );
  },
  approval(
    id: string,
    expectedVersion: number,
    input: SourceEvidenceInput,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = sourceEvidenceSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "approval-account", id, expectedVersion, data },
      undefined,
      (state) => {
        const row = presentationFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row) throw new Error("Configuration Not Found In This Workspace");
        return {
          ...row,
          versions: recordLatestVersionFact(
            row.versions,
            expectedVersion,
            "approvalAccount",
            {
              ...data,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ),
        };
      },
    );
  },
};
