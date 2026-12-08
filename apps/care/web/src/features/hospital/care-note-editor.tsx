"use client";
import { useState } from "react";
import type {
  HospitalCaseView,
  StayCareNoteView,
} from "@rikuj/care-contracts/hospital-view";
import { stayCareNoteSourceFields } from "@rikuj/care-contracts/hospital-view";
import { Button } from "@rikuj/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@rikuj/ui/sheet";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { ErrorState } from "@rikuj/ui/page-state";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { stayCareNoteRepository } from "./care-note-repository";

const blank = {
  bodyText: "",
  sourceAuthor: "",
  sourceTimingText: "",
  sourceContext: "",
  correctionReason: "",
};
export function StayCareNoteEditor({
  record,
  original,
}: {
  record: HospitalCaseView;
  original?: StayCareNoteView;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [value, setValue] = useState(blank),
    [error, setError] = useState("");
  const [key, setKey] = useState(""),
    [expected, setExpected] = useState(0);
  const dirty = Object.values(value).some((text) => Boolean(text.trim()));
  const clear = useUnsavedChanges(open && dirty);
  function close() {
    clear();
    setValue(blank);
    setError("");
    setOpen(false);
  }
  const label = original ? "Record Correction" : "Record Care Note";
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setExpected(record.careNotes?.length ?? 0);
          setKey(crypto.randomUUID());
          setOpen(true);
        } else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button size="sm" variant="outline">
          {label}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-lg">
        <SheetHeader>
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>
        <form
          className="grid gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              stayCareNoteRepository.record(
                record.publicId,
                {
                  bodyText: value.bodyText,
                  sourceAuthor: value.sourceAuthor,
                  sourceTimingText: value.sourceTimingText,
                  sourceContext: value.sourceContext,
                  ...(original
                    ? {
                        correctionOf: original.id,
                        correctionReason: value.correctionReason,
                      }
                    : {}),
                },
                expected,
                context,
                key,
              );
              close();
            } catch (e) {
              setError(validationMessage(e, "Unable To Record Care Note"));
            }
          }}
        >
          {error && <ErrorState title={error} />}
          {original && (
            <div className="grid gap-2 rounded-md border p-3 text-sm">
              <p className="font-medium">Original Note</p>
              <p className="whitespace-pre-wrap break-words">
                {original.bodyText}
              </p>
            </div>
          )}
          {stayCareNoteSourceFields.map(({ key: name, label: title }) => (
            <FormField key={name} name={name} label={title}>
              {(props) => (
                <Input
                  {...props}
                  value={value[name]}
                  onChange={(e) => {
                    setValue({ ...value, [name]: e.target.value });
                    setError("");
                  }}
                />
              )}
            </FormField>
          ))}
          <FormField
            name="careNote"
            label={original ? "Corrected Note" : "Care Note"}
          >
            {(props) => (
              <Textarea
                {...props}
                className="min-h-36"
                maxLength={20000}
                value={value.bodyText}
                onChange={(e) => {
                  setValue({ ...value, bodyText: e.target.value });
                  setError("");
                }}
              />
            )}
          </FormField>
          {original && (
            <FormField name="careCorrectionReason" label="Correction Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={value.correctionReason}
                  onChange={(e) => {
                    setValue({ ...value, correctionReason: e.target.value });
                    setError("");
                  }}
                />
              )}
            </FormField>
          )}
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
            <Button type="submit">{label}</Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
