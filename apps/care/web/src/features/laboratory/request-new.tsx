"use client";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  labRequestInputSchema,
  labRequestSourceFields,
  type LabRequestInput,
} from "@rikuj/care-contracts/laboratory-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { pageRegistry } from "../../config/navigation";
import { laboratoryRepository } from "./local-repository";
export function LabRequestNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const directory = directoryStore.useValue();
  const [values, setValues] = useState<LabRequestInput>({
    subject: { basis: "local_patient", patientId: "" },
    sourceDescription: "",
    items: [{ name: "" }],
  });
  const [keys, setKeys] = useState(() => [crypto.randomUUID()]);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (next: LabRequestInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const tests = directory.entries.filter(
    (row) =>
      row.kind === "tests" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const update = (
    index: number,
    patch: Partial<LabRequestInput["items"][number]>,
  ) =>
    change({
      ...values,
      items: values.items.map((item, position) =>
        position === index ? { ...item, ...patch } : item,
      ),
    });
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("lab.new").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = labRequestInputSchema.safeParse(values);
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
            const saved = laboratoryRepository.intake(
              parsed.data,
              context,
              key,
            );
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("lab.request", { request: saved.publicId }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Laboratory Intake",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Patient Context">
          <FormSelection
            name="subjectBasis"
            label="Patient Reference Basis"
            value={values.subject.basis}
            options={[
              { value: "local_patient", label: "Registered Here" },
              { value: "source_only", label: "Source Record Only" },
            ]}
            onValueChange={(value) =>
              change({
                ...values,
                subject:
                  value === "local_patient"
                    ? { basis: "local_patient", patientId: "" }
                    : {
                        basis: "source_only",
                        sourceName: "",
                        sourceIssuer: "",
                      },
              })
            }
          />
          {values.subject.basis === "local_patient" ? (
            <FormSelection
              name="patientId"
              label="Patient"
              error={errors["subject.patientId"]}
              value={values.subject.patientId}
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
              onValueChange={(value) =>
                change({
                  ...values,
                  subject: { basis: "local_patient", patientId: value },
                })
              }
            />
          ) : (
            (
              ["sourceName", "sourceIssuer", "sourcePatientReference"] as const
            ).map((name, index) => (
              <FormField
                key={name}
                name={name}
                label={
                  [
                    "Source-Described Person",
                    "Issuing Organisation",
                    "Source Patient Reference",
                  ][index]!
                }
                error={errors[`subject.${name}`]}
              >
                {(props) => (
                  <Input
                    {...props}
                    value={
                      values.subject.basis === "source_only"
                        ? (values.subject[name] ?? "")
                        : ""
                    }
                    onChange={(event) => {
                      if (values.subject.basis === "source_only")
                        change({
                          ...values,
                          subject: {
                            ...values.subject,
                            [name]: event.target.value,
                          },
                        });
                    }}
                  />
                )}
              </FormField>
            ))
          )}
        </FormSection>
        <FormSection title="Request Source">
          <ConfiguredFields
            fields={labRequestSourceFields}
            values={values}
            errors={errors}
            onValueChange={(key, text) => change({ ...values, [key]: text })}
          />
        </FormSection>
        <FormSection title="Requested Tests">
          {values.items.map((item, index) => (
            <fieldset
              key={keys[index]}
              className="grid gap-4 rounded-md border p-4"
            >
              <legend className="px-2 text-sm font-medium">
                Requested Item {index + 1}
              </legend>
              <FormSelection
                name={`items.${index}.testId`}
                label="Catalogue Test"
                value={item.testId ?? "none"}
                options={[
                  { value: "none", label: "Not Linked" },
                  ...tests.map((test) => ({
                    value: test.publicId,
                    label: test.name,
                  })),
                ]}
                onValueChange={(value) => {
                  const test = tests.find((test) => test.publicId === value);
                  update(index, {
                    testId: test?.publicId,
                    name: test?.name ?? item.name,
                  });
                }}
              />
              {(
                [
                  ["name", "Requested Test As Supplied"],
                  ["specimenDescription", "Requested Specimen Context"],
                  ["testingPartyText", "Testing Organisation As Supplied"],
                  ["reportingPartyText", "Reporting Organisation As Supplied"],
                ] as const
              ).map(([name, label]) => (
                <FormField
                  key={name}
                  name={`items.${index}.${name}`}
                  label={label}
                  error={errors[`items.${index}.${name}`]}
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={item[name] ?? ""}
                      onChange={(event) =>
                        update(index, { [name]: event.target.value })
                      }
                    />
                  )}
                </FormField>
              ))}
              <Button
                variant="ghost"
                className="w-fit"
                type="button"
                onClick={() => {
                  change({
                    ...values,
                    items: values.items.filter(
                      (_, position) => position !== index,
                    ),
                  });
                  setKeys(keys.filter((_, position) => position !== index));
                }}
              >
                Remove Requested Item
              </Button>
            </fieldset>
          ))}
          {errors.items && (
            <p role="alert" className="text-sm text-destructive">
              {errors.items}
            </p>
          )}
          <Button
            variant="outline"
            className="w-fit"
            type="button"
            onClick={() => {
              change({ ...values, items: [...values.items, { name: "" }] });
              setKeys([...keys, crypto.randomUUID()]);
            }}
          >
            Add Requested Test
          </Button>
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clearDirty();
                setDirty(false);
                router.push(pageRegistry.build("lab.requests"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Record Intake</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
