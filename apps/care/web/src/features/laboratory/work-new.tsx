"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { useState } from "react";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  labWorkInputSchema,
  labWorkFields,
  type LabWorkInput,
} from "@rikuj/care-contracts/laboratory-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { inLocalScope } from "../local/action-context";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  laboratoryRepository,
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
export function LabWorkNew({
  requestId,
  itemId,
}: {
  requestId: string;
  itemId: string;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const state = laboratoryStore.useValue();
  const request = state.requests.find(
    (row) => row.publicId === requestId && labRequestInScope(row, context),
  );
  const item = request?.items.find(
    (row) =>
      row.publicId === itemId && row.decision?.disposition === "accepted",
  );
  const [value, setValue] = useState<
    Omit<LabWorkInput, "completion"> & {
      completion: LabWorkInput["completion"] | "";
    }
  >({
    requestId,
    itemId,
    specimenIds: [],
    sourcePerformer: "",
    sourceTimingText: "",
    suitabilityBasis: "",
    completion: "",
    resultText: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<LabWorkInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  if (!request || !item)
    return (
      <UnavailablePage title="Accepted Test Item Not Available In This Workspace" />
    );
  const specimens = state.specimens.filter(
    (row) =>
      inLocalScope(row, context) &&
      row.requestId === request.publicId &&
      row.itemIds.includes(item.publicId) &&
      row.events.some((event) => event.kind === "received") &&
      !row.events.some((event) => event.kind === "rejected"),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("lab.workNew").title}
        actions={
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("lab.request", {
                request: request.publicId,
              })}
            >
              <ActionIcon intent="open" />
              Laboratory Request
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="text-sm">
        {labSubjectLabel(request, context)} · {item.name}
      </div>
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = labWorkInputSchema.safeParse(value);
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
            laboratoryRepository.recordWork(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("lab.request", { request: request.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Laboratory Work",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Material And Source Work">
          <FormMultiSelection
            name="specimenIds"
            label="Received Specimens"
            values={value.specimenIds}
            error={errors.specimenIds}
            options={specimens.map((row) => ({
              value: row.publicId,
              label: (" · " + row.labelText).replace(
                /^[ ·:—–]+|[ ·:—–]+$/g,
                "",
              ),
            }))}
            onValuesChange={(specimenIds) => change({ specimenIds })}
          />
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
              change({ completion: completion as LabWorkInput["completion"] })
            }
          />
          <ConfiguredFields
            fields={labWorkFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormSection title="Correction Context">
          <FormSelection
            name="correctionOf"
            label="Earlier Work Entry"
            value={value.correctionOf ?? "none"}
            options={[
              { value: "none", label: "New Source Work" },
              ...state.work
                .filter(
                  (row) =>
                    inLocalScope(row, context) &&
                    row.requestId === requestId &&
                    row.itemId === itemId &&
                    !state.work.some(
                      (other) =>
                        inLocalScope(other, context) &&
                        other.correctionOf === row.publicId,
                    ),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: formatRecordedLabel(
                    "Laboratory Work Account",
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
            variant="outline"
            type="button"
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
          <Button type="submit">Record Source Work</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
