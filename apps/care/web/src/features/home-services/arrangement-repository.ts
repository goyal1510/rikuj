"use client";
import {
  homeArrangementSchema,
  type HomeArrangementInput,
  type HomeArrangementView,
} from "@rikuj/care-contracts/home-arrangement-view";
import { homeRequestLatestDecision } from "@rikuj/care-contracts/home-request-view";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordState,
  type LocalRecordRevision,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { patientRepository } from "../patients/local-repository";
import { homeRequestStore, homeRequestsFor } from "./request-repository";
const records = createLocalRecordStore<HomeArrangementView>({
  storageKey: "rikuj.local.home-arrangements.v1",
  duty: "operations",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    (!row.versions.at(-1)?.patientId ||
      Boolean(
        patientRepository.get(context, row.versions.at(-1)?.patientId ?? ""),
      )),
  unavailable: "Service Arrangement Is Unavailable",
});
export const homeArrangementStore = records.store;
export const homeArrangementsFor = (
  state: LocalRecordState<HomeArrangementView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const homeArrangementRepository = {
  save(
    input: HomeArrangementInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = homeArrangementSchema.parse(input);
    return records.transact(context, key, data, current, (state) => {
      const request = homeRequestsFor(homeRequestStore.read(), context).find(
        (row) => row.publicId === data.requestId,
      );
      if (!request)
        throw new Error("Home-Service Request Not Found In This Workspace");
      if (request.events.length !== data.requestEventCount)
        throw new Error(
          "Request Changed; Load The Current Request Before Saving",
        );
      const prior = current
        ? homeArrangementsFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (current && !prior)
        throw new Error("Service Arrangement Not Found In This Workspace");
      if (prior && prior.requestId !== data.requestId)
        throw new Error("An Arrangement Cannot Move To A Different Request");
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      const decision = homeRequestLatestDecision(request);
      if (!prior && decision?.kind !== "acceptance_account")
        throw new Error(
          "Record And Review The Request Acceptance Account First",
        );
      return {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-HSA-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        requestId: request.publicId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            requestTitle: request.title,
            patientId: request.patientId,
            patientName: request.patientName,
            requestDecisionSnapshot: decision
              ? {
                  publicId: decision.publicId,
                  kind: decision.kind,
                  scopeText: decision.scopeText,
                  responsibleContext: decision.responsibleContext,
                  instructionContext: decision.instructionContext,
                }
              : undefined,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
    });
  },
};
