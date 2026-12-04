"use client";
import { useState } from "react";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  imagingStudySchema,
  imagingStudyFields,
  type ImagingStudyInput,
} from "@rikuj/care-contracts/imaging-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingRepository,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
export function ImagingStudyNew({ requestId }: { requestId: string }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const state = imagingStore.useValue();
  const request = state.requests.find(
    (row) => row.publicId === requestId && imagingInScope(row, context),
  );
  const [value, setValue] = useState<
    Omit<ImagingStudyInput, "completion"> & {
      completion: ImagingStudyInput["completion"] | "";
    }
  >({
    requestId,
    examination: "",
    sourceTimingText: "",
    completion: "",
    sourceOutcome: "",
    sourceContext: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<ImagingStudyInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  if (!request)
    return (
      <UnavailablePage title="Imaging Request Not Available In This Workspace" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("imaging.studyNew").title} />
      <p className="text-sm">
        {imagingSubjectLabel(request, context)} · Requested:{" "}
        {request.examination}
      </p>
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = imagingStudySchema.safeParse(value);
          if (!parsed.success) {
            setErrors(
              Object.fromEntries(
                parsed.error.issues.map((issue) => [
                  issue.path.join("."),
                  issue.message,
                ]),
              ),
            );
            return;
          }
          try {
            const saved = imagingRepository.study(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("imaging.study", { study: saved.publicId }),
            );
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unable To Record Study");
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Source Study">
          <FormSelection
            name="completion"
            label="Source Work Outcome"
            error={errors.completion}
            value={value.completion}
            options={[
              { value: "completed", label: "Completed" },
              { value: "partial", label: "Partly Completed" },
              { value: "not_performed", label: "Not Performed" },
            ]}
            onValueChange={(completion) =>
              change({
                completion: completion as ImagingStudyInput["completion"],
              })
            }
          />
          <ConfiguredFields
            fields={imagingStudyFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormSection title="Correction Context">
          <FormSelection
            name="correctionOf"
            label="Earlier Study Entry"
            value={value.correctionOf ?? "none"}
            options={[
              { value: "none", label: "New Source Study" },
              ...state.studies
                .filter(
                  (row) =>
                    row.requestId === requestId &&
                    !state.studies.some(
                      (other) => other.correctionOf === row.publicId,
                    ),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: formatRecordedLabel(
                    "Study Account",
                    row.recordedAt,
                    w.facility.timezone,
                  ),
                })),
            ]}
            onValueChange={(id) =>
              change({
                correctionOf: id === "none" ? undefined : id,
                correctionReason: undefined,
              })
            }
          />
          {value.correctionOf && (
            <FormField
              name="correctionReason"
              label="Correction Reason"
              error={errors.correctionReason}
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={value.correctionReason ?? ""}
                  onChange={(event) =>
                    change({ correctionReason: event.target.value })
                  }
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.back();
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Record Source Study</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
