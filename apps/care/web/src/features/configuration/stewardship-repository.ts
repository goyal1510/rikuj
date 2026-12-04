"use client";
import {
  stewardshipSchema,
  stewardshipAccountSchema,
  type StewardshipInput,
  type StewardshipAccountInput,
  type StewardshipView,
} from "@rikuj/care-contracts/stewardship-view";
import { sameSourceDocuments } from "@rikuj/care-contracts/source-evidence-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { profiles } from "../../config/workspace";
import { patientRepository } from "../patients/local-repository";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { selectLocalSourceDocuments } from "../documents/source-selection";
const records = createLocalRecordStore<StewardshipView>({
  storageKey: "rikuj.local.stewardship-reviews.v1",
  duty: "stewardship",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    Boolean(
      profiles.find(
        (p) =>
          p.id === context.actorId &&
          (p.facilities as readonly string[]).includes(context.facilityId) &&
          (p.capabilities as readonly string[]).includes("stewardship"),
      ),
    ),
  unavailable: "Stewardship Review Is Unavailable",
});
export const stewardshipStore = records.store;
export const stewardshipFor = (
  state: LocalRecordState<StewardshipView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const stewardshipRepository = {
  record(input: StewardshipInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "stewardship");
    const data = stewardshipSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "request", data },
      undefined,
      (state) => {
        const patient = data.patientId
          ? patientRepository.get(context, data.patientId)
          : undefined;
        if (data.patientId && !patient)
          throw new Error("Patient Not Found In This Workspace");
        const documents = data.patientId
          ? selectLocalSourceDocuments(
              data.documents.map((d) => d.publicId),
              data.patientId,
              context,
            )
          : [];
        if (!sameSourceDocuments(documents, data.documents))
          throw new Error(
            "Selected Source Metadata Changed; Review A Fresh Selection",
          );
        return {
          ...data,
          documents: structuredClone(documents),
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-GVR-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          patientName: patient ? patientDisplayName(patient) : undefined,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: StewardshipAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "stewardship");
    const data = stewardshipAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = stewardshipFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row)
          throw new Error("Stewardship Review Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Stewardship History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Related Account Does Not Belong To This Review");
        const expected =
          data.kind === "reply"
            ? "query"
            : data.kind === "hold_release"
              ? "hold"
              : data.kind === "export_receipt"
                ? "export"
                : data.kind === "verification"
                  ? "recovery"
                  : undefined;
        if (data.kind === "reply" && !related)
          throw new Error("Link The Question Being Answered");
        if (data.kind === "verification" && !related)
          throw new Error("Link The Exact Source Recovery Account");
        if (related && expected && related.kind !== expected)
          throw new Error(
            "Link The Exact Preservation, Export Or Recovery Basis",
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
            },
          ],
        };
      },
    );
  },
};
