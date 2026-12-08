"use client";

import {
  useCallback,
  createContext,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from "react";
import { installReviewData, useReviewDataReady } from "../review-data";
import { createNavigationDrafts } from "./navigation-drafts";
import { directoryStore } from "../directories/local-repository";
import { createBrowserStore } from "../local/browser-store";
import {
  displayCapabilities,
  displayPresets,
  enabledModules,
  facilities,
  initialWorkspace,
  organizations,
  profiles,
  resolveWorkspace,
  type WorkspaceState,
} from "../../config/workspace";

export const workspaceStore = createBrowserStore(
  "rikuj.workspace.v1",
  initialWorkspace,
  resolveWorkspace,
);
type WorkspaceContextValue = ReturnType<typeof useWorkspaceState>;
const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

function useWorkspaceState() {
  const state = workspaceStore.useValue();
  const hydrated = workspaceStore.useHydrated();
  const examplesReady = useReviewDataReady();
  useEffect(() => {
    installReviewData();
  }, []);
  const ready = hydrated && examplesReady;
  const dirty = useRef(createNavigationDrafts());
  const profile = profiles.find((item) => item.id === state.profileId)!;
  const directory = directoryStore.useValue();
  const nameFor = (id: string, fallback: string) =>
    directory.entries.find(
      (entry) => entry.kind === "facilities" && entry.facilityIds.includes(id),
    )?.name ?? fallback;
  const sourceFacility = facilities.find(
    (item) => item.id === state.facilityId,
  )!;
  const facility = {
    ...sourceFacility,
    name: nameFor(sourceFacility.id, sourceFacility.name),
  };
  const organization = organizations.find(
    (item) => item.id === facility.organization,
  )!;
  const availableFacilities = facilities
    .filter((item) =>
      (profile.facilities as readonly string[]).includes(item.id),
    )
    .map((item) => ({ ...item, name: nameFor(item.id, item.name) }));
  const canNavigate = () =>
    dirty.current.canLeave(() => window.confirm("Discard Unsaved Changes?"));
  useEffect(() => {
    const unload = (event: BeforeUnloadEvent) => {
      if (dirty.current.hasChanges()) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", unload);
    return () => window.removeEventListener("beforeunload", unload);
  }, []);
  const registerDirty = useCallback(
    (id: string, value: boolean, onDiscard?: () => void) => {
      dirty.current.register(id, value, onDiscard);
    },
    [],
  );
  return {
    state,
    ready,
    profile,
    facility,
    organization,
    availableFacilities,
    displayContext: {
      development: process.env.NODE_ENV === "development",
      capabilities: displayCapabilities(profile.id),
      presets: displayPresets(profile.id),
      modules: enabledModules(facility.id),
    },
    scopeKey: `${profile.id}/${organization.id}/${facility.id}`,
    setDirty: registerDirty,
    canNavigate,
    selectFacility: (id: string) => {
      if (
        id === facility.id ||
        !availableFacilities.some((item) => item.id === id)
      )
        return;
      if (canNavigate()) {
        workspaceStore.update((current) =>
          resolveWorkspace({ ...current, facilityId: id }),
        );
      }
    },
    selectProfile: (id: string) => {
      if (canNavigate()) {
        workspaceStore.write(resolveWorkspace({ version: 1, profileId: id }));
      }
    },
  };
}
export function WorkspaceProvider({ children }: { children: ReactNode }) {
  const value = useWorkspaceState();
  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  );
}
export function useWorkspace() {
  const value = useContext(WorkspaceContext);
  if (!value) throw new Error("WorkspaceProvider is required");
  return value;
}
export type { WorkspaceState };
