"use client";
import { useState } from "react";
import {
  helpRequestKinds,
  type HelpRequestInput,
} from "@rikuj/care-contracts/help-request-view";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@rikuj/ui/sheet";
import { Button } from "@rikuj/ui/button";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ErrorState } from "@rikuj/ui/page-state";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import {
  helpRequestPages,
  helpRequestRepository,
} from "./help-request-repository";
import { pageRegistry } from "../../config/navigation";
const pageTitles = new Map<string, string>(
  pageRegistry.pages().map((page) => [page.key, page.title]),
);
const empty: HelpRequestInput = { subject: "", kind: "question", bodyText: "" };
export function HelpRequestEditor({ onSaved }: { onSaved: () => void }) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [value, setValue] = useState(empty),
    [error, setError] = useState(""),
    [key, setKey] = useState("");
  const dirty = Boolean(
    value.subject ||
    value.bodyText ||
    value.pageKey ||
    value.kind !== "question",
  );
  const clear = useUnsavedChanges(open && dirty);
  function close() {
    clear();
    setValue(empty);
    setError("");
    setOpen(false);
  }
  function change(patch: Partial<HelpRequestInput>) {
    setValue({ ...value, ...patch });
    setError("");
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setKey(crypto.randomUUID());
          setOpen(true);
        } else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button>
          <ActionIcon intent="request" />
          Request Support
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>Request Support</SheetTitle>
        </SheetHeader>
        <form
          className="grid gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              helpRequestRepository.save(value, context, key);
              close();
              onSaved();
            } catch (e) {
              setError(validationMessage(e, "Unable To Save Request"));
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormField name="helpSubject" label="Subject">
            {(props) => (
              <Input
                {...props}
                maxLength={300}
                value={value.subject}
                onChange={(e) => change({ subject: e.target.value })}
              />
            )}
          </FormField>
          <FormSelection
            name="helpKind"
            label="Request Type"
            options={helpRequestKinds}
            value={value.kind}
            onValueChange={(kind) =>
              change({ kind: kind as HelpRequestInput["kind"] })
            }
          />
          <FormSelection
            name="helpPage"
            label="Related Page"
            value={value.pageKey ?? "none"}
            options={[
              { value: "none", label: "Not Linked" },
              ...helpRequestPages(context).map((page) => ({
                value: page.key,
                label: [
                  page.parent ? pageTitles.get(page.parent) : undefined,
                  page.title,
                ]
                  .filter(Boolean)
                  .join(" › "),
              })),
            ]}
            onValueChange={(pageKey) =>
              change({ pageKey: pageKey === "none" ? undefined : pageKey })
            }
          />
          <FormField name="helpDetails" label="Details">
            {(props) => (
              <Textarea
                {...props}
                className="min-h-36"
                maxLength={10000}
                value={value.bodyText}
                onChange={(e) => change({ bodyText: e.target.value })}
              />
            )}
          </FormField>
          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (!dirty || w.canNavigate()) close();
              }}
            >
              Cancel
            </Button>
            <Button type="submit">Save Request</Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
