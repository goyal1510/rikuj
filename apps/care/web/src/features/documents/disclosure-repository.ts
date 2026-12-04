"use client";
import {
  disclosureSchema,
  disclosurePacketSchema,
  disclosureActivitySchema,
  disclosureChecks,
  disclosureDecision,
  sameDisclosureDocuments,
  type DisclosureInput,
  type DisclosurePacketInput,
  type DisclosureActivityInput,
  type DisclosureView,
} from "@rikuj/care-contracts/disclosure-view";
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
import { profiles } from "../../config/workspace";
import { patientRepository } from "../patients/local-repository";
import { selectLocalSourceDocuments } from "./source-selection";
export const disclosureReviewers = (context: LocalActionContext) =>
  profiles.filter(
    (profile) =>
      (profile.facilities as readonly string[]).includes(context.facilityId) &&
      (profile.capabilities as readonly string[]).includes("disclosure_review"),
  );
const records = createLocalRecordStore<DisclosureView>({
  storageKey: "rikuj.local.disclosures.v1",
  duty: "records",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    Boolean(patientRepository.get(context, row.patientId)) &&
    (row.recordedBy === context.actorId || row.reviewerId === context.actorId),
  unavailable: "Sharing Request Is Unavailable",
});
export const disclosureStore = records.store;
export const disclosuresFor = (
  state: LocalRecordState<DisclosureView>,
  context: LocalActionContext,
) => records.readable(state, context);
function ownReview(row: DisclosureView, context: LocalActionContext) {
  assertLocalDuty(context, "disclosure_review");
  if (row.reviewerId !== context.actorId)
    throw new Error("Only The Named Sharing Reviewer Can Record This Action");
}
function currentDocuments(
  row: DisclosureView,
  context: LocalActionContext,
  targetVersion?: number,
) {
  const packet = targetVersion
    ? row.packets.find((packet) => packet.version === targetVersion)
    : row.packets.at(-1);
  if (!packet) throw new Error("Record A Sharing Selection First");
  const current = selectLocalSourceDocuments(
    packet.documents.map((doc) => doc.publicId),
    row.patientId,
    context,
  );
  if (!sameDisclosureDocuments(packet.documents, current))
    throw new Error(
      "Selected Document Metadata Changed; Propose And Review A New Selection",
    );
}
export const disclosureRepository = {
  record(input: DisclosureInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "records");
    const data = disclosureSchema.parse(input);
    return records.transact(context, key, data, undefined, (state) => {
      const patient = patientRepository.get(context, data.patientId),
        reviewer = disclosureReviewers(context).find(
          (profile) => profile.id === data.reviewerId,
        );
      if (!patient) throw new Error("Patient Not Found In This Workspace");
      if (!reviewer)
        throw new Error("Sharing Reviewer Is Unavailable In This Clinic");
      return {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-DSR-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        patientName:
          patient.recordedName ??
          patient.identityDescription ??
          "Patient Context",
        reviewerName: reviewer.name,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        packets: [],
        events: [],
      };
    });
  },
  propose(
    id: string,
    input: DisclosurePacketInput,
    expectedVersion: number,
    reason: string,
    context: LocalActionContext,
    key: string,
  ) {
    const data = disclosurePacketSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "packet", id, data, expectedVersion, reason },
      undefined,
      (state) => {
        const row = disclosuresFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Sharing Request Not Found In This Workspace");
        ownReview(row, context);
        if (expectedVersion > 0 && !reason.trim())
          throw new Error("Enter A Selection Change Reason");
        const current = selectLocalSourceDocuments(
          data.documents.map((doc) => doc.publicId),
          row.patientId,
          context,
        );
        if (!sameDisclosureDocuments(data.documents, current))
          throw new Error("Selected Documents Changed; Reload Before Saving");
        return {
          ...row,
          packets: appendVersion(row.packets, expectedVersion, {
            ...data,
            documents: structuredClone(current),
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(expectedVersion ? { changeReason: reason.trim() } : {}),
          }),
        };
      },
    );
  },
  freeze(
    id: string,
    expectedVersion: number,
    context: LocalActionContext,
    key: string,
  ) {
    return records.transact(
      context,
      key,
      { op: "freeze", id, expectedVersion },
      undefined,
      (state) => {
        const row = disclosuresFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Sharing Request Not Found In This Workspace");
        ownReview(row, context);
        currentDocuments(row, context);
        const packets = recordLatestVersionFact(
          row.packets,
          expectedVersion,
          "frozenAt",
          new Date().toISOString(),
        );
        return {
          ...row,
          packets: packets.map((packet) =>
            packet.version === expectedVersion
              ? { ...packet, frozenBy: context.actorId }
              : packet,
          ),
        };
      },
    );
  },
  activity(
    id: string,
    input: DisclosureActivityInput,
    expectedVersion: number,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    const data = disclosureActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedVersion, expectedEvents },
      undefined,
      (state) => {
        const row = disclosuresFor(state, context).find(
            (row) => row.publicId === id,
          ),
          packet = row?.packets.find(
            (packet) => packet.version === expectedVersion,
          );
        if (
          !row ||
          (!packet && !(data.kind === "exception" && expectedVersion === 0))
        )
          throw new Error("Record A Sharing Selection First");
        if (row.events.length !== expectedEvents)
          throw new Error("Sharing Review Changed; Load The Current Record");
        if (data.kind !== "exception") ownReview(row, context);
        if (
          row.packets.at(-1)?.version !== expectedVersion &&
          !["receipt_account", "exception"].includes(data.kind)
        )
          throw new Error(
            "Review The Latest Selection For New Verification, Approval Or Release Accounts",
          );
        if (
          ((["identity_check", "authority_check", "restriction_check"].includes(
            data.kind,
          ) &&
            data.result === "satisfied") ||
            data.kind === "approved") &&
          data.recipientContext !== packet!.recipientContext
        )
          throw new Error(
            "The Satisfied Check Or Approval Must Concern This Selection Recipient; Record A Concern For A Mismatch",
          );
        if (
          [
            "identity_check",
            "authority_check",
            "restriction_check",
            "approved",
            "release_account",
          ].includes(data.kind) &&
          !packet!.frozenAt
        )
          throw new Error("Freeze The Exact Selection Before Reviewing It");
        const checks = disclosureChecks(row, expectedVersion),
          checkIds = checks.flatMap((check) => (check ? [check.publicId] : []));
        if (
          data.kind === "approved" &&
          (checks.some((check) => check?.result !== "satisfied") ||
            checkIds.length !== 3)
        )
          throw new Error(
            "Record Satisfied Recipient, Authority And Restriction Review Accounts First",
          );
        if (["approved", "release_account"].includes(data.kind))
          currentDocuments(row, context, expectedVersion);
        const decision = disclosureDecision(row, expectedVersion);
        if (data.kind === "release_account") {
          if (
            decision?.kind !== "approved" ||
            JSON.stringify(decision.verificationIds) !==
              JSON.stringify(checkIds) ||
            checks.some((check) => check?.result !== "satisfied")
          )
            throw new Error(
              "Record A Current Approval For This Exact Selection And Verification Basis",
            );
          if (data.recipientContext !== packet!.recipientContext)
            throw new Error(
              "The Release Account Must Name The Approved Recipient Context; Record An Exception For A Mismatch",
            );
        }
        if (
          data.kind === "receipt_account" &&
          !row.events.some(
            (event) =>
              event.publicId === data.relatedReleaseId &&
              event.kind === "release_account" &&
              event.packetVersion === expectedVersion,
          )
        )
          throw new Error(
            "Receipt Must Link To A Release Of This Selection Version",
          );
        return {
          ...row,
          events: [
            ...row.events,
            {
              ...data,
              publicId: row.publicId + "-A" + (row.events.length + 1),
              packetVersion: expectedVersion,
              recordedAt: new Date().toISOString(),
              recordedBy: context.actorId,
              ...(data.kind === "approved"
                ? { verificationIds: checkIds }
                : {}),
              ...(data.kind === "release_account"
                ? { decisionId: decision!.publicId }
                : {}),
            },
          ],
        };
      },
    );
  },
};
