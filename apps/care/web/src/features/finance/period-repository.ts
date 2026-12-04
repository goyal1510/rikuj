"use client";
import {
  periodReviewSchema,
  periodAccountSchema,
  type PeriodReviewInput,
  type PeriodAccountInput,
  type PeriodReviewView,
} from "@rikuj/care-contracts/period-review-view";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { settlementStore } from "./settlement-repository";
export function periodSources(ids: string[], context: LocalActionContext) {
  const rows = ids.map((id) => {
    const row = settlementStore
      .read()
      .rows.find((r) => r.publicId === id && inLocalScope(r, context));
    if (!row)
      throw new Error("Settlement Source Is Unavailable In This Workspace");
    return row;
  });
  return { rows, stamp: JSON.stringify(rows) };
}
const records = createLocalRecordStore<PeriodReviewView>({
  storageKey: "rikuj.local.period-reviews.v1",
  duty: "finance",
  canRead: inLocalScope,
  unavailable: "Period Review Is Unavailable",
});
export const periodReviewStore = records.store;
export const periodReviewsFor = (
  state: LocalRecordState<PeriodReviewView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const periodReviewRepository = {
  record(
    input: PeriodReviewInput,
    context: LocalActionContext,
    key: string,
    current?: { id: string; expectedVersion: number },
  ) {
    assertLocalDuty(context, "finance");
    const data = periodReviewSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "snapshot", data, current },
      undefined,
      (state) => {
        const prior = current
          ? periodReviewsFor(state, context).find(
              (r) => r.publicId === current.id,
            )
          : undefined;
        if (current && !prior)
          throw new Error("Period Review Not Found In This Workspace");
        if (current && !data.changeReason)
          throw new Error("Explain The Review Snapshot Change");
        const source = periodSources(data.settlementIds, context);
        if (source.stamp !== data.expectedSourceStamp)
          throw new Error(
            "Selected Settlement Sources Changed; Reload Before Saving",
          );
        if (source.rows.some((r) => r.currency !== data.currency))
          throw new Error(
            "Selected Sources Must Use This Exact Currency; No Conversion Is Inferred",
          );
        if (prior && prior.versions.at(-1)!.currency !== data.currency)
          throw new Error(
            "Keep One Currency Per Review; Create Separate Work For Another Currency",
          );
        const version = {
          ...data,
          settlementSnapshots: structuredClone(source.rows),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        };
        return {
          publicId:
            prior?.publicId ??
            `${context.organizationId === "savera" ? "SVR" : "RVB"}-FPR-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          versions: appendVersion(
            prior?.versions ?? [],
            current?.expectedVersion ?? 0,
            version,
          ),
          events: prior?.events ?? [],
        };
      },
    );
  },
  activity(
    id: string,
    input: PeriodAccountInput,
    expectedVersion: number,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "finance");
    const data = periodAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedVersion, expectedEvents },
      undefined,
      (state) => {
        const row = periodReviewsFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row) throw new Error("Period Review Not Found In This Workspace");
        if (
          row.versions.at(-1)!.version !== expectedVersion ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Review Snapshot Or History Changed; Reload Before Saving",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              snapshotVersion: expectedVersion,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};
