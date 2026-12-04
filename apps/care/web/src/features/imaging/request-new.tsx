"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  imagingRequestSchema,
  imagingRequestFields,
  type ImagingRequestInput,
} from "@rikuj/care-contracts/imaging-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { imagingRepository } from "./local-repository";
export function ImagingRequestNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const [value, setValue] = useState<ImagingRequestInput>({
    subject: { basis: "local_patient", patientId: "" },
    examination: "",
    sourceContext: "",
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<ImagingRequestInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("imaging.new").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = imagingRequestSchema.safeParse(value);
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
            const saved = imagingRepository.intake(parsed.data, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("imaging.request", {
                request: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error
                ? e.message
                : "Unable To Record Imaging Intake",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Patient Context">
          <FormSelection
            name="subjectBasis"
            label="Patient Reference Basis"
            value={value.subject.basis}
            options={[
              { value: "local_patient", label: "Registered Here" },
              { value: "source_only", label: "Source Record Only" },
            ]}
            onValueChange={(basis) =>
              change({
                subject:
                  basis === "local_patient"
                    ? { basis: "local_patient", patientId: "" }
                    : {
                        basis: "source_only",
                        sourceName: "",
                        sourceIssuer: "",
                      },
              })
            }
          />
          {value.subject.basis === "local_patient" ? (
            <FormSelection
              name="patientId"
              label="Patient"
              value={value.subject.patientId}
              error={errors["subject.patientId"]}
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
              onValueChange={(id) =>
                change({ subject: { basis: "local_patient", patientId: id } })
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
                      value.subject.basis === "source_only"
                        ? (value.subject[name] ?? "")
                        : ""
                    }
                    onChange={(event) => {
                      if (value.subject.basis === "source_only")
                        change({
                          subject: {
                            ...value.subject,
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
        <FormSection title="Requested Imaging">
          <ConfiguredFields
            fields={imagingRequestFields}
            values={value}
            errors={errors}
            onValueChange={(key, text) => change({ [key]: text })}
          />
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                router.push(pageRegistry.build("imaging.requests"));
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
