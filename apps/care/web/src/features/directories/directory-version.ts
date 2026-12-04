import {
  directoryInput,
  type DirectoryEntry,
} from "@rikuj/care-contracts/directory-view";
/** Snapshots are retained before changes. Their own recording time comes from the earlier change TO that revision, never the later capture time. */
export function directoryVersion(entry: DirectoryEntry, version: number) {
  if (!Number.isSafeInteger(version) || version < 1 || version > entry.revision)
    return undefined;
  const value =
    version === entry.revision
      ? directoryInput(entry)
      : entry.history.find((change) => change.revision === version)?.before;
  if (!value) return undefined;
  const recorded = entry.history.find(
    (change) => change.revision === version - 1,
  );
  return {
    value,
    version,
    recordedAt: version === 1 ? entry.createdAt : recorded?.at,
    recordedBy: version === 1 ? entry.createdBy : recorded?.actorId,
  };
}
