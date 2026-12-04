"use client";
import {
  homeEquipmentSchema,
  homeEquipmentActivitySchema,
  type HomeEquipmentInput,
  type HomeEquipmentActivityInput,
  type HomeEquipmentView,
} from "@rikuj/care-contracts/home-equipment-view";
import { equipmentAvailability } from "@rikuj/care-contracts/equipment-view";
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
import { equipmentStore, equipmentFor } from "../support/equipment-repository";
import {
  homeServiceStore,
  homeServicesFor,
  homeServicePatientContextAllowed,
} from "./service-repository";
const records = createLocalRecordStore<HomeEquipmentView>({
  storageKey: "rikuj.local.home-equipment.v1",
  duty: "home_service",
  canRead: (row, context) =>
    inLocalScope(row, context) &&
    (!row.serviceId ||
      homeServicePatientContextAllowed(
        homeServiceStore
          .read()
          .rows.find((service) => service.publicId === row.serviceId),
        context,
      )) &&
    (Boolean(
      profiles
        .find((profile) => profile.id === context.actorId)
        ?.capabilities.some((duty) => duty === "operations"),
    ) ||
      Boolean(
        row.serviceId &&
        homeServicesFor(homeServiceStore.read(), context).some(
          (service) => service.publicId === row.serviceId,
        ),
      )),
  unavailable: "Home Equipment Record Is Unavailable",
});
export const homeEquipmentStore = records.store;
export const homeEquipmentFor = (
  state: LocalRecordState<HomeEquipmentView>,
  context: LocalActionContext,
) => records.readable(state, context);
export const homeEquipmentRepository = {
  record(input: HomeEquipmentInput, context: LocalActionContext, key: string) {
    assertLocalDuty(context, "operations");
    const data = homeEquipmentSchema.parse(input);
    return records.transact(context, key, data, undefined, (state) => {
      const service = data.serviceId
          ? homeServicesFor(homeServiceStore.read(), context).find(
              (row) => row.publicId === data.serviceId,
            )
          : undefined,
        version = service?.versions.at(-1);
      if (
        data.serviceId &&
        (!version ||
          version.version !== data.serviceVersion ||
          service!.events.length !== data.serviceEventCount)
      )
        throw new Error(
          "Service Changed Or Is Unavailable; Load The Current Record",
        );
      const unit = data.equipmentId
        ? equipmentFor(equipmentStore.read(), context).find(
            (row) => row.publicId === data.equipmentId,
          )
        : undefined;
      if (
        data.equipmentId &&
        (!unit || unit.events.length !== data.equipmentEventCount)
      )
        throw new Error(
          "Equipment Changed Or Is Unavailable; Load The Current Record",
        );
      return {
        ...data,
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-HES-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        serviceTitle: version?.title,
        patientName: version?.patientName,
        unitSnapshot: unit
          ? {
              name: unit.name,
              identityContext: unit.identityContext,
              assetReference: unit.assetReference,
              assetIssuer: unit.assetIssuer,
              availability: equipmentAvailability(unit),
            }
          : undefined,
        recordedAt: new Date().toISOString(),
        recordedBy: context.actorId,
        events: [],
      };
    });
  },
  activity(
    id: string,
    input: HomeEquipmentActivityInput,
    expectedEvents: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "home_service");
    const data = homeEquipmentActivitySchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "activity", id, data, expectedEvents },
      undefined,
      (state) => {
        const row = homeEquipmentFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row)
          throw new Error("Home Equipment Record Not Found In This Workspace");
        if (row.events.length !== expectedEvents)
          throw new Error("Custody History Changed; Load The Current Record");
        const related = data.relatedActivityId
          ? row.events.find(
              (event) => event.publicId === data.relatedActivityId,
            )
          : undefined;
        if (data.relatedActivityId && !related)
          throw new Error("Related Account Is Not In This Custody History");
        if (data.kind === "receipt" && related && related.kind !== "delivery")
          throw new Error(
            "Recipient Receipt Must Link To Its Delivery Account",
          );
        if (
          data.kind === "return_receipt" &&
          related &&
          related.kind !== "pickup"
        )
          throw new Error("Return Receipt Must Link To Its Pickup Account");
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
