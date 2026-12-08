"use client";
import { useState } from "react";
import {
  clinicalHistoryFields,
  clinicalHistoryCommonFields,
  clinicalHistoryActions,
  historyKnowledgeOptions,
  type ClinicalHistoryStatement,
  type ClinicalHistoryInput,
} from "@rikuj/care-contracts/clinical-history-view";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { Button } from "@rikuj/ui/button";
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@rikuj/ui/sheet";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { clinicalHistoryRepository } from "./history-repository";
export function HistoryStatementEditor({
  contact,
  category,
  original,
}: {
  contact: ConsultationView;
  category: ClinicalHistoryInput["category"];
  original?: ClinicalHistoryStatement;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [dirty, setDirty] = useState(false),
    [values, setValues] = useState<Record<string, string>>({}),
    [error, setError] = useState("");
  const [key, setKey] = useState(""),
    [expected, setExpected] = useState(0);
  const clear = useUnsavedChanges(open && dirty);
  const fields = [
    ...clinicalHistoryFields[category],
    ...clinicalHistoryCommonFields,
    ...sourceEvidenceFieldDefinitions,
    ...(original
      ? [
          {
            key: "correctionReason",
            label: "Correction Reason",
            mode: "area" as const,
          },
        ]
      : []),
  ];
  function close() {
    clear();
    setOpen(false);
    setDirty(false);
    setError("");
    setValues({});
  }
  const label = original
    ? "Correct Statement"
    : clinicalHistoryActions[category];
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          const latest = original?.versions.at(-1);
          setValues(
            latest
              ? Object.fromEntries(
                  Object.entries(latest)
                    .filter(
                      ([field, value]) =>
                        field !== "correctionReason" &&
                        typeof value === "string",
                    )
                    .map(([field, value]) => [field, String(value)]),
                )
              : {},
          );
          setExpected(latest?.version ?? 0);
          setKey(crypto.randomUUID());
          setDirty(false);
          setError("");
          setOpen(true);
        } else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button variant="outline" size="sm">
          {label}
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>{label}</SheetTitle>
        </SheetHeader>
        <form
          className="grid gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              const data = {
                category,
                knowledgeState: values.knowledgeState,
                ...Object.fromEntries(
                  [
                    ...clinicalHistoryFields[category],
                    ...clinicalHistoryCommonFields,
                    ...sourceEvidenceFieldDefinitions,
                  ].map((field) => [field.key, values[field.key] ?? ""]),
                ),
              } as ClinicalHistoryInput;
              clinicalHistoryRepository.record(
                contact.publicId,
                data,
                expected,
                context,
                key,
                original
                  ? {
                      statementId: original.publicId,
                      reason: values.correctionReason ?? "",
                    }
                  : undefined,
              );
              close();
            } catch (e) {
              setError(
                validationMessage(e, "Unable To Record History Statement"),
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormSelection
            name="knowledgeState"
            label="Knowledge State"
            value={values.knowledgeState ?? ""}
            options={historyKnowledgeOptions}
            onValueChange={(value) => {
              setValues((prior) => ({ ...prior, knowledgeState: value }));
              setDirty(true);
              setError("");
            }}
          />
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={(field, value) => {
              setValues((prior) => ({ ...prior, [field]: value }));
              setDirty(true);
              setError("");
            }}
          />
          <FormActions>
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (!dirty || w.canNavigate()) close();
              }}
            >
              Close
            </Button>
            <Button type="submit">{label}</Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
