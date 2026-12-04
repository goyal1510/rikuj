"use client";
import { replayLocalReceipt } from "./replay-receipt";
import { createBrowserStore } from "./browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "./action-context";
export type SourceWorkRow = {
  publicId: string;
  organizationId: string;
  facilityId: string;
};
export type SourceWorkState<Row extends SourceWorkRow> = {
  version: 1;
  next: number;
  rows: Row[];
  receipts: Record<string, { signature: string; id: string }>;
};
/** Browser-local receipt/retry plumbing only. Domains own schemas, dependencies, history and allowed actions. */
export function createSourceWorkStore<Row extends SourceWorkRow>(
  storageKey: string,
  unavailableMessage: string,
) {
  type State = SourceWorkState<Row>;
  const initial: State = { version: 1, next: 1, rows: [], receipts: {} };
  const store = createBrowserStore<State>(storageKey, initial, (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  });
  function transact(
    context: LocalActionContext,
    key: string,
    input: unknown,
    change: (state: State) => { state: State; row: Row },
  ) {
    assertLocalDuty(context, "finance");
    if (!key) throw new Error("A Save Reference Is Required");
    const state = store.read(),
      signature = JSON.stringify({ context, input }),
      prior = state.receipts[key];
    const replay = replayLocalReceipt(
      prior,
      signature,
      (id) =>
        state.rows.find(
          (row) => row.publicId === id && inLocalScope(row, context),
        ),
      unavailableMessage,
    );
    if (replay) return replay;
    const result = change(state);
    store.write({
      ...result.state,
      receipts: {
        ...state.receipts,
        [key]: { signature, id: result.row.publicId },
      },
    });
    return result.row;
  }
  return { store, transact };
}
