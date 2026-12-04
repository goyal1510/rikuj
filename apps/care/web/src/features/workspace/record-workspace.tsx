"use client";
import {
  createContext,
  useContext,
  useCallback,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import { PageHeadingProvider } from "@rikuj/ui/page-heading-context";
import { pageRegistry } from "../../config/navigation";
import {
  recordContextSources,
  resolveWorkspaceRecord,
  type WorkspaceRecord,
} from "./record-context";
import { useWorkspace } from "./workspace-provider";
const RecordContext = createContext<WorkspaceRecord | null>(null);
const emptySources: readonly (typeof recordContextSources)[string][number][] =
  [];
export const useWorkspaceRecord = () => useContext(RecordContext);
/** Current route/workspace plus its owning record determine all context; child effects cannot publish stale names. */
export function RecordWorkspaceBoundary({ children }: { children: ReactNode }) {
  const path = usePathname(),
    w = useWorkspace(),
    match = pageRegistry.match(path);
  const navigation =
    match && w.ready
      ? pageRegistry.recordNavigation(match.key, match.params, w.displayContext)
      : undefined;
  const sources =
    recordContextSources[navigation?.family ?? ""] ?? emptySources;
  const subscribe = useCallback(
    (notify: () => void) => {
      const stops = sources.map((source) => source.subscribe(notify));
      return () => stops.forEach((stop) => stop());
    },
    [sources],
  );
  const snapshot = useCallback(
    () => JSON.stringify(sources.map((source) => source.snapshot())),
    [sources],
  );
  const serverSnapshot = useCallback(
    () => JSON.stringify(sources.map((source) => source.serverSnapshot())),
    [sources],
  );
  useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  const record = resolveWorkspaceRecord(navigation, {
    actorId: w.profile.id,
    organizationId: w.organization.id,
    facilityId: w.facility.id,
  });
  return (
    <RecordContext.Provider value={record}>
      <PageHeadingProvider
        placement={record ? "shell" : "content"}
        breadcrumbPlacement="shell"
      >
        {children}
      </PageHeadingProvider>
    </RecordContext.Provider>
  );
}
