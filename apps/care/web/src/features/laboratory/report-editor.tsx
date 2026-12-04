"use client";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  labReportInputSchema,
  labReportFields,
  type LabReportInput,
  type LabReportView,
} from "@rikuj/care-contracts/laboratory-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormMultiSelection } from "@rikuj/ui/form-selection";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { inLocalScope } from "../local/action-context";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { pageRegistry } from "../../config/navigation";
import { laboratoryStore, labRequestInScope } from "./local-repository";
import { labReportStore, labReportRepository } from "./report-repository";
export function LabReportEditor({
  publicId,
  requestId,
}: {
  publicId?: string;
  requestId?: string;
}) {
  const context = useLocalActionContext();
  const reports = labReportStore.useValue();
  const state = laboratoryStore.useValue();
  const row = publicId
    ? reports.reports.find(
        (row) =>
          row.publicId === publicId &&
          row.organizationId === context.organizationId &&
          row.facilityId === context.facilityId,
      )
    : undefined;
  const request = state.requests.find(
    (row) =>
      row.publicId ===
        (requestId ??
          reports.reports.find((report) => report.publicId === publicId)
            ?.requestId) && labRequestInScope(row, context),
  );
  if (!request || (publicId && !row))
    return (
      <UnavailablePage title="Report Context Not Available In This Workspace" />
    );
  return (
    <EditorBody
      key={row?.publicId ?? request.publicId}
      requestId={request.publicId}
      initial={row}
    />
  );
}
function EditorBody({
  requestId,
  initial,
}: {
  requestId: string;
  initial?: LabReportView;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const state = laboratoryStore.useValue();
  const reports = labReportStore.useValue();
  const [basis] = useState(initial?.versions.length);
  const [value, setValue] = useState<LabReportInput>(() => {
    const previous = initial?.versions.at(-1);
    return previous
      ? {
          requestId,
          workIds: previous.workIds,
          title: previous.title,
          sourceReportReference: previous.sourceReportReference,
          content: previous.content,
          sourceAuthor: previous.sourceAuthor,
          sourceContext: previous.sourceContext,
        }
      : {
          requestId,
          workIds: [],
          title: "",
          content: "",
          sourceAuthor: "",
          sourceContext: "",
        };
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<LabReportInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  const current = reports.reports.find(
    (row) => row.publicId === initial?.publicId,
  );
  const works = state.work.filter(
    (row) =>
      inLocalScope(row, context) &&
      row.requestId === requestId &&
      row.completion !== "not_performed" &&
      !state.work.some(
        (other) =>
          inLocalScope(other, context) && other.correctionOf === row.publicId,
      ),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(initial ? "lab.reportedit" : "lab.reportNew").title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = labReportInputSchema.safeParse(value);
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
            const saved = labReportRepository.save(
              parsed.data,
              context,
              key,
              initial?.publicId,
              basis,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("lab.report", { report: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Report Version",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Report Version">
          <FormMultiSelection
            name="workIds"
            label="Exact Source Work Entries"
            values={value.workIds}
            error={errors.workIds}
            options={works.map((row) => ({
              value: row.publicId,
              label: (
                " · " +
                (state.requests
                  .find((request) => request.publicId === requestId)
                  ?.items.find((item) => item.publicId === row.itemId)?.name ??
                  "Requested Test Not Available")
              ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
            }))}
            onValuesChange={(workIds) => change({ workIds })}
          />
          <ConfiguredFields
            fields={labReportFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {initial && (
            <FormField name="changeReason" label="Version Change Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={value.changeReason ?? ""}
                  onChange={(event) =>
                    change({ changeReason: event.target.value })
                  }
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormActions>
          {current && current.versions.length !== basis && (
            <ReloadRecordButton onDiscard={() => clear()} />
          )}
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
          <Button type="submit">Save Report Version</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
