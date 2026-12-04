"use client";
import {
  assignmentInputSchema,
  type AssignmentInput,
  type AssignmentView,
} from "@rikuj/care-contracts/assignment-view";
import { appendVersion } from "@rikuj/values/version-history";
import {
  createLocalRecordStore,
  type LocalRecordRevision,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { engagementStore } from "./engagement-repository";
import { directoryRepository } from "../directories/local-repository";
type State = LocalRecordState<AssignmentView>;
const records = createLocalRecordStore<AssignmentView>({
  storageKey: "rikuj.local.assignments.v1",
  duty: "operations",
  canRead: (row, context) => inLocalScope(row, context),
  unavailable: "Assignment Is Unavailable",
});
export const assignmentStore = records.store;
export function assignmentsFor(state: State, context: LocalActionContext) {
  return records.readable(state, context);
}
export const assignmentRepository = {
  save(
    input: AssignmentInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = assignmentInputSchema.parse(input);
    return records.transact(context, key, data, current, (state) => {
      const prior = current
        ? assignmentsFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (current && !prior)
        throw new Error("Assignment Is Unavailable In This Clinic");
      if (
        prior &&
        (prior.versions.at(-1)!.engagementId !== data.engagementId ||
          prior.versions.at(-1)!.engagementVersion !== data.engagementVersion)
      )
        throw new Error(
          "Keep The Original Engagement Version; Record A Separate Assignment For A Different Basis",
        );
      const engagement = engagementStore
          .read()
          .rows.find(
            (row) =>
              row.publicId === data.engagementId &&
              row.organizationId === context.organizationId,
          ),
        basis = engagement?.versions.find(
          (version) => version.version === data.engagementVersion,
        );
      if (!basis || !basis.facilityIds.includes(context.facilityId))
        throw new Error("Engagement Version Is Unavailable For This Clinic");
      if (!directoryRepository.get("professionals", basis.personId, context))
        throw new Error("Person Is Unavailable In This Clinic");
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      const row: AssignmentView = {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-ASN-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            personId: basis.personId,
            personName: basis.personName,
            engagementDesignation: basis.designation,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
            ...(current ? { changeReason: current.reason.trim() } : {}),
          },
        ),
      };
      return row;
    });
  },
};
