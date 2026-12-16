"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { directoryVersion } from "./directory-version";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  directoryInput,
  directoryInputSchema,
  type DirectoryEntry,
} from "@rikuj/care-contracts/directory-view";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage, ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { directoryStore } from "./local-repository";
import { parseDirectoryKind, getDirectoryFields } from "./definition";
import { DirectoryHistory } from "./directory-history";
import { directoryValue } from "./presentation";
import { DirectoryFields } from "./directory-fields";
import { directoryRepository } from "./local-repository";
import { pageRegistry } from "../../config/navigation";
type Section = "overview" | "history" | "edit";
export function DirectoryDetail({
  kind: rawKind,
  publicId,
  section = "overview",
  version,
}: {
  kind: string;
  publicId: string;
  section?: Section;
  version?: number;
}) {
  const context = useLocalActionContext(),
    state = directoryStore.useValue(),
    kind = parseDirectoryKind(rawKind);
  const entry = state.entries.find(
    (item) =>
      item.kind === kind &&
      item.publicId === publicId &&
      item.organizationId === context.organizationId &&
      item.facilityIds.includes(context.facilityId),
  );
  if (
    !kind ||
    !entry ||
    (version !== undefined && !directoryVersion(entry, version))
  )
    return (
      <UnavailablePage title="Directory Entry Not Available In This Workspace" />
    );
  return (
    <DirectoryDetailBody
      key={`${context.actorId}/${context.facilityId}/${publicId}/${section}/${version ?? "latest"}`}
      entry={entry}
      section={section}
      version={version}
    />
  );
}
function DirectoryDetailBody({
  entry,
  section,
  version,
}: {
  entry: DirectoryEntry;
  section: Section;
  version?: number;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(
      Object.entries(directoryInput(entry)).map(([key, value]) => [
        key,
        String(value ?? ""),
      ]),
    ),
  );
  const [base] = useState(entry.revision),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const clearDirty = useUnsavedChanges(dirty),
    fields = getDirectoryFields(entry.kind);
  const href = pageRegistry.build("directory.detail", {
    kind: entry.kind,
    entry: entry.publicId,
  });
  if (version !== undefined) {
    const selected = directoryVersion(entry, version);
    if (!selected)
      return <UnavailablePage title="Entry Version Is Unavailable" />;
    return (
      <PageLayout width="wide">
        <PageHeader
          title={pageRegistry.get("directory.version").title}
          actions={
            <Button variant="outline" asChild>
              <WorkspaceLink href={href}>
                <ActionIcon intent="open" />
                Current Entry
              </WorkspaceLink>
            </Button>
          }
        />
        <FormSection title="Directory Information">
          <RecordFieldList
            fields={[
              {
                key: "version",
                label: "Version",
                value: String(selected.version),
              },
              ...[
                ...fields,
                { name: "status", label: "Directory Status" },
                { name: "notes", label: "Notes" },
              ].map((field) => ({
                key: field.name,
                label: field.label,
                value: directoryValue(selected.value, field.name),
              })),
              {
                key: "recorded",
                label: "Recorded",
                value: selected.recordedAt
                  ? `${formatInstant(selected.recordedAt, w.facility.timezone)} · ${profiles.find((profile) => profile.id === selected.recordedBy)?.name ?? "Recording Account Unavailable"}`
                  : "Not Captured",
              },
            ]}
          />
        </FormSection>
      </PageLayout>
    );
  }
  if (section === "edit" && w.profile.id !== "administrator")
    return <UnavailablePage title="Entry Editing Is Unavailable" />;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            section === "history"
              ? "directory.history"
              : section === "edit"
                ? "directory.edit"
                : "directory.detail",
          ).title
        }
        actions={
          section !== "edit" && w.profile.id === "administrator" ? (
            <Button variant="outline" asChild>
              <WorkspaceLink
                href={pageRegistry.build("directory.edit", {
                  kind: entry.kind,
                  entry: entry.publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Edit Entry
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "history" ? (
        <DirectoryHistory entry={entry} />
      ) : section === "edit" ? (
        <FormSection title="Directory Information">
          {error && (
            <ErrorState
              title={error}
              action={
                entry.revision !== base ? (
                  <ReloadRecordButton onDiscard={clearDirty} />
                ) : undefined
              }
            />
          )}
          <form
            className="grid gap-5"
            noValidate
            onSubmit={(event) => {
              event.preventDefault();
              const submitted = Object.fromEntries(
                new FormData(event.currentTarget).entries(),
              );
              const parsed = directoryInputSchema.safeParse({
                ...values,
                ...submitted,
              });
              if (!parsed.success) {
                setError(parsed.error.issues[0]?.message ?? "Check The Entry");
                return;
              }
              try {
                directoryRepository.update(
                  entry.kind,
                  entry.publicId,
                  parsed.data,
                  base,
                  context,
                );
                setDirty(false);
                clearDirty();
                setError("");
                router.push(href);
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : "Unable To Save Entry",
                );
              }
            }}
          >
            <DirectoryFields
              kind={entry.kind}
              values={values}
              onChange={(key, value) => {
                setValues({ ...values, [key]: value });
                setDirty(true);
              }}
            />
            <FormActions>
              <Button variant="outline" asChild>
                <WorkspaceLink href={href}>Cancel</WorkspaceLink>
              </Button>
              <Button type="submit">Save Changes</Button>
            </FormActions>
          </form>
        </FormSection>
      ) : (
        <FormSection title="Directory Information">
          <RecordFieldList
            fields={[
              ...[...fields, { name: "notes", label: "Notes" }].map(
                (field) => ({
                  key: field.name,
                  label: field.label,
                  value: directoryValue(directoryInput(entry), field.name),
                }),
              ),
              {
                key: "status",
                label: "Directory Status",
                value: (
                  <StatusBadge
                    tone={entry.status === "active" ? "success" : "neutral"}
                  >
                    {entry.status === "active" ? "Active" : "Inactive"}
                  </StatusBadge>
                ),
              },
            ]}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
