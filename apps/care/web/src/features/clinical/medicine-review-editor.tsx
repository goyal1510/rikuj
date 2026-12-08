"use client";
import { useState } from "react";
import type { ConsultationView } from "@rikuj/care-contracts/clinical-view";
import {
  historyStatementLabel,
  medicineReviewFields,
  type ClinicalHistoryVersion,
} from "@rikuj/care-contracts/clinical-history-view";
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
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { HistoryVersionDetails } from "./history-version-details";
import { clinicalHistoryRepository } from "./history-repository";
import type { ClinicalHistorySource } from "./history-statement-sources";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
export function MedicineReviewEditor({
  contact,
  sources,
}: {
  contact: ConsultationView;
  sources: readonly ClinicalHistorySource[];
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const [open, setOpen] = useState(false),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const [values, setValues] = useState<Record<string, string>>({}),
    [selected, setSelected] = useState<string[]>([]),
    [choices, setChoices] = useState<
      {
        value: string;
        label: string;
        version: number;
        sourceConsultationId: string;
        snapshot: ClinicalHistoryVersion;
      }[]
    >([]);
  const [expected, setExpected] = useState(0),
    [key, setKey] = useState("");
  const clear = useUnsavedChanges(open && dirty);
  function close() {
    clear();
    setOpen(false);
    setDirty(false);
    setError("");
    setSelected([]);
    setValues({});
  }
  return (
    <Sheet
      open={open}
      onOpenChange={(next) => {
        if (next) {
          setChoices(
            sources
              .filter(({ statement }) => statement.category === "medicine")
              .map(({ statement, sourceContact }) => ({
                value: statement.publicId,
                label: `${historyStatementLabel(statement.versions.at(-1)!)} · Version ${statement.versions.at(-1)!.version} · ${statement.versions.at(-1)!.sourceName}`,
                version: statement.versions.at(-1)!.version,
                sourceConsultationId: sourceContact.publicId,
                snapshot: structuredClone(statement.versions.at(-1)!),
              })),
          );
          setExpected(contact.medicineReviews?.length ?? 0);
          setKey(crypto.randomUUID());
          setOpen(true);
          setError("");
          setDirty(false);
        } else if (!dirty || w.canNavigate()) close();
      }}
    >
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          disabled={
            !sources.some(({ statement }) => statement.category === "medicine")
          }
        >
          Record Medicine Review
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full overflow-y-auto sm:max-w-xl">
        <SheetHeader>
          <SheetTitle>Record Medicine Review</SheetTitle>
        </SheetHeader>
        <form
          className="grid gap-5 p-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              clinicalHistoryRepository.reviewMedicines(
                contact.publicId,
                {
                  statements: selected.map((id) => ({
                    statementId: id,
                    version: choices.find((choice) => choice.value === id)!
                      .version,
                  })),
                  scopeText: values.scopeText ?? "",
                  resultText: values.resultText ?? "",
                  remainingWork: values.remainingWork ?? "",
                },
                expected,
                context,
                key,
              );
              close();
            } catch (e) {
              setError(
                validationMessage(e, "Unable To Record Medicine Review"),
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormMultiSelection
            name="reviewStatements"
            label="Medicine Statements"
            values={selected}
            options={choices}
            onValuesChange={(value) => {
              setSelected(value);
              setDirty(true);
              setError("");
            }}
          />
          {choices
            .filter((choice) => selected.includes(choice.value))
            .map((choice) => (
              <section
                key={choice.value}
                className="grid gap-3 rounded-md border p-3"
              >
                <h3 className="font-medium">{choice.label}</h3>
                {choice.sourceConsultationId !== contact.publicId && (
                  <WorkspaceLink
                    className="text-sm text-primary hover:underline"
                    href={`${pageRegistry.build("clinical.detail", { consultation: choice.sourceConsultationId })}#history-statements`}
                  >
                    Source Consultation
                  </WorkspaceLink>
                )}
                <HistoryVersionDetails value={choice.snapshot} />
              </section>
            ))}
          <ConfiguredFields
            fields={medicineReviewFields}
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
            <Button type="submit">Record Medicine Review</Button>
          </FormActions>
        </form>
      </SheetContent>
    </Sheet>
  );
}
