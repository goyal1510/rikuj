"use client";
import { initialHelpRequests } from "./help-request-fixtures";
import {
  helpRequestSchema,
  helpRequestActivitySchema,
  type HelpRequestInput,
  type HelpRequestView,
} from "@rikuj/care-contracts/help-request-view";
import {
  createLocalRecordStore,
  type LocalRecordState,
} from "../local/record-store";
import {
  assertLocalContext,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { pageRegistry } from "../../config/navigation";
import {
  displayCapabilities,
  displayPresets,
  enabledModules,
} from "../../config/workspace";
export function helpRequestPages(context: LocalActionContext) {
  assertLocalContext(context);
  const display = {
    development: process.env.NODE_ENV === "development",
    capabilities: displayCapabilities(context.actorId),
    presets: displayPresets(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  return pageRegistry
    .pages()
    .filter(
      (page) =>
        !page.path.includes("[") &&
        page.availability === "enabled" &&
        pageRegistry.isVisible(page.key, display),
    );
}
const records = createLocalRecordStore<HelpRequestView>({
  initialRecords: initialHelpRequests(),
  storageKey: "rikuj.personal.help-requests.v1",
  duty: null,
  canRead: (row, context) =>
    row.actorId === context.actorId && inLocalScope(row, context),
  unavailable: "Support Request Is Unavailable",
});
export const helpRequestStore = records.store;
export const helpRequestsFor = (
  state: LocalRecordState<HelpRequestView>,
  context: LocalActionContext,
) => {
  assertLocalContext(context);
  return records.readable(state, context);
};
export const helpRequestRepository = {
  save(input: HelpRequestInput, context: LocalActionContext, key: string) {
    const data = helpRequestSchema.parse(input);
    return records.transact(
      context,
      key,
      { op: "save", data },
      undefined,
      (state) => {
        if (
          data.pageKey &&
          !helpRequestPages(context).some((page) => page.key === data.pageKey)
        )
          throw new Error("Choose An Available Page In This Workspace");
        const at = new Date().toISOString();
        return {
          ...data,
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-HLP-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          actorId: context.actorId,
          state: "open",
          revision: 1,
          createdAt: at,
          updatedAt: at,
          events: [
            {
              kind: "created",
              bodyText: data.bodyText,
              recordedAt: at,
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
  activity(
    id: string,
    kind: "note" | "withdraw" | "reopen",
    body: string,
    expectedRevision: number,
    context: LocalActionContext,
    key: string,
  ) {
    const { bodyText } = helpRequestActivitySchema.parse({
      kind,
      bodyText: body,
      expectedRevision,
    });
    return records.transact(
      context,
      key,
      { op: "activity", id, kind, bodyText, expectedRevision },
      undefined,
      (state) => {
        const row = helpRequestsFor(state, context).find(
          (row) => row.publicId === id,
        );
        if (!row) throw new Error("Support Request Is Unavailable");
        if (
          !Number.isSafeInteger(expectedRevision) ||
          row.revision !== expectedRevision
        )
          throw new Error("Request Changed; Reopen Before Saving");
        if (kind === "reopen" && row.state !== "withdrawn")
          throw new Error("This Request Is Already Open");
        if (kind !== "reopen" && row.state !== "open")
          throw new Error("Reopen This Request Before Adding Work");
        const at = new Date().toISOString();
        return {
          ...row,
          state:
            kind === "withdraw"
              ? "withdrawn"
              : kind === "reopen"
                ? "open"
                : row.state,
          revision: row.revision + 1,
          updatedAt: at,
          events: [
            ...row.events,
            {
              kind:
                kind === "withdraw"
                  ? "withdrawn"
                  : kind === "reopen"
                    ? "reopened"
                    : "note",
              bodyText,
              recordedAt: at,
              recordedBy: context.actorId,
            },
          ],
        };
      },
    );
  },
};
