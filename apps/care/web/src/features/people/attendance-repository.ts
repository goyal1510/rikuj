"use client";
import {
  workforceAttendanceSchema,
  type WorkforceAttendanceInput,
  type WorkforceAttendanceView,
} from "@rikuj/care-contracts/workforce-attendance-view";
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
import { directoryRepository } from "../directories/local-repository";
import { assignmentStore } from "./assignment-repository";
type State = LocalRecordState<WorkforceAttendanceView>;
const records = createLocalRecordStore<WorkforceAttendanceView>({
  storageKey: "rikuj.local.workforce-attendance.v1",
  duty: "operations",
  canRead: (row, context) => inLocalScope(row, context),
  unavailable: "Attendance Source Is Unavailable",
});
export const workforceAttendanceStore = records.store;
export function workforceAttendanceFor(
  state: State,
  context: LocalActionContext,
) {
  return records.readable(state, context);
}
export const workforceAttendanceRepository = {
  save(
    input: WorkforceAttendanceInput,
    context: LocalActionContext,
    key: string,
    current?: LocalRecordRevision,
  ) {
    assertLocalDuty(context, "operations");
    const data = workforceAttendanceSchema.parse(input);
    return records.transact(context, key, data, current, (state) => {
      const prior = current
        ? workforceAttendanceFor(state, context).find(
            (row) => row.publicId === current.id,
          )
        : undefined;
      if (
        current &&
        (!prior || prior.versions.at(-1)!.personId !== data.personId)
      )
        throw new Error(
          "Attendance Source Is Unavailable For This Person And Clinic",
        );
      const person = directoryRepository.get(
        "professionals",
        data.personId,
        context,
      );
      if (!person || person.revision !== data.personRevision)
        throw new Error(
          "Person Record Changed Or Is Unavailable; Reload Before Saving",
        );
      const assignment = data.assignmentId
        ? assignmentStore
            .read()
            .rows.find(
              (row) =>
                row.publicId === data.assignmentId &&
                inLocalScope(row, context),
            )
            ?.versions.find(
              (version) => version.version === data.assignmentVersion,
            )
        : undefined;
      if (
        data.assignmentId &&
        (!assignment || assignment.personId !== person.publicId)
      )
        throw new Error(
          "Assignment Version Is Unavailable For This Person And Clinic",
        );
      if (current && !current.reason.trim())
        throw new Error("Enter A Change Reason");
      const row: WorkforceAttendanceView = {
        publicId:
          prior?.publicId ??
          `${context.organizationId === "savera" ? "SVR" : "RVB"}-WAT-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        versions: appendVersion(
          prior?.versions ?? [],
          current?.expectedVersion ?? 0,
          {
            ...data,
            personName: person.name,
            assignmentResponsibility: assignment?.responsibility,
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
