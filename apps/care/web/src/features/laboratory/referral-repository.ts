"use client";
import {
  labReferralSchema,
  labReferralActivitySchema,
  type LabReferralInput,
  type LabReferralActivityInput,
  type LabReferralView,
} from "@rikuj/care-contracts/lab-referral-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
export function labReferralSource(
  requestId: string,
  itemId: string,
  specimenIds: string[],
  context: LocalActionContext,
) {
  const state = laboratoryStore.read();
  const request = state.requests.find(
    (r) => r.publicId === requestId && labRequestInScope(r, context),
  );
  const item = request?.items.find(
    (i) => i.publicId === itemId && i.decision?.disposition === "accepted",
  );
  if (!request || !item)
    throw new Error("Select An Accepted Test Item In This Workspace");
  const specimens = specimenIds.map((id) => {
    const specimen = state.specimens.find(
      (s) =>
        s.publicId === id &&
        s.requestId === requestId &&
        s.itemIds.includes(itemId) &&
        inLocalScope(s, context),
    );
    if (!specimen)
      throw new Error("Selected Material Does Not Belong To This Test Item");
    return specimen;
  });
  return {
    request,
    item,
    specimens,
    stamp: JSON.stringify({ request, item, specimens }),
  };
}
const records = createLocalRecordStore<LabReferralView>({
  storageKey: "rikuj.local.lab-referrals.v1",
  duty: "operations",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    Boolean(
      laboratoryStore
        .read()
        .requests.find(
          (r) => r.publicId === row.requestId && labRequestInScope(r, context),
        ),
    ),
  unavailable: "Referral Laboratory Work Is Unavailable",
});
export const labReferralStore = records.store;
export const labReferralsFor = (
  state: LocalRecordState<LabReferralView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const labReferralRepository = {
  record(input: LabReferralInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = labReferralSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const source = labReferralSource(
          data.requestId,
          data.itemId,
          data.specimenIds,
          context,
        );
        if (source.stamp !== data.expectedSourceStamp)
          throw new Error(
            "Selected Request Or Material Changed; Reload Before Saving",
          );
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-LRF-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          subjectLabel: labSubjectLabel(source.request, context),
          itemName: source.item.name,
          requestSource: source.request.sourceDescription,
          specimenSnapshots: source.specimens.map((s) => ({
            publicId: s.publicId,
            labelText: s.labelText,
            materialText: s.materialText,
            eventCount: s.events.length,
          })),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: LabReferralActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = labReferralActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = labReferralsFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row)
          throw new Error(
            "Referral Laboratory Work Not Found In This Workspace",
          );
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Referral History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error(
            "Related Account Does Not Belong To This Referral Item",
          );
        if (data.kind === "receipt" && related && related.kind !== "dispatch")
          throw new Error(
            "A Material Receipt Can Link Only Its Dispatch Account",
          );
        if (data.kind === "reply" && related?.kind !== "query")
          throw new Error("Reply Must Link To A Query For This Referral Item");
        if (data.kind === "report" && related) {
          if (related.kind !== "report")
            throw new Error(
              "A Revised Report Must Link To Its Earlier Outside Report",
            );
          if (
            row.events.some(
              (e) =>
                e.kind === "report" && e.relatedActivityId === related.publicId,
            )
          )
            throw new Error(
              "This Report Already Has An Amendment; Use The Latest Report In That Chain",
            );
        }
        if (
          data.relatedActivityId &&
          !["receipt", "reply", "report", "exception"].includes(data.kind)
        )
          throw new Error("This Action Does Not Use An Earlier Account Link");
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
