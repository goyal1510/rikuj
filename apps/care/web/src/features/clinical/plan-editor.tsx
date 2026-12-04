"use client";
import { useState } from "react";
import { clinicalCapturePreset } from "./capture-context";
import { formatInstant } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  planInputSchema,
  type PlanInput,
  type PlanView,
} from "@rikuj/care-contracts/plan-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { clinicalStore } from "./local-repository";
import { planStore, planInput, savePlan } from "./plan-repository";
import { pageRegistry } from "../../config/navigation";
export function PlanEditor({
  publicId,
  patientId,
  preset = {},
}: {
  publicId?: string;
  patientId?: string;
  preset?: { patient?: string; consultation?: string };
}) {
  const context = useLocalActionContext();
  const data = planStore.useValue();
  const patients = patientStore.useValue();
  const clinical = clinicalStore.useValue();
  const captureContext = publicId
    ? undefined
    : clinicalCapturePreset(
        { ...preset, patient: patientId ?? preset.patient },
        context,
        patients.patients,
        clinical.consultations,
      );
  const current = publicId
    ? data.plans.find(
        (row) =>
          row.publicId === publicId &&
          row.authorId === context.actorId &&
          inLocalScope(row, context),
      )
    : undefined;
  if (context.actorId !== "doctor")
    return (
      <UnavailablePage title="Plan Drafting Requires The Authoring Doctor" />
    );
  if (publicId && !current)
    return (
      <UnavailablePage title="Plan Not Available For This Author And Workspace" />
    );
  if (
    patientId &&
    !patients.patients.some(
      (row) =>
        row.publicId === patientId &&
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    )
  )
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  if (!publicId && !captureContext)
    return <UnavailablePage title="Plan Context Is Unavailable" />;
  return (
    <PlanEditorBody
      key={
        publicId ??
        `${patientId ?? preset.patient ?? ""}/${preset.consultation ?? ""}`
      }
      current={current}
      patientId={patientId}
      captureContext={captureContext}
    />
  );
}
function PlanEditorBody({
  current,
  patientId,
  captureContext,
}: {
  current?: PlanView;
  patientId?: string;
  captureContext?: { patientId: string; consultationId: string };
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const directory = directoryStore.useValue();
  const clinical = clinicalStore.useValue();
  const [values, setValues] = useState<PlanInput>(() =>
    current
      ? planInput(current)
      : {
          patientId: patientId ?? captureContext?.patientId ?? "",
          consultationId: captureContext?.consultationId || undefined,
          title: "",
          items: [{ name: "" }],
        },
  );
  const [rowKeys, setRows] = useState(() =>
    values.items.map(() => crypto.randomUUID()),
  );
  const [basis] = useState(current?.versions.at(-1)?.version ?? 0);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (next: PlanInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setError("");
    setKey(crypto.randomUUID());
  };
  const update = (index: number, patch: Partial<PlanInput["items"][number]>) =>
    change({
      ...values,
      items: values.items.map((item, position) =>
        position === index ? { ...item, ...patch } : item,
      ),
    });
  const services = directory.entries.filter(
    (row) =>
      row.kind === "services" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(current ? "clinical.planedit" : "clinical.planNew")
            .title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = planInputSchema.safeParse(values);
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
            const saved = savePlan(
              parsed.data,
              context,
              key,
              current?.publicId,
              basis,
            );
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("clinical.plan", { plan: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Save Plan Draft",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Plan Context">
          {!current && !patientId && (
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
                const items = [{ name: "" }];
                setRows(items.map(() => crypto.randomUUID()));
                change({ patientId: value, title: "", items });
              }}
            />
          )}{" "}
          {(current || patientId) && (
            <p className="text-sm font-medium">
              {patientDisplayName(
                patients.patients.find(
                  (row) =>
                    row.publicId === values.patientId &&
                    row.organizationId === context.organizationId,
                ) ?? {},
              )}{" "}
            </p>
          )}
          <FormField name="title" label="Plan Title" error={errors.title}>
            {(props) => (
              <Input
                {...props}
                value={values.title}
                onChange={(event) =>
                  change({ ...values, title: event.target.value })
                }
              />
            )}
          </FormField>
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
          {current && (
            <FormField
              name="revisionReason"
              label="Revision Reason"
              error={errors.revisionReason}
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={values.revisionReason ?? ""}
                  onChange={(event) =>
                    change({ ...values, revisionReason: event.target.value })
                  }
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormSection title="Proposed Work">
          {values.items.map((item, index) => (
            <fieldset
              key={rowKeys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Planned Item {index + 1}
              </legend>

              {item.replacesIntentId && (
                <p className="text-sm text-muted-foreground">
                  Replaces{" "}
                  {current?.versions
                    .flatMap((v) => v.items)
                    .find((row) => row.intentId === item.replacesIntentId)
                    ?.name ?? "Earlier Planned Item"}
                </p>
              )}
              <FormField
                name={`items.${index}.name`}
                label="Planned Work"
                error={errors[`items.${index}.name`]}
              >
                {(props) => (
                  <Input
                    {...props}
                    value={item.name}
                    onChange={(event) =>
                      update(index, { name: event.target.value })
                    }
                  />
                )}
              </FormField>
              <FormSelection
                name={`items.${index}.serviceId`}
                label="Catalogue Service"
                value={item.serviceId ?? "none"}
                options={[
                  { value: "none", label: "Not Linked" },
                  ...services.map((row) => ({
                    value: row.publicId,
                    label: row.name,
                  })),
                ]}
                onValueChange={(value) =>
                  update(index, {
                    serviceId: value === "none" ? undefined : value,
                  })
                }
              />
              <FormField
                name={`items.${index}.targetText`}
                label="Anatomical Target Or Service Scope"
                error={errors[`items.${index}.targetText`]}
              >
                {(props) => (
                  <Input
                    {...props}
                    value={item.targetText ?? ""}
                    onChange={(event) =>
                      update(index, { targetText: event.target.value })
                    }
                  />
                )}
              </FormField>
              <FormField
                name={`items.${index}.instructions`}
                label="Plan Instructions"
                error={errors[`items.${index}.instructions`]}
              >
                {(props) => (
                  <Textarea
                    {...props}
                    value={item.instructions ?? ""}
                    onChange={(event) =>
                      update(index, { instructions: event.target.value })
                    }
                  />
                )}
              </FormField>
              <div className="flex flex-wrap gap-2">
                {item.intentId && (
                  <Button
                    variant="outline"
                    type="button"
                    onClick={() =>
                      change({
                        ...values,
                        items: values.items.map((row, position) =>
                          position === index
                            ? { name: "", replacesIntentId: item.intentId }
                            : row,
                        ),
                      })
                    }
                  >
                    Replace Future Intent
                  </Button>
                )}
                <Button
                  variant="ghost"
                  type="button"
                  onClick={() => {
                    change({
                      ...values,
                      items: values.items.filter(
                        (_, position) => position !== index,
                      ),
                    });
                    setRows(
                      rowKeys.filter((_, position) => position !== index),
                    );
                  }}
                >
                  Remove From This Revision
                </Button>
              </div>
            </fieldset>
          ))}
          {errors.items && (
            <p role="alert" className="text-sm text-destructive">
              {errors.items}
            </p>
          )}
          <Button
            className="w-fit"
            variant="outline"
            type="button"
            onClick={() => {
              change({ ...values, items: [...values.items, { name: "" }] });
              setRows([...rowKeys, crypto.randomUUID()]);
            }}
          >
            Add Planned Item
          </Button>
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
                    ? pageRegistry.build("clinical.plan", {
                        plan: current.publicId,
                      })
                    : patientId
                      ? pageRegistry.build("patient.plans", {
                          patient: patientId,
                        })
                      : pageRegistry.build("clinical.plans"),
                );
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Save Draft Revision</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
