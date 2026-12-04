"use client";
import {
  directoryInput,
  type DirectoryEntry,
} from "@rikuj/care-contracts/directory-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import { EmptyState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { profiles } from "../../config/workspace";
import { getDirectoryFields } from "./definition";
import { directoryValue } from "./presentation";
export function DirectoryHistory({ entry }: { entry: DirectoryEntry }) {
  const w = useWorkspace();
  const fields = [
    ...getDirectoryFields(entry.kind),
    { name: "status", label: "Directory Status" },
    { name: "notes", label: "Notes" },
  ];
  if (!entry.history.length && !entry.createdAt)
    return <EmptyState title="No Changes Recorded" />;
  const format = (at: string) =>
    new Intl.DateTimeFormat("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: w.facility.timezone,
    }).format(new Date(at));
  const actor = (id?: string) =>
    profiles.find((profile) => profile.id === id)?.name ??
    "Recording Account Unavailable";
  return (
    <ol className="grid gap-3">
      {entry.history
        .slice()
        .reverse()
        .map((change) => {
          const after =
            entry.history.find((next) => next.revision === change.revision + 1)
              ?.before ?? directoryInput(entry);
          const changed = fields.filter(
            (field) =>
              directoryValue(change.before, field.name) !==
              directoryValue(after, field.name),
          );
          return (
            <li
              key={change.revision}
              className="grid gap-2 rounded-md border bg-card p-4 text-sm"
            >
              <p className="flex flex-wrap items-center gap-2 font-medium">
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("directory.version", {
                    kind: entry.kind,
                    entry: entry.publicId,
                    version: String(change.revision),
                  })}
                >
                  Version {change.revision}
                </WorkspaceLink>
                <span>→</span>
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("directory.version", {
                    kind: entry.kind,
                    entry: entry.publicId,
                    version: String(change.revision + 1),
                  })}
                >
                  Version {change.revision + 1}
                </WorkspaceLink>
              </p>
              <p className="text-muted-foreground">
                {actor(change.actorId)} · {format(change.at)}
              </p>
              <dl className="grid gap-2">
                {changed.map((field) => (
                  <div key={field.name}>
                    <dt className="font-medium">{field.label}</dt>
                    <dd className="break-words text-muted-foreground">
                      {directoryValue(change.before, field.name)} →{" "}
                      {directoryValue(after, field.name)}
                    </dd>
                  </div>
                ))}
              </dl>
            </li>
          );
        })}
      {entry.createdAt && (
        <li className="grid gap-1 rounded-md border bg-card p-4 text-sm">
          <p className="font-medium">Entry Added</p>
          <p className="text-muted-foreground">
            {actor(entry.createdBy)} · {format(entry.createdAt)}
          </p>
        </li>
      )}
    </ol>
  );
}
