"use client";
import { useState } from "react";
import { clinicalCapturePreset } from "./capture-context";
import { formatInstant } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  performedWorkInputSchema,
  workCompletionLabels,
  type PerformedWorkInput,
  type PerformedWorkView,
  type WorkPlanLink,
} from "@rikuj/care-contracts/performed-work-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { documentStore } from "../documents/local-repository";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { clinicalStore } from "./local-repository";
import { planStore } from "./plan-repository";
import {
  performedWorkStore,
  savePerformedWork,
} from "./performed-work-repository";
export type WorkPlanContext = { plan: string; version: string; item: string };
export function PerformedWorkEditor({
  publicId,
  planContext,
  preset = {},
}: {
  publicId?: string;
  planContext?: WorkPlanContext;
  preset?: { patient?: string; consultation?: string };
}) {
  const context = useLocalActionContext();
  const state = performedWorkStore.useValue();
  const plans = planStore.useValue();
  const patients = patientStore.useValue(),
    clinical = clinicalStore.useValue();
  const captureContext =
    !publicId && !planContext
      ? clinicalCapturePreset(
          preset,
          context,
          patients.patients,
          clinical.consultations,
        )
      : undefined;
  const current = publicId
    ? state.records.find(
        (row) =>
          row.publicId === publicId &&
          row.authorId === context.actorId &&
          inLocalScope(row, context),
      )
    : undefined;
  const plan = planContext
    ? plans.plans.find(
        (row) =>
          row.publicId === planContext.plan && inLocalScope(row, context),
      )
    : undefined;
  const version = plan?.versions.find(
    (row) => String(row.version) === planContext?.version,
  );
  const item = version?.items.find(
    (row) => row.versionId === planContext?.item,
  );
  if (context.actorId !== "doctor")
    return (
      <UnavailablePage title="Work Recording Requires The Authoring Doctor" />
    );
  if (publicId && !current)
    return (
      <UnavailablePage title="Work Record Not Available For This Author And Workspace" />
    );
  if (planContext && (!plan || !version || !item))
    return (
      <UnavailablePage title="Plan Item Version Not Available In This Workspace" />
    );
  if (!publicId && !planContext && !captureContext)
    return <UnavailablePage title="Clinical Work Context Is Unavailable" />;
  const initial: PerformedWorkInput = current
    ? { ...current.versions.at(-1)!.data, correctionReason: undefined }
    : {
        patientId: plan?.patientId ?? captureContext?.patientId ?? "",
        consultationId: captureContext?.consultationId || undefined,
        name: "",
        completion: "reported_unknown",
        actualScopeText: "",
        performerBasis: "not_recorded",
        sourceContext: "",
        documentIds: [],
        planLinks:
          plan && version && item
            ? [
                {
                  planId: plan.publicId,
                  planVersion: version.version,
                  itemVersionId: item.versionId,
                  purpose: "retrospective_reference",
                  fulfilledScopeText: "",
                  associationBasis: "",
                },
              ]
            : [],
      };
  return (
    <WorkEditorBody
      key={
        publicId ??
        (planContext
          ? `${planContext.plan}/${planContext.version}/${planContext.item}`
          : `${preset.patient ?? ""}/${preset.consultation ?? ""}`)
      }
      current={current}
      initial={initial}
      fixedPatient={Boolean(current || planContext)}
    />
  );
}
function WorkEditorBody({
  current,
  initial,
  fixedPatient,
}: {
  current?: PerformedWorkView;
  initial: PerformedWorkInput;
  fixedPatient: boolean;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const plans = planStore.useValue();
  const documents = documentStore.useValue();
  const clinical = clinicalStore.useValue();
  const [values, setValues] = useState(initial);
  const [basis] = useState(current?.versions.at(-1)?.version ?? 0);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (next: PerformedWorkInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setError("");
    setKey(crypto.randomUUID());
  };
  const sourcePlans = plans.plans.filter(
    (row) => row.patientId === values.patientId && inLocalScope(row, context),
  );
  const choices = sourcePlans.flatMap((plan) =>
    plan.versions.flatMap((version) =>
      version.items.map((item) => ({
        value: `${plan.publicId}/${version.version}/${item.versionId}`,
        label: `${version.title} · Version ${version.version} · ${item.name}`,
        planId: plan.publicId,
        planVersion: version.version,
        itemVersionId: item.versionId,
      })),
    ),
  );
  const updateLink = (index: number, patch: Partial<WorkPlanLink>) =>
    change({
      ...values,
      planLinks: values.planLinks.map((link, position) =>
        position === index ? { ...link, ...patch } : link,
      ),
    });
  const text = (
    name:
      | "name"
      | "actualScopeText"
      | "sourceContext"
      | "timingSourceText"
      | "occurredFrom"
      | "occurredThrough"
      | "performerLabel"
      | "performerUnknownReason"
      | "quantity"
      | "quantityUnit"
      | "correctionReason",
    label: string,
    mode: "text" | "date" | "area" = "text",
  ) => (
    <FormField name={name} label={label} error={errors[name]}>
      {(props) =>
        mode === "area" ? (
          <Textarea
            {...props}
            value={values[name] ?? ""}
            onChange={(event) =>
              change({ ...values, [name]: event.target.value })
            }
          />
        ) : (
          <Input
            {...props}
            type={mode}
            value={values[name] ?? ""}
            inputMode={name === "quantity" ? "decimal" : undefined}
            onInput={(event) =>
              change({ ...values, [name]: event.currentTarget.value })
            }
          />
        )
      }
    </FormField>
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(current ? "clinical.workEdit" : "clinical.workNew")
            .title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const parsed = performedWorkInputSchema.safeParse({
            ...values,
            occurredFrom: String(
              form.get("occurredFrom") ?? values.occurredFrom ?? "",
            ),
            occurredThrough: String(
              form.get("occurredThrough") ?? values.occurredThrough ?? "",
            ),
          });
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
            const saved = savePerformedWork(
              parsed.data,
              context,
              key,
              current?.publicId,
              basis,
            );
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("clinical.workrecord", {
                work: saved.publicId,
              }),
            );
          } catch (e) {
            setError(e instanceof Error ? e.message : "Unable To Record Work");
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Work Account">
          {fixedPatient ? (
            <p className="text-sm font-medium">
              {patientDisplayName(
                patients.patients.find(
                  (row) =>
                    row.publicId === values.patientId &&
                    row.organizationId === context.organizationId,
                ) ?? {},
              )}{" "}
            </p>
          ) : (
            <FormSelection
              name="patientId"
              label="Patient"
              error={errors.patientId}
              value={values.patientId}
              options={patients.patients
                .filter(
                  (row) =>
                    row.organizationId === context.organizationId &&
                    row.facilityIds.includes(context.facilityId),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: (patientDisplayName(row) + " · ").replace(
                    /^[ ·:—–]+|[ ·:—–]+$/g,
                    "",
                  ),
                }))}
              onValueChange={(value) => {
                if (value === values.patientId || !w.canNavigate()) return;
                change({
                  patientId: value,
                  name: "",
                  completion: "reported_unknown",
                  actualScopeText: "",
                  performerBasis: "not_recorded",
                  sourceContext: "",
                  documentIds: [],
                  planLinks: [],
                });
              }}
            />
          )}{" "}
          {text("name", "Recorded Work")}
          <FormSelection
            name="completion"
            label="Completion As Recorded"
            value={values.completion}
            options={Object.entries(workCompletionLabels).map(
              ([value, label]) => ({ value, label }),
            )}
            onValueChange={(value) =>
              change({
                ...values,
                completion: value as PerformedWorkInput["completion"],
              })
            }
          />
          {text("actualScopeText", "Actual Work And Known Limits", "area")}
          <FormSelection
            name="consultationId"
            label="Related Consultation"
            value={values.consultationId ?? "none"}
            options={[
              { value: "none", label: "Not Linked" },
              ...clinical.consultations
                .filter(
                  (row) =>
                    row.patientId === values.patientId &&
                    row.clinicianId === context.actorId &&
                    inLocalScope(row, context),
                )
                .map((row) => ({
                  value: row.publicId,
                  label: `Consultation · Started ${formatInstant(row.startedAt, w.facility.timezone)}`,
                })),
            ]}
            onValueChange={(value) =>
              change({
                ...values,
                consultationId: value === "none" ? undefined : value,
              })
            }
          />
          {text("sourceContext", "Source Of This Account", "area")}
          {current && text("correctionReason", "Correction Reason", "area")}
        </FormSection>
        <FormSection title="Actual Performer">
          <FormSelection
            name="performerBasis"
            label="Performer Identification"
            value={values.performerBasis}
            options={[
              { value: "not_recorded", label: "Not Recorded" },
              { value: "known_person", label: "Known Local Person" },
              { value: "source_label", label: "Named In The Source" },
              { value: "unknown", label: "Unknown With Source Explanation" },
            ]}
            onValueChange={(value) =>
              change({
                ...values,
                performerBasis: value as PerformedWorkInput["performerBasis"],
                performerId: undefined,
                performerLabel: undefined,
                performerUnknownReason: undefined,
              })
            }
          />
          {values.performerBasis === "known_person" && (
            <FormSelection
              name="performerId"
              label="Actual Performer"
              error={errors.performerId}
              value={values.performerId ?? ""}
              options={profiles
                .filter((profile) =>
                  (profile.facilities as readonly string[]).includes(
                    context.facilityId,
                  ),
                )
                .map((profile) => ({ value: profile.id, label: profile.name }))}
              onValueChange={(value) =>
                change({ ...values, performerId: value })
              }
            />
          )}{" "}
          {values.performerBasis === "source_label" &&
            text("performerLabel", "Source-Described Performer")}
          {values.performerBasis === "unknown" &&
            text("performerUnknownReason", "Performer Uncertainty", "area")}
          {values.performerBasis === "not_recorded" &&
            errors.performerLabel && (
              <p className="text-sm text-destructive" role="alert">
                {errors.performerLabel}
              </p>
            )}
        </FormSection>
        <FormSection title="Source Timing And Quantity">
          <div className="grid gap-5 sm:grid-cols-2">
            {text("occurredFrom", "Source Date From", "date")}
            {text("occurredThrough", "Source Date Through (Inclusive)", "date")}
          </div>
          {text("timingSourceText", "Timing Context Or Uncertainty", "area")}
          <div className="grid gap-5 sm:grid-cols-2">
            {text("quantity", "Quantity As Supplied")}
            {text("quantityUnit", "Quantity Unit")}
          </div>
        </FormSection>
        <FormSection title="Plan Associations">
          {values.planLinks.map((link, index) => (
            <fieldset key={index} className="grid gap-4 rounded-md border p-4">
              <legend className="px-2 text-sm font-medium">
                Plan Association {index + 1}
              </legend>
              <FormSelection
                name={`planLinks.${index}.itemVersionId`}
                label="Exact Plan Item Version"
                error={errors[`planLinks.${index}.itemVersionId`]}
                value={
                  link.planId && link.itemVersionId
                    ? `${link.planId}/${link.planVersion}/${link.itemVersionId}`
                    : ""
                }
                options={choices}
                onValueChange={(value) => {
                  const choice = choices.find(
                    (choice) => choice.value === value,
                  );
                  if (choice)
                    updateLink(index, {
                      planId: choice.planId,
                      planVersion: choice.planVersion,
                      itemVersionId: choice.itemVersionId,
                    });
                }}
              />
              <FormSelection
                name={`planLinks.${index}.purpose`}
                label="Association Purpose"
                value={link.purpose}
                options={[
                  {
                    value: "instruction_used",
                    label: "Instruction Used At The Time",
                  },
                  {
                    value: "retrospective_reference",
                    label: "Retrospective Reference",
                  },
                ]}
                onValueChange={(value) =>
                  updateLink(index, {
                    purpose: value as WorkPlanLink["purpose"],
                  })
                }
              />
              {(["fulfilledScopeText", "associationBasis"] as const).map(
                (name, position) => (
                  <FormField
                    key={name}
                    name={`planLinks.${index}.${name}`}
                    label={
                      position
                        ? "Evidence For This Association"
                        : "Work Scope Associated With This Item"
                    }
                    error={errors[`planLinks.${index}.${name}`]}
                  >
                    {(props) => (
                      <Textarea
                        {...props}
                        value={link[name]}
                        onChange={(event) =>
                          updateLink(index, { [name]: event.target.value })
                        }
                      />
                    )}
                  </FormField>
                ),
              )}
              <Button
                variant="ghost"
                type="button"
                className="w-fit"
                onClick={() =>
                  change({
                    ...values,
                    planLinks: values.planLinks.filter(
                      (_, position) => position !== index,
                    ),
                  })
                }
              >
                Remove Association
              </Button>
            </fieldset>
          ))}
          <Button
            variant="outline"
            type="button"
            className="w-fit"
            disabled={!choices.length}
            onClick={() =>
              change({
                ...values,
                planLinks: [
                  ...values.planLinks,
                  {
                    planId: "",
                    planVersion: 1,
                    itemVersionId: "",
                    purpose: "retrospective_reference",
                    fulfilledScopeText: "",
                    associationBasis: "",
                  },
                ],
              })
            }
          >
            Add Plan Association
          </Button>
        </FormSection>
        <FormSection title="Supporting Documents">
          <FormMultiSelection
            name="documentIds"
            label="Source Documents"
            values={values.documentIds}
            options={documents.documents
              .filter(
                (row) =>
                  row.patientId === values.patientId &&
                  inLocalScope(row, context),
              )
              .map((row) => ({ value: row.publicId, label: row.name }))}
            onValuesChange={(value) =>
              change({ ...values, documentIds: value })
            }
          />
        </FormSection>
        <FormActions>
          {error.includes("Changed") && (
            <ReloadRecordButton onDiscard={() => clearDirty()} />
          )}
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clearDirty();
                setDirty(false);
                router.push(
                  current
                    ? pageRegistry.build("clinical.workrecord", {
                        work: current.publicId,
                      })
                    : pageRegistry.build("clinical.performedWork"),
                );
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Record Work Account</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
