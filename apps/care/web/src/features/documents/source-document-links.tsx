"use client";
import type { SourceDocumentSnapshot } from "@rikuj/care-contracts/source-evidence-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
export function SourceDocumentLinks({
  documents,
  emptyText,
}: {
  documents: SourceDocumentSnapshot[];
  emptyText?: string;
}) {
  if (!documents.length)
    return emptyText ? (
      <p className="text-sm text-muted-foreground">{emptyText}</p>
    ) : null;
  return (
    <ul className="grid gap-2">
      {documents.map((document) => (
        <li key={document.publicId}>
          <WorkspaceLink
            className="text-primary hover:underline"
            href={pageRegistry.build("records.document", {
              document: document.publicId,
            })}
          >
            {document.name}
          </WorkspaceLink>
        </li>
      ))}
    </ul>
  );
}
