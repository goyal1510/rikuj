"use client";
import {
  supportCaseSchema,
  supportCaseActivitySchema,
  supportCaseEvents,
  type SupportCaseInput,
  type SupportCaseActivityInput,
  type SupportCaseView,
} from "@rikuj/care-contracts/support-case-view";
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
export const caseReceivers = (context: LocalActionContext) =>
  profiles.filter(
    (p) =>
      (p.facilities as readonly string[]).includes(context.facilityId) &&
      (p.capabilities as readonly string[]).includes("case_review"),
  );
const records = createLocalRecordStore<SupportCaseView>({
  storageKey: "rikuj.local.support-cases.v1",
  duty: "records",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    (row.ownerId === context.actorId || row.recordedBy === context.actorId),
  unavailable: "Restricted Case Is Unavailable",
});
export const supportCaseStore = records.store;
export const supportCasesFor = (
  state: LocalRecordState<SupportCaseView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const supportCaseRepository = {
  record(input: SupportCaseInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "records");
    const data = supportCaseSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const owner = caseReceivers(context).find((p) => p.id === data.ownerId),
          patient = data.patientId
            ? patientRepository.get(context, data.patientId)
            : undefined;
        if (!owner)
          throw new Error("Receiving Function Is Unavailable In This Clinic");
        if (data.patientId && !patient)
          throw new Error("Patient Not Found In This Workspace");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-${data.kind === "incident" ? "INC" : "GRV"}-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          ownerName: owner.name,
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
    input: SupportCaseActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "records");
    const data = supportCaseActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = supportCasesFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row)
          throw new Error("Restricted Case Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Case History Changed; Reload Before Saving");
        const owner = row.ownerId === context.actorId;
        if (owner) assertLocalDuty(context, "case_review");
        if (
          !owner &&
          (![
            "reply",
            "withdrawal",
            "response_received",
            "clarification",
          ].includes(data.kind) ||
            data.audience !== "reporter_and_owner")
        )
          throw new Error(
            "Only The Named Receiving Function Can Record This Internal Action",
          );
        if (data.kind === "withdrawal" && row.recordedBy !== context.actorId)
          throw new Error(
            "Only The Original Reporter Can Record Their Withdrawal",
          );
        const related = data.relatedActivityId
          ? supportCaseEvents(row, context.actorId).find(
              (e) => e.publicId === data.relatedActivityId,
            )
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Related Account Is Unavailable In This Case");
        const expected =
          data.kind === "reply"
            ? "information_request"
            : data.kind === "response_sent"
              ? "response_prepared"
              : data.kind === "response_received"
                ? "response_sent"
                : data.kind === "effectiveness"
                  ? "action"
                  : undefined;
        if (expected && related?.kind !== expected)
          throw new Error("Link The Exact Earlier Query Or Response Kind");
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
