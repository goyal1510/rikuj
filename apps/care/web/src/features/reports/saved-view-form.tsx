"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import type {
  ReportSelection,
  SavedReportView,
} from "@rikuj/care-contracts/saved-report-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { usePageActionMenu } from "@rikuj/ui/page-heading-context";
import { Input } from "@rikuj/ui/input";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@rikuj/ui/sheet";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { savedReportSelectionText } from "./saved-view-link";
import { savedReportRepository } from "./saved-view-repository";
export function SaveReportViewButton({
  selection,
  existing,
}: {
  selection: ReportSelection;
  existing?: SavedReportView;
}) {
  const inActionMenu = usePageActionMenu();
  const context = useLocalActionContext(),
    [open, setOpen] = useState(false),
    [name, setName] = useState(""),
    [basis, setBasis] = useState(selection),
    [expected, setExpected] = useState(0),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changeOpen = (value: boolean) => {
    if (!value && dirty && !window.confirm("Discard The Unsaved View Name?"))
      return;
    if (value) {
      setName(existing?.versions.at(-1)?.name ?? "");
      setBasis(structuredClone(selection));
      setExpected(existing?.versions.at(-1)?.version ?? 0);
      setKey(crypto.randomUUID());
      setError("");
      setSaved(false);
    } else clear();
    setDirty(false);
    setOpen(value);
  };
  return (
    <>
      <Sheet open={open} onOpenChange={changeOpen}>
        <SheetTrigger asChild>
          {inActionMenu ? (
            <DropdownMenuItem onSelect={(event) => event.preventDefault()}>
              <ActionIcon intent={existing ? "edit" : "save"} />

              {existing ? "Rename" : "Save View"}
            </DropdownMenuItem>
          ) : (
            <Button variant="outline" size={existing ? "sm" : "default"}>
              <ActionIcon intent={existing ? "edit" : "save"} />
              {existing ? "Rename" : "Save View"}
            </Button>
          )}
        </SheetTrigger>
        <SheetContent className="overflow-y-auto">
          <SheetHeader>
            <SheetTitle>
              {existing ? "Rename Report View" : "Save Report View"}
            </SheetTitle>
            <SheetDescription className="sr-only">
              Save your report selection for this user and clinic. Results and
              exports are separate.
            </SheetDescription>
          </SheetHeader>
          <form
            className="grid gap-5 px-4 pb-6"
            onSubmit={(event) => {
              event.preventDefault();
              try {
                if (existing)
                  savedReportRepository.revise(
                    existing.publicId,
                    expected,
                    { name },
                    context,
                    key,
                  );
                else savedReportRepository.save(name, basis, context, key);
                clear();
                setDirty(false);
                setError("");
                setOpen(false);
                setSaved(true);
              } catch (e) {
                setError(validationMessage(e, "Unable To Save Report View"));
              }
            }}
          >
            {error && <ErrorState title={error} />}
            <p className="text-sm text-muted-foreground">
              {savedReportSelectionText(basis)}
            </p>
            <FormField name="view-name" label="View Name">
              {(props) => (
                <Input
                  {...props}
                  value={name}
                  onChange={(event) => {
                    setName(event.target.value);
                    setDirty(true);
                    setError("");
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
            <FormActions>
              <Button type="submit">
                {existing ? "Save Name" : "Save Report View"}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => changeOpen(false)}
              >
                Cancel
              </Button>
            </FormActions>
          </form>
        </SheetContent>
      </Sheet>
      {saved && (
        <span role="status" className="text-sm text-primary">
          {existing ? "Name Saved" : "View Saved"}
        </span>
      )}
    </>
  );
}
