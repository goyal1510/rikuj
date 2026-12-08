"use client";
import { useState } from "react";
import { RecordReference } from "@rikuj/ui/record-reference";
import {
  helpRequestActionOptions,
  helpRequestEventLabels,
  helpRequestStates,
  type HelpRequestView,
} from "@rikuj/care-contracts/help-request-view";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ErrorState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { WorkspaceLink } from "../workspace/workspace-link";
import {
  helpRequestRepository,
  helpRequestPages,
} from "./help-request-repository";
type Action = "note" | "withdraw" | "reopen";
export function HelpRequestDetail({
  row,
  onClose,
  onReturnFocus,
}: {
  row: HelpRequestView;
  onClose: () => void;
  onReturnFocus: () => void;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(true),
    [body, setBody] = useState(""),
    [error, setError] = useState(""),
    [action, setAction] = useState<Action>(
      row.state === "withdrawn" ? "reopen" : "note",
    ),
    [expected, setExpected] = useState(row.revision),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(open && Boolean(body.trim()));
  const page = helpRequestPages(context).find(
    (page) => page.key === row.pageKey,
  );
  function close() {
    clear();
    setBody("");
    setError("");
    setOpen(false);
    onClose();
  }
  const actionLabel = helpRequestActionOptions.find(
    (option) => option.value === action,
  )!.label;
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setExpected(row.revision);
          setKey(crypto.randomUUID());
          setAction(row.state === "withdrawn" ? "reopen" : "note");
          setOpen(true);
        } else if (!body.trim() || w.canNavigate()) close();
      }}
    >
      <SheetContent
        className="w-full overflow-y-auto sm:max-w-xl"
        onCloseAutoFocus={(event) => {
          event.preventDefault();
          onReturnFocus();
        }}
      >
        <SheetHeader>
          <div className="flex min-w-0 items-start justify-between gap-3">
            <SheetTitle className="min-w-0 break-words">
              {row.subject}
            </SheetTitle>
            <RecordReference reference={row.publicId} />
          </div>
        </SheetHeader>
        <div className="grid min-w-0 gap-5 p-4">
          <RecordFieldList
            fields={[
              {
                key: "state",
                label: "State",
                value: helpRequestStates[row.state],
              },
              {
                key: "page",
                label: "Related Page",
                value: page ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={page.path}
                  >
                    {page.title}
                  </WorkspaceLink>
                ) : row.pageKey ? (
                  "Page Unavailable"
                ) : (
                  "Not Linked"
                ),
              },
            ]}
          />
          <p className="whitespace-pre-wrap break-words text-sm">
            {row.bodyText}
          </p>
          <ol className="grid gap-4">
            {row.events.map((event, index) => (
              <li key={index} className="grid gap-1 border-l-2 pl-3 text-sm">
                <p className="font-medium">
                  {helpRequestEventLabels[event.kind]}
                </p>
                <p className="text-muted-foreground">
                  {formatInstant(event.recordedAt, w.facility.timezone)}
                </p>
                {event.kind !== "created" && (
                  <p className="whitespace-pre-wrap break-words">
                    {event.bodyText}
                  </p>
                )}
              </li>
            ))}
          </ol>
          <form
            className="grid gap-4"
            onSubmit={(event) => {
              event.preventDefault();
              try {
                const saved = helpRequestRepository.activity(
                  row.publicId,
                  action,
                  body,
                  expected,
                  context,
                  key,
                );
                clear();
                setBody("");
                setExpected(saved.revision);
                setKey(crypto.randomUUID());
                setAction(saved.state === "withdrawn" ? "reopen" : "note");
                setError("");
              } catch (e) {
                setError(validationMessage(e, "Unable To Update Request"));
              }
            }}
          >
            {error && <ErrorState title={error} />}
            <FormSelection
              name="helpAction"
              label="Action"
              value={action}
              options={helpRequestActionOptions.filter((option) =>
                row.state === "withdrawn"
                  ? option.value === "reopen"
                  : option.value !== "reopen",
              )}
              onValueChange={(value) => {
                setAction(value as Action);
                setError("");
              }}
            />
            <FormField
              name="helpActivityNote"
              label={action === "note" ? "Note" : "Reason"}
            >
              {(props) => (
                <Textarea
                  {...props}
                  maxLength={10000}
                  value={body}
                  onChange={(e) => {
                    setBody(e.target.value);
                    setError("");
                  }}
                />
              )}
            </FormField>
            <FormActions>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  if (!body.trim() || w.canNavigate()) close();
                }}
              >
                Close
              </Button>
              <Button type="submit">{actionLabel}</Button>
            </FormActions>
          </form>
        </div>
      </SheetContent>
    </Sheet>
  );
}
