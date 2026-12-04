"use client";
import {
  connectionSchema,
  deliveryCaseSchema,
  deliveryAccountSchema,
  type ConnectionInput,
  type ConnectionView,
  type DeliveryCaseInput,
  type DeliveryAccountInput,
  type DeliveryCaseView,
} from "@rikuj/care-contracts/connection-view";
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
const connections = createLocalRecordStore<ConnectionView>({
  storageKey: "rikuj.local.connection-metadata.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Connection Metadata Is Unavailable",
});
const exceptions = createLocalRecordStore<DeliveryCaseView>({
  storageKey: "rikuj.local.delivery-exceptions.v1",
  duty: "operations",
  canRead: inLocalScope,
  unavailable: "Delivery Exception Is Unavailable",
});
export const connectionStore = connections.store,
  deliveryCaseStore = exceptions.store;
export const connectionsFor = (
  state: LocalRecordState<ConnectionView>,
  context: LocalActionContext,
) => connections.readable(state, context);
export const deliveryCasesFor = (
  state: LocalRecordState<DeliveryCaseView>,
  context: LocalActionContext,
) => exceptions.readable(state, context);
export const connectionRepository = {
  save(
    input: ConnectionInput,
    context: LocalActionContext,
    key: string,
    current?: { id: string; expectedVersion: number },
  ) {
    assertLocalDuty(context, "operations");
    const data = connectionSchema.parse(input);
    return connections.transact(
      context,
      key,
      { op: "save", data, current },
      undefined,
      (state) => {
        const prior = current
          ? connectionsFor(state, context).find(
              (r) => r.publicId === current.id,
            )
          : undefined;
        if (current && !prior)
          throw new Error("Connection Metadata Not Found In This Workspace");
        if (prior && !data.changeReason)
          throw new Error("Explain The Connection Metadata Change");
        return {
          publicId:
            prior?.publicId ??
            `${context.organizationId === "savera" ? "SVR" : "RVB"}-IFC-${String(state.next).padStart(8, "0")}`,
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
};
export const deliveryCaseRepository = {
  record(input: DeliveryCaseInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = deliveryCaseSchema.parse(input);
    return exceptions.transact(
      context,
      key,
      { op: "record", data },
      undefined,
      (state) => {
        const connection = connectionsFor(connectionStore.read(), context).find(
            (r) => r.publicId === data.connectionId,
          ),
          version = connection?.versions.find(
            (v) => v.version === data.connectionVersion,
          );
        if (
          !version ||
          connection?.versions.at(-1)?.version !== data.connectionVersion
        )
          throw new Error("Select The Current Connection Metadata Version");
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-IEX-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          connectionSnapshot: structuredClone(version),
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
          events: [],
        };
      },
    );
  },
  activity(
    id: string,
    input: DeliveryAccountInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    const data = deliveryAccountSchema.parse(input);
    return exceptions.transact(
      context,
      key,
      { op: "account", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = deliveryCasesFor(state, context).find(
          (r) => r.publicId === id,
        );
        if (!row)
          throw new Error("Delivery Exception Not Found In This Workspace");
        if (
          !Number.isSafeInteger(expectedEvents) ||
          row.events.length !== expectedEvents
        )
          throw new Error("Delivery History Changed; Reload Before Saving");
        const related = data.relatedActivityId
          ? row.events.find((e) => e.publicId === data.relatedActivityId)
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error(
            "Related Source Account Does Not Belong To This Exchange",
          );
        if (
          data.kind === "receipt" &&
          related &&
          !["confirmation", "attempt"].includes(related.kind)
        )
          throw new Error(
            "Receipt Must Link To Its Exact Confirmation Or Attempt",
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
