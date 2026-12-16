"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  directoryInputSchema,
  type DirectoryKind,
} from "@rikuj/care-contracts/directory-view";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage, ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { WorkspaceLink } from "../workspace/workspace-link";
import {
  getDirectoryDefinition,
  getDirectoryFields,
  parseDirectoryKind,
} from "./definition";
import { DirectoryFields } from "./directory-fields";
import { directoryRepository } from "./local-repository";
import { pageRegistry } from "../../config/navigation";
export function DirectoryNew({ kind: raw }: { kind: string }) {
  const kind = parseDirectoryKind(raw);
  const w = useWorkspace();
  if (!kind || kind === "facilities" || w.profile.id !== "administrator")
    return (
      <UnavailablePage title="Entry Creation Is Not Available In This Workspace" />
    );
  return <NewEntryForm key={`${w.scopeKey}/${kind}`} kind={kind} />;
}
function NewEntryForm({ kind }: { kind: DirectoryKind }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const [values, setValues] = useState<Record<string, string>>(() => ({
    kind,
    status: "active",
    ...Object.fromEntries(
      getDirectoryFields(kind).map((field) => [field.name, ""]),
    ),
  }));
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [commandId] = useState(() => crypto.randomUUID());
  const busy = useRef(false);
  const definition = getDirectoryDefinition(kind);
  return (
    <PageLayout width="standard">
      <PageHeader
        title="Add Directory Entry"
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build(definition.pageKey)}>
              <ActionIcon intent="open" />

              {definition.title}
            </WorkspaceLink>
          </Button>
        }
      />
      <FormSection title={definition.title}>
        {error && <ErrorState title={error} />}
        <form
          noValidate
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (busy.current) return;
            const parsed = directoryInputSchema.safeParse({
              ...values,
              ...Object.fromEntries(
                new FormData(event.currentTarget).entries(),
              ),
            });
            if (!parsed.success) {
              setErrors(
                Object.fromEntries(
                  parsed.error.issues.map((issue) => [
                    issue.path.join("."),
                    issue.message,
                  ]),
                ),
              );
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLElement>('[aria-invalid="true"]')
                  ?.focus(),
              );
              return;
            }
            try {
              busy.current = true;
              const entry = directoryRepository.create(
                parsed.data,
                context,
                commandId,
              );
              setDirty(false);
              clearDirty();
              router.replace(
                pageRegistry.build("directory.detail", {
                  kind,
                  entry: entry.publicId,
                }),
              );
            } catch (e) {
              setError(e instanceof Error ? e.message : "Unable To Add Entry");
            } finally {
              busy.current = false;
            }
          }}
        >
          <DirectoryFields
            kind={kind}
            values={values}
            errors={errors}
            onChange={(key, value) => {
              setValues({ ...values, [key]: value });
              setDirty(true);
              setErrors({});
            }}
          />
          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (w.canNavigate()) {
                  setDirty(false);
                  clearDirty();
                  router.push(pageRegistry.build(definition.pageKey));
                }
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Add Entry</Button>
          </FormActions>
        </form>
      </FormSection>
    </PageLayout>
  );
}
