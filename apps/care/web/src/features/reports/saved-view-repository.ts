"use client";
import {
  reportSelectionSchema,
  savedReportNameSchema,
  type ReportSelection,
  type SavedReportView,
} from "@rikuj/care-contracts/saved-report-view";
import { appendVersion } from "@rikuj/values/version-history";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
type State = {
  version: 1;
  next: number;
  views: SavedReportView[];
  receipts: Record<string, { id: string; signature: string }>;
};
const initial: State = { version: 1, next: 1, views: [], receipts: {} };
export const savedReportStore = createBrowserStore<State>(
  "rikuj.personal.report-views.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.views) && state.receipts
      ? state
      : initial;
  },
);
export function savedReportsFor(state: State, context: LocalActionContext) {
  return state.views.filter(
    (row) => row.actorId === context.actorId && inLocalScope(row, context),
  );
}
function transact(
  context: LocalActionContext,
  key: string,
  input: unknown,
  change: (state: State) => { state: State; row: SavedReportView },
) {
  assertLocalDuty(context, "operations");
  if (!key) throw new Error("A Save Reference Is Required");
  const state = savedReportStore.read(),
    signature = JSON.stringify({ context, input }),
    prior = state.receipts[key];
  if (prior) {
    if (prior.signature !== signature)
      throw new Error("Save Reference Was Used For Different Changes");
    const row = savedReportsFor(state, context).find(
      (row) => row.publicId === prior.id,
    );
    if (!row) throw new Error("Saved View Is Unavailable");
    return row;
  }
  const result = change(state);
  savedReportStore.write({
    ...result.state,
    receipts: {
      ...state.receipts,
      [key]: { id: result.row.publicId, signature },
    },
  });
  return result.row;
}
export const savedReportRepository = {
  save(
    nameInput: string,
    selectionInput: ReportSelection,
    context: LocalActionContext,
    key: string,
  ) {
    const name = savedReportNameSchema.parse(nameInput),
      selection = reportSelectionSchema.parse(selectionInput);
    if (selection.kind === "finance") assertLocalDuty(context, "finance");
    return transact(context, key, { op: "save", name, selection }, (state) => {
      const row: SavedReportView = {
        publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-RPV-${String(state.next).padStart(8, "0")}`,
        organizationId: context.organizationId,
        facilityId: context.facilityId,
        actorId: context.actorId,
        versions: appendVersion<SavedReportView["versions"][number]>([], 0, {
          name,
          selection,
          archived: false,
          recordedAt: new Date().toISOString(),
          recordedBy: context.actorId,
        }),
      };
      return {
        state: { ...state, next: state.next + 1, views: [...state.views, row] },
        row,
      };
    });
  },
  revise(
    id: string,
    expectedVersion: number,
    change: { name?: string; archived?: boolean },
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    const name =
      change.name === undefined
        ? undefined
        : savedReportNameSchema.parse(change.name);
    return transact(
      context,
      key,
      { op: "revise", id, expectedVersion, change: { ...change, name } },
      (state) => {
        const current = savedReportsFor(state, context).find(
            (row) => row.publicId === id,
          ),
          latest = current?.versions.at(-1);
        if (!current || !latest)
          throw new Error("Saved View Not Found For This User And Clinic");
        const row = {
          ...current,
          versions: appendVersion(current.versions, expectedVersion, {
            name: name ?? latest.name,
            selection: latest.selection,
            archived: change.archived ?? latest.archived,
            recordedAt: new Date().toISOString(),
            recordedBy: context.actorId,
          }),
        };
        return {
          state: {
            ...state,
            views: state.views.map((item) =>
              item.publicId === id ? row : item,
            ),
          },
          row,
        };
      },
    );
  },
};
