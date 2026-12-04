"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  imagingReportSchema,
  imagingReportFields,
  type ImagingReportInput,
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
import { documentStore } from "../documents/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  imagingStore,
  imagingRepository,
  imagingInScope,
  imagingSubjectLabel,
} from "./local-repository";
export function ImagingReportNew({ studyId }: { studyId: string }) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const state = imagingStore.useValue();
  const documents = documentStore.useValue();
  const study = state.studies.find(
    (row) =>
      row.publicId === studyId &&
      row.organizationId === context.organizationId &&
      row.facilityId === context.facilityId,
  );
  const request = state.requests.find(
    (row) => row.publicId === study?.requestId && imagingInScope(row, context),
  );
  const [value, setValue] = useState<ImagingReportInput>({
    studyId,
    title: "",
    sourceIssuer: "",
    sourceVersionText: "",
    sourceIssueContext: "",
    content: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<ImagingReportInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setKey(crypto.randomUUID());
    setErrors({});
  };
  if (!study || !request)
    return <UnavailablePage title="Study Not Available In This Workspace" />;
  const subject = request.subject;
  const files =
    subject.basis === "local_patient"
      ? documents.documents.filter(
          (row) =>
            row.patientId === subject.patientId &&
            row.organizationId === context.organizationId &&
            row.facilityId === context.facilityId,
        )
      : [];
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("imaging.reportNew").title} />
      <p className="text-sm">{imagingSubjectLabel(request, context)}</p>
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = imagingReportSchema.safeParse(value);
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
            const saved = imagingRepository.report(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("imaging.report", { report: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Supplied Report",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Supplied Report">
          <ConfiguredFields
            fields={imagingReportFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
          {files.length > 0 && (
            <FormSelection
              name="documentId"
              label="Source Document"
              value={value.documentId ?? "none"}
              options={[
                { value: "none", label: "Not Linked" },
                ...files.map((row) => ({
                  value: row.publicId,
                  label: (" · " + row.name).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
                })),
              ]}
              onValueChange={(id) =>
                change({ documentId: id === "none" ? undefined : id })
              }
            />
          )}
        </FormSection>
        <FormSection title="Amendment Context">
          <FormSelection
            name="replacesReportId"
            label="Earlier Report"
            value={value.replacesReportId ?? "none"}
            options={[
              { value: "none", label: "Not A Replacement" },
              ...state.reports
                .filter(
                  (row) =>
                    row.studyId === studyId &&
                    !state.reports.some(
                      (other) => other.replacesReportId === row.publicId,
                    ),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: (" · " + row.sourceVersionText).replace(
                    /^[ ·:—–]+|[ ·:—–]+$/g,
                    "",
                  ),
                })),
            ]}
            onValueChange={(id) =>
              change({
                replacesReportId: id === "none" ? undefined : id,
                changeReason: undefined,
              })
            }
          />
          {value.replacesReportId && (
            <FormField
              name="changeReason"
              label="Amendment Reason"
              error={errors.changeReason}
            >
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
          <Button type="submit">Record Supplied Report</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
