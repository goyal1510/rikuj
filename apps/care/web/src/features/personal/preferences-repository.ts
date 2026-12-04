"use client";
import {
  personalTableDefaultsSchema,
  defaultPersonalPreferences,
  type PersonalTableDefaults,
  type PersonalPreferences,
} from "@rikuj/care-contracts/personal-preferences-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalContext,
  type LocalActionContext,
} from "../local/action-context";
type State = {
  version: 1;
  byActor: Record<string, PersonalPreferences>;
  receipts: Record<string, { signature: string; actorId: string }>;
};
const initial: State = { version: 1, byActor: {}, receipts: {} };
export const personalPreferencesStore = createBrowserStore(
  "rikuj.personal.preferences.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 && state.byActor && state.receipts
      ? state
      : initial;
  },
);
export function userTableDefaults(
  state: State,
  actorId: string,
): PersonalPreferences {
  const value = state.byActor[actorId];
  const data = personalTableDefaultsSchema.safeParse(
    value ? { pageSize: value.pageSize, density: value.density } : undefined,
  );
  return value &&
    data.success &&
    Number.isSafeInteger(value.revision) &&
    value.revision >= 0
    ? { ...data.data, revision: value.revision }
    : defaultPersonalPreferences;
}
export const personalPreferencesRepository = {
  save(
    input: PersonalTableDefaults,
    expectedRevision: number,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalContext(context);
    const data = personalTableDefaultsSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = personalPreferencesStore.read();
    const signature = JSON.stringify({
      data,
      expectedRevision,
      actorId: context.actorId,
    });
    const prior = state.receipts[key];
    if (prior) {
      if (prior.signature !== signature || prior.actorId !== context.actorId)
        throw new Error(
          "Save Reference Was Used For Different Personal Preferences",
        );
      return userTableDefaults(state, context.actorId);
    }
    const current = userTableDefaults(state, context.actorId);
    if (current.revision !== expectedRevision)
      throw new Error("Preferences Changed; Reload The Current Settings");
    if (current.revision === Number.MAX_SAFE_INTEGER)
      throw new Error("Preference Revision Exceeds Supported Range");
    const next = { ...data, revision: current.revision + 1 };
    personalPreferencesStore.write({
      ...state,
      byActor: { ...state.byActor, [context.actorId]: next },
      receipts: {
        ...state.receipts,
        [key]: { signature, actorId: context.actorId },
      },
    });
    return next;
  },
};
