"use client";
import { useState } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { Button } from "@rikuj/ui/button";
import { ErrorState } from "@rikuj/ui/page-state";
import { useRouter } from "next/navigation";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { recordHospitalIntake } from "./intake-repository";
import type { HospitalIntakeInput } from "@rikuj/care-contracts/hospital-view";
export function HospitalIntakePage() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue();
  const [values, setValues] = useState<HospitalIntakeInput>({
      patientId: "",
      recommendationText: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (field: keyof HospitalIntakeInput, value: string) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("hospital.new").title}
        breadcrumbs={<PageBreadcrumbs pageKey="hospital.new" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = recordHospitalIntake(values, context, key);
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("hospital.detail", { stay: row.publicId }),
            );
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Admission Request"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Supplied Recommendation">
          <FormSelection
            name="patient"
            label="Patient"
            value={values.patientId}
            options={patients.patients
              .filter(
                (row) =>
                  row.organizationId === context.organizationId &&
                  row.facilityIds.includes(context.facilityId),
              )
              .map((row) => ({
                value: row.publicId,
                label: (patientDisplayName(row)),
              }))}
            onValueChange={(value) => change("patientId", value)}
          />
          <ConfiguredFields
            fields={[
              {
                key: "recommendationText",
                label: "Recommendation And Intended Service",
                mode: "area",
              },
              {
                key: "sourceName",
                label: "Source Person Or Organisation",
                mode: "text",
              },
              {
                key: "sourceTimingText",
                label: "Source Event Timing",
                mode: "text",
              },
              { key: "evidence", label: "Supporting Evidence", mode: "area" },
            ]}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Recommendation</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("hospital.admissions")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
