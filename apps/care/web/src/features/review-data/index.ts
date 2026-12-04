"use client";
import { useSyncExternalStore } from "react";
import { createBrowserStore } from "../local/browser-store";
import { reviewStores } from "./stores";
import type { ReviewStates } from "./model";
import { addPatients } from "./patients";
import { addClinical } from "./clinical";
import { addFinance } from "./finance";
import { addHospital } from "./hospital";
import { addCoordination } from "./coordination";
import { addResources } from "./resources";
import { addPeople } from "./people";
import { addDiagnostics } from "./diagnostics";
import { addDocuments } from "./documents";
import { addSupplies } from "./supplies";
import { addSupport } from "./support";

export function buildReviewData(): ReviewStates {
  const states = Object.fromEntries(
    Object.entries(reviewStores).map(([name, store]) => [
      name,
      JSON.parse(store.serverSnapshot()),
    ]),
  ) as ReviewStates;
  const people = addPatients(states);
  addClinical(states, people);
  addHospital(states, people);
  addFinance(states, people);
  addCoordination(states, people);
  addSupport(states, people);
  addDocuments(states, people);
  addDiagnostics(states, people);
  addSupplies(states, people);
  addPeople(states);
  addResources(states);
  return states;
}

function identity(row: unknown): string {
  if (!row || typeof row !== "object") return JSON.stringify(row);
  const value = row as Record<string, unknown>;
  if (value.publicId) return String(value.publicId);
  if (value.id) return String(value.id);
  if (value.caseId) return `${value.caseId}/${value.billId ?? ""}`;
  return JSON.stringify(row);
}

/** Add missing fixtures only. Existing records, histories, receipts and preferences win. */
export function mergeReviewState<T extends object>(current: T, examples: T): T {
  const result: Record<string, unknown> = { ...current } as Record<
    string,
    unknown
  >;
  let next = typeof result.next === "number" ? result.next : 1;
  for (const [field, value] of Object.entries(examples)) {
    const existing = result[field];
    if (!Array.isArray(value) || !Array.isArray(existing)) continue;
    const seen = new Set(existing.map(identity));
    const additions = value.filter((row) => !seen.has(identity(row)));
    result[field] = [...existing, ...additions];
    for (const row of [...existing, ...additions]) {
      const id =
        row && typeof row === "object" ? (row.publicId ?? row.id) : undefined;
      const suffix =
        typeof id === "string" ? Number(id.split("-").at(-1)) : NaN;
      if (Number.isSafeInteger(suffix)) next = Math.max(next, suffix + 1);
    }
  }
  if (typeof result.next === "number") result.next = next;
  if (result.next && typeof result.next === "object") {
    const counters = { ...(result.next as Record<string, number>) };
    for (const value of Object.values(result))
      if (Array.isArray(value))
        for (const row of value) {
          if (row?.organizationId && row?.publicId) {
            const suffix = Number(String(row.publicId).split("-").at(-1));
            if (Number.isSafeInteger(suffix))
              counters[row.organizationId] = Math.max(
                counters[row.organizationId] ?? 1,
                suffix + 1,
              );
          }
        }
    result.next = counters;
  }
  return result as T;
}

const installation = createBrowserStore(
  "rikuj.review-data.v1",
  { installed: false },
  (value) => ({
    installed: Boolean((value as { installed?: boolean })?.installed),
  }),
);
let installedInThisTab = false;
const readyListeners = new Set<() => void>();
const subscribeReady = (listener: () => void) => {
  readyListeners.add(listener);
  return () => {
    readyListeners.delete(listener);
  };
};
export function useReviewDataReady() {
  return useSyncExternalStore(
    subscribeReady,
    () => installedInThisTab,
    () => false,
  );
}
export function installReviewData() {
  if (installedInThisTab) return;
  if (!installation.read().installed) {
    const examples = buildReviewData();
    let persisted = true;
    for (const name of Object.keys(reviewStores) as (keyof ReviewStates)[]) {
      const store = reviewStores[name];
      // Registry dispatch is heterogeneous; fixture builders use each exact owning state.
      const current = store.read();
      const merged = mergeReviewState(current, examples[name]);
      if (JSON.stringify(current) !== JSON.stringify(merged))
        persisted = store.write(merged as never) && persisted;
    }
    if (persisted) installation.write({ installed: true });
  }
  installedInThisTab = true;
  readyListeners.forEach((listener) => listener());
}
