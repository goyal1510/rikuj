"use client";
import { useRef, useState } from "react";
import { FormSection, FormField } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { Input } from "@rikuj/ui/input";
import { ErrorState, EmptyState } from "@rikuj/ui/page-state";
import { StatusBadge } from "@rikuj/ui/chips";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { documentStore, type LocalDocument } from "./local-repository";
import { useDocumentDownload } from "./use-document-download";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientRepository } from "../patients/local-repository";
import {
  validateLocalFile,
  putLocalFile,
  hashLocalFile,
  allowedDocumentTypes,
} from "./local-file-store";
export function DocumentPanel({
  patientId,
  consultationId,
}: {
  patientId: string;
  consultationId?: string;
}) {
  const w = useWorkspace();
  const download = useDocumentDownload();
  const state = documentStore.useValue();
  const [file, setFile] = useState<File>();
  const [purpose, setPurpose] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const command = useRef(crypto.randomUUID());
  const busyRef = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const clearDirty = useUnsavedChanges(Boolean(file) || Boolean(purpose));
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const patient = patientRepository.get(context, patientId);
  const rows = state.documents.filter(
    (item) =>
      item.organizationId === context.organizationId &&
      item.facilityId === context.facilityId &&
      item.patientId === patientId &&
      (!consultationId ||
        !item.consultationId ||
        item.consultationId === consultationId),
  );
  const canUpload =
    w.profile.id === "doctor" ||
    w.displayContext.capabilities.has("care.registration.create");
  if (!patient) return null;
  return (
    <FormSection title="Documents">
      {(error || download.error) && (
        <ErrorState title={error || download.error} />
      )}
      <div className="grid gap-3">
        {rows.length ? (
          rows.map((item) => (
            <div
              key={item.publicId}
              className="flex flex-wrap items-center justify-between gap-3 rounded-md border p-4"
            >
              <div className="grid min-w-0 gap-1">
                <WorkspaceLink
                  className="break-all text-sm font-medium text-primary hover:underline"
                  href={pageRegistry.build("records.document", {
                    document: item.publicId,
                  })}
                >
                  {item.name}
                </WorkspaceLink>
                <span className="text-xs text-muted-foreground">
                  {item.purpose} · {Math.ceil(item.size / 1024)} KB
                </span>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge tone="neutral">Received</StatusBadge>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={Boolean(download.busyId)}
                  onClick={() => download.start(item.publicId)}
                >
                  Download
                </Button>
              </div>
            </div>
          ))
        ) : (
          <EmptyState title="No Documents Added" />
        )}
      </div>
      {canUpload && (
        <form
          className="grid gap-4 rounded-md border border-dashed p-4"
          onSubmit={async (event) => {
            event.preventDefault();
            if (busyRef.current) return;
            try {
              setError("");
              if (!file) throw new Error("Choose A File");
              if (!purpose.trim())
                throw new Error("Enter The Document Purpose");
              validateLocalFile(file);
              busyRef.current = true;
              setBusy(true);
              const hash = await hashLocalFile(file);
              const current = documentStore.read();
              if (
                current.documents.some(
                  (item) => item.commandId === command.current,
                )
              )
                return;
              const blobKey = `${context.organizationId}/${context.facilityId}/${patientId}/${command.current}`;
              await putLocalFile(blobKey, file);
              const latest = documentStore.read();
              const record: LocalDocument = {
                ...context,
                patientId,
                consultationId,
                publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-DOC-${String(latest.next).padStart(8, "0")}`,
                name: file.name,
                type: file.type,
                size: file.size,
                hash,
                purpose: purpose.trim(),
                at: new Date().toISOString(),
                blobKey,
                commandId: command.current,
              };
              documentStore.write({
                ...latest,
                next: latest.next + 1,
                documents: [...latest.documents, record],
              });
              clearDirty();
              setFile(undefined);
              setPurpose("");
              if (input.current) input.current.value = "";
              command.current = crypto.randomUUID();
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Save Document",
              );
            } finally {
              busyRef.current = false;
              setBusy(false);
            }
          }}
        >
          <FormField name="documentFile" label="Choose Document">
            {(props) => (
              <Input
                {...props}
                ref={input}
                type="file"
                accept={allowedDocumentTypes.join(",")}
                disabled={busy}
                onChange={(event) => {
                  setFile(event.target.files?.[0]);
                  command.current = crypto.randomUUID();
                }}
              />
            )}
          </FormField>
          <FormField name="documentPurpose" label="Document Purpose">
            {(props) => (
              <Input
                {...props}
                value={purpose}
                disabled={busy}
                onChange={(event) => setPurpose(event.target.value)}
              />
            )}
          </FormField>
          {(file || purpose) && (
            <Button
              type="button"
              variant="ghost"
              className="w-fit"
              disabled={busy}
              onClick={() => {
                setFile(undefined);
                setPurpose("");
                setError("");
                if (input.current) input.current.value = "";
                clearDirty();
                command.current = crypto.randomUUID();
              }}
            >
              Clear Selection
            </Button>
          )}
          <Button className="w-fit" type="submit" disabled={busy}>
            {busy ? "Saving Document…" : "Add Document"}
          </Button>
        </form>
      )}
    </FormSection>
  );
}
