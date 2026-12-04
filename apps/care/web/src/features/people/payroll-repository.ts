"use client";
import {
  payrollSchema,
  payrollAccountSchema,
  type PayrollInput,
  type PayrollAccountInput,
  type PayrollView,
} from "@rikuj/care-contracts/payroll-view";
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
import { profiles } from "../../config/workspace";
import { engagementStore } from "./engagement-repository";
export function payrollEngagement(
  id: string,
  version: number,
  context: LocalActionContext,
) {
  const actor = assertLocalDuty(context, "payroll");
  const row = engagementStore
      .read()
      .rows.find(
        (r) => r.publicId === id && r.organizationId === context.organizationId,
      ),
    basis = row?.versions.find(
      (v) =>
        v.version === version && v.facilityIds.includes(context.facilityId),
    );
  if (
    !basis ||
    basis.facilityIds.some(
      (id) => !(actor.facilities as readonly string[]).includes(id),
    )
  )
    throw new Error("Exact Engagement Is Unavailable For This Payroll Scope");
  return basis;
}
const canRead = (row: PayrollView, context: LocalActionContext) => {
  const actor = profiles.find((p) => p.id === context.actorId);
  return Boolean(
    actor &&
    (actor.capabilities as readonly string[]).includes("payroll") &&
    (actor.facilities as readonly string[]).includes(context.facilityId) &&
    inLocalScope(row, context) &&
    row.versions.every((v) =>
      v.engagementSnapshot.facilityIds.every((id) =>
        (actor.facilities as readonly string[]).includes(id),
      ),
    ),
  );
};
const records = createLocalRecordStore<PayrollView>({
  storageKey: "rikuj.local.payroll-sources.v1",
  duty: "payroll",
  canRead,
  unavailable: "Restricted Payroll Work Is Unavailable",
});
export const payrollStore = records.store;
export const payrollFor = (
  state: LocalRecordState<PayrollView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const payrollRepository = {
  save(
    input: PayrollInput,
    context: LocalActionContext,
    key: string,
    current?: { id: string; expectedVersion: number },
  ) {
    assertLocalDuty(context, "payroll");
    const data = payrollSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "input", data, current },
      undefined,
      (state) => {
        const basis = payrollEngagement(
            data.engagementId,
            data.engagementVersion,
            context,
          ),
          prior = current
            ? payrollFor(state, context).find((r) => r.publicId === current.id)
            : undefined;
        if (current && !prior)
          throw new Error("Payroll Work Not Found In This Scope");
        if (prior && prior.versions[0]!.engagementId !== data.engagementId)
          throw new Error("Keep Payroll Work Linked To The Same Engagement");
        if (prior && !data.changeReason)
          throw new Error("Explain The Payroll Input Change");
        return {
          publicId:
            prior?.publicId ??
            `${context.organizationId === "savera" ? "SVR" : "RVB"}-PAY-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          versions: appendVersion(
            prior?.versions ?? [],
            current?.expectedVersion ?? 0,
            {
              ...data,
              engagementSnapshot: structuredClone(basis),
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ),
          events: prior?.events ?? [],
        };
      },
    );
  },
  activity(
    id: string,
    input: PayrollAccountInput,
    expectedVersion: number,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "payroll");
    const data = payrollAccountSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "account", id, data, expectedVersion, expectedEvents },
      undefined,
      (state) => {
        const row = payrollFor(state, context).find((r) => r.publicId === id);
        if (!row) throw new Error("Payroll Work Not Found In This Scope");
        if (
          !row.versions.some((v) => v.version === expectedVersion) ||
          row.events.length !== expectedEvents
        )
          throw new Error(
            "Payroll Input Or Source History Changed; Reload Before Saving",
          );
        if (
          row.versions.at(-1)!.version !== expectedVersion &&
          ![
            "worker_credit",
            "employer_debit",
            "returned",
            "clarification",
          ].includes(data.kind)
        )
          throw new Error(
            "Use The Latest Input Version For New Review, Payroll Result Or Payment Instruction Accounts",
          );
        const related = data.relatedActivityId
          ? row.events.find(
              (e) =>
                e.publicId === data.relatedActivityId &&
                e.inputVersion === expectedVersion,
            )
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error(
            "Related Account Does Not Belong To This Payroll Input Version",
          );
        const expected =
          data.kind === "instruction"
            ? "external_result"
            : ["worker_credit", "employer_debit", "returned"].includes(
                  data.kind,
                )
              ? "instruction"
              : undefined;
        if (related && expected && related.kind !== expected)
          throw new Error(
            "Use The Exact Payroll Result Or Instruction Account",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              inputVersion: expectedVersion,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};

export function payrollEngagementChoices(context: LocalActionContext) {
  return engagementStore.read().rows.flatMap((row) =>
    row.versions.flatMap((version) => {
      try {
        return [
          {
            id: row.publicId,
            version: version.version,
            basis: payrollEngagement(row.publicId, version.version, context),
          },
        ];
      } catch {
        return [];
      }
    }),
  );
}
