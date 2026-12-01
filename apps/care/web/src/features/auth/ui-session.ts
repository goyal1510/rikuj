"use client";
import { useSyncExternalStore } from "react";
import { previewBusinesses } from "../../config/workspace-fixtures";

/** Local presentation only. Never an Auth session or input to server permissions. */
export const availableProfiles = [
  {
    id: "doctor",
    email: "neha@rikuj.example",
    name: "Dr Nandini Rao",
    role: "Doctor",
    initials: "NR",
    primary: "savera/jaipur-clinic",
  },
  {
    id: "reception",
    email: "anita@rikuj.example",
    name: "Anita Sharma",
    role: "Reception",
    initials: "AS",
    primary: "savera/jaipur-clinic",
  },
  {
    id: "administrator",
    email: "arjun@rikuj.example",
    name: "Arjun Mehta",
    role: "Administrator",
    initials: "AM",
    primary: "savera/jaipur-hospital",
  },
] as const;
const key = "rikuj.ui.profile";
const scopeKey = "rikuj.ui.scope";
const change = "rikuj:ui-profile";
function subscribe(listener: () => void) {
  window.addEventListener(change, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener(change, listener);
    window.removeEventListener("storage", listener);
  };
}
function snapshot() {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}
export function setWorkspaceProfile(id: string | null) {
  if (id !== null && !availableProfiles.some((profile) => profile.id === id))
    throw new Error("Unknown example profile");
  sessionStorage.removeItem(scopeKey);
  if (id === null) sessionStorage.removeItem(key);
  else {
    sessionStorage.setItem(key, id);
    const primary = readPrimary(id);
    if (resolveSelection(primary)) sessionStorage.setItem(scopeKey, primary!);
  }
  window.dispatchEvent(new Event(change));
}
export function useWorkspaceProfile() {
  const id = useSyncExternalStore(subscribe, snapshot, () => null);
  return availableProfiles.find((profile) => profile.id === id) ?? null;
}

function scopeSnapshot() {
  try {
    return sessionStorage.getItem(scopeKey);
  } catch {
    return null;
  }
}
function resolveSelection(value: string | null) {
  const [businessId, facilityId] = (value ?? "").split("/");
  const business = previewBusinesses.find((item) => item.id === businessId);
  return business?.facilities.some((item) => item.id === facilityId)
    ? { businessId: business.id, facilityId: facilityId! }
    : null;
}
export function setWorkspaceSelection(businessId: string, facilityId: string) {
  const value = businessId + "/" + facilityId;
  if (!resolveSelection(value)) throw new Error("Unknown workspace");
  sessionStorage.setItem(scopeKey, value);
  window.dispatchEvent(new Event(change));
}
export function useWorkspaceSelection() {
  return resolveSelection(
    useSyncExternalStore(subscribe, scopeSnapshot, () => null),
  );
}

// Assigned primary context only. User-editable defaults are deferred.
function readPrimary(id: string) {
  return (
    availableProfiles.find((profile) => profile.id === id)?.primary ?? null
  );
}
