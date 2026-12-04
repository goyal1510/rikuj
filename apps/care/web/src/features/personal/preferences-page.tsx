"use client";
import { useState } from "react";
import { personalDensityOptions } from "@rikuj/care-contracts/personal-preferences-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { pageRegistry } from "../../config/navigation";
import {
  personalPreferencesStore,
  personalPreferencesRepository,
  userTableDefaults,
} from "./preferences-repository";
export function PersonalPreferencesPage() {
  const context = useLocalActionContext();
  const state = personalPreferencesStore.useValue();
  const initial = userTableDefaults(state, context.actorId);
  const [basis, setBasis] = useState(initial.revision);
  const [pageSize, setPageSize] = useState(initial.pageSize);
  const [density, setDensity] = useState(initial.density);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(false);
  const changed = () => {
    setDirty(true);
    setSaved(false);
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("personal.preferences").title} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const next = personalPreferencesRepository.save(
              { pageSize, density },
              basis,
              context,
              key,
            );
            setBasis(next.revision);
            clear();
            setDirty(false);
            setError("");
            setSaved(true);
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Preferences",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Table Defaults">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormSelection
              name="page-size"
              label="Default Rows Per Page"
              value={String(pageSize)}
              options={[10, 25, 50].map((value) => ({
                value: String(value),
                label: String(value),
              }))}
              onValueChange={(value) => {
                setPageSize(Number(value) as 10 | 25 | 50);
                changed();
              }}
            />
            <FormSelection
              name="density"
              label="Default Row Density"
              value={density}
              options={personalDensityOptions}
              onValueChange={(value) => {
                setDensity(value as typeof density);
                changed();
              }}
            />
          </div>
          <p className="text-sm text-muted-foreground">
            Used For New Views And Reset View. Saved Page Views Keep Their Own
            Choices.
          </p>
          {saved && (
            <p role="status" className="text-sm text-primary">
              Preferences Saved
            </p>
          )}
        </FormSection>
        <FormActions>
          <Button type="submit">Save Preferences</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("start.day")}>
              Close
            </WorkspaceLink>
          </Button>
          {error && <ReloadRecordButton onDiscard={() => clear()} />}
        </FormActions>
      </form>
    </PageLayout>
  );
}
