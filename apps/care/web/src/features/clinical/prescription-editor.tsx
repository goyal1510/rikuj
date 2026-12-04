"use client";
import { useState } from "react";
import { clinicalCapturePreset } from "./capture-context";
import { formatInstant } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  prescriptionInputSchema,
  prescriptionLineFields,
  type PrescriptionInput,
  type PrescriptionView,
} from "@rikuj/care-contracts/prescription-view";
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
import { patientStore, operatingDate } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { clinicalStore } from "./local-repository";
import {
  prescriptionStore,
  prescriptionInput,
  prescriptionRepository,
} from "./prescription-repository";
import { pageRegistry } from "../../config/navigation";
export function PrescriptionEditor({
  publicId,
  preset = {},
}: {
  publicId?: string;
  preset?: { patient?: string; consultation?: string };
}) {
  const context = useLocalActionContext();
  const data = prescriptionStore.useValue();
  const patients = patientStore.useValue(),
    clinical = clinicalStore.useValue();
  const initial = publicId
    ? undefined
    : clinicalCapturePreset(
        preset,
        context,
        patients.patients,
        clinical.consultations,
      );
  const current = publicId
    ? data.prescriptions.find(
        (row) =>
          row.publicId === publicId &&
          row.authorId === context.actorId &&
          inLocalScope(row, context),
      )
    : undefined;
  if (context.actorId !== "doctor")
    return (
      <UnavailablePage title="This Action Requires The Authoring Doctor" />
    );
  if (publicId && !current)
    return (
      <UnavailablePage title="Prescription Not Available For This Author And Workspace" />
    );
  if (!publicId && !initial)
    return <UnavailablePage title="Prescription Context Is Unavailable" />;
  return (
    <PrescriptionEditorBody
      key={publicId ?? `${preset.patient ?? ""}/${preset.consultation ?? ""}`}
      current={current}
      initialContext={initial}
    />
  );
}
function PrescriptionEditorBody({
  current,
  initialContext,
}: {
  current?: PrescriptionView;
  initialContext?: { patientId: string; consultationId: string };
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const directory = directoryStore.useValue();
  const clinical = clinicalStore.useValue();
  const [values, setValues] = useState<PrescriptionInput>(() =>
    current
      ? prescriptionInput(current)
      : {
          patientId: initialContext?.patientId ?? "",
          consultationId: initialContext?.consultationId || undefined,
          authoredOn: operatingDate,
          items: [{ medicationText: "", directionsText: "" }],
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
  const change = (next: PrescriptionInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setError("");
    setKey(crypto.randomUUID());
  };
  const update = (
    index: number,
    patch: Partial<PrescriptionInput["items"][number]>,
  ) =>
    change({
      ...values,
      items: values.items.map((item, position) =>
        position === index ? { ...item, ...patch } : item,
      ),
    });
  const products = directory.entries.filter(
    (row) =>
      row.kind === "products" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={
          pageRegistry.get(
            current ? "clinical.prescriptionEdit" : "clinical.prescriptionNew",
          ).title
        }
      />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = prescriptionInputSchema.safeParse({
            ...values,
            authoredOn: String(
              new FormData(event.currentTarget).get("authoredOn") ??
                values.authoredOn,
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
            const saved = prescriptionRepository.save(
              parsed.data,
              context,
              key,
              current?.publicId,
              basis,
            );
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("clinical.prescription", {
                prescription: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Save Prescription Draft",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Prescription Context">
          {current ? (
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
                const nextItems = [{ medicationText: "", directionsText: "" }];
                setRows(nextItems.map(() => crypto.randomUUID()));
                change({
                  ...values,
                  patientId: value,
                  consultationId: undefined,
                  items: nextItems,
                });
              }}
            />
          )}
          <FormField
            name="authoredOn"
            label="Authoring Date"
            error={errors.authoredOn}
          >
            {(props) => (
              <Input
                {...props}
                type="date"
                value={values.authoredOn}
                onInput={(event) =>
                  change({ ...values, authoredOn: event.currentTarget.value })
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
        <FormSection title="Prescribed Items">
          {values.items.map((item, index) => (
            <fieldset
              key={rowKeys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Prescription Item {index + 1}
              </legend>

              <FormSelection
                name={`items.${index}.productId`}
                label="Catalogue Reference"
                value={item.productId ?? "none"}
                options={[
                  { value: "none", label: "Not Linked" },
                  ...products.map((row) => ({
                    value: row.publicId,
                    label: row.name,
                  })),
                ]}
                onValueChange={(value) =>
                  update(index, {
                    productId: value === "none" ? undefined : value,
                  })
                }
              />
              <div className="grid gap-4 sm:grid-cols-2">
                {prescriptionLineFields.map((field) => (
                  <div
                    key={field.key}
                    className={
                      field.key === "directionsText" ||
                      field.key === "medicationText"
                        ? "sm:col-span-2"
                        : undefined
                    }
                  >
                    <FormField
                      name={`items.${index}.${field.key}`}
                      label={field.label}
                      error={errors[`items.${index}.${field.key}`]}
                    >
                      {(props) =>
                        field.key === "directionsText" ? (
                          <Textarea
                            {...props}
                            value={item.directionsText}
                            onChange={(event) =>
                              update(index, {
                                directionsText: event.target.value,
                              })
                            }
                          />
                        ) : (
                          <Input
                            {...props}
                            inputMode={
                              field.key === "quantity" ? "decimal" : undefined
                            }
                            value={item[field.key] ?? ""}
                            onInput={(event) =>
                              update(index, {
                                [field.key]: event.currentTarget.value,
                              })
                            }
                          />
                        )
                      }
                    </FormField>
                  </div>
                ))}
              </div>
              <Button
                variant="ghost"
                type="button"
                className="w-fit"
                onClick={() => {
                  change({
                    ...values,
                    items: values.items.filter(
                      (_, position) => position !== index,
                    ),
                  });
                  setRows(rowKeys.filter((_, position) => position !== index));
                }}
              >
                Remove Item
              </Button>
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
              change({
                ...values,
                items: [
                  ...values.items,
                  { medicationText: "", directionsText: "" },
                ],
              });
              setRows([...rowKeys, crypto.randomUUID()]);
            }}
          >
            Add Prescription Item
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
                    ? pageRegistry.build("clinical.prescription", {
                        prescription: current.publicId,
                      })
                    : pageRegistry.build("clinical.prescriptions"),
                );
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Save Draft</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
