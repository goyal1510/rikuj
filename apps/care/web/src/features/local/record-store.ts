"use client";
import { createBrowserStore } from "./browser-store";
import {
  assertLocalContext,
  assertLocalDuty,
  type LocalActionContext,
} from "./action-context";
export type LocalRecordRevision = {
  id: string;
  expectedVersion: number;
  reason: string;
};
export type LocalRecordState<Row> = {
  version: 1;
  next: number;
  rows: Row[];
  receipts: Record<string, { id: string; signature: string }>;
};
/** Local fixtures only. Owners retain source validation, scope, immutable history and dependency checks. */
export function createLocalRecordStore<Row extends { publicId: string }>({
  storageKey,
  duty,
  canRead,
  unavailable,
  initialRecords,
}: {
  storageKey: string;
  /** null explicitly permits any valid fixture context; owner read rules still apply. */
  duty: string | null;
  canRead: (row: Row, context: LocalActionContext) => boolean;
  unavailable: string;
  initialRecords?: { rows: Row[]; next: number };
}) {
  type State = LocalRecordState<Row>;
  const initial: State = {
    version: 1,
    next: initialRecords?.next ?? 1,
    rows: initialRecords?.rows ?? [],
    receipts: {},
  };
  const store = createBrowserStore<State>(storageKey, initial, (value) => {
    const state = value as State;
    return state?.version === 1 && Array.isArray(state.rows) && state.receipts
      ? state
      : initial;
  });
  const readable = (state: State, context: LocalActionContext) =>
    state.rows.filter((row) => canRead(row, context));
  function transact<Data>(
    context: LocalActionContext,
    key: string,
    data: Data,
    current: LocalRecordRevision | undefined,
    prepare: (state: State) => Row,
  ) {
    if (duty === null) assertLocalContext(context);
    else assertLocalDuty(context, duty);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = store.read(),
      signature = JSON.stringify({ context, data, current }),
      receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error("Save Reference Was Used For Different Changes");
      const row = readable(state, context).find(
        (row) => row.publicId === receipt.id,
      );
      if (!row) throw new Error(unavailable);
      return row;
    }
    const row = prepare(state);
    if (!canRead(row, context)) throw new Error(unavailable);
    const existing = state.rows.find((item) => item.publicId === row.publicId);
    if (existing && !canRead(existing, context)) throw new Error(unavailable);
    store.write({
      ...state,
      next: existing ? state.next : state.next + 1,
      rows: existing
        ? state.rows.map((item) =>
            item.publicId === row.publicId ? row : item,
          )
        : [...state.rows, row],
      receipts: { ...state.receipts, [key]: { id: row.publicId, signature } },
    });
    return row;
  }
  return { store, readable, transact };
}
