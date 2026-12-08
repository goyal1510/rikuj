"use client";
import { useScopedPatient } from "../patients/patient-page";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { useLocalActionContext as useScope } from "../local/use-action-context";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { pageRegistry } from "../../config/navigation";
import { AppointmentFields } from "./appointment-fields";
import { schedulingRepository } from "./local-repository";
export function AppointmentNew({ patientId }: { patientId?: string } = {}) {
  const patient = useScopedPatient(patientId ?? "");
  if (patientId && !patient)
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  return <AppointmentNewBody key={patientId ?? "new"} patientId={patientId} />;
}
function AppointmentNewBody({ patientId }: { patientId?: string }) {
  const router = useRouter();
  const scope = useScope();
  const [commandId] = useState(() => crypto.randomUUID());
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(
            patientId ? "patient.appointmentNew" : "schedule.new",
          ).title
        }
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={patientId ? "patient.appointmentNew" : "schedule.new"}
            parameters={patientId ? { patient: patientId } : undefined}
          />
        }
      />
      <FormSection title="Appointment Details">
        <AppointmentFields
          lockedPatientId={patientId}
          onCancel={() =>
            router.push(
              patientId
                ? pageRegistry.build("patient.appointments", {
                    patient: patientId,
                  })
                : pageRegistry.build("schedule.calendar"),
            )
          }
          submitLabel="Confirm Appointment"
          onSave={(input) => {
            const saved = patientId
              ? schedulingRepository.confirmForPatient(
                  patientId,
                  input,
                  scope,
                  commandId,
                )
              : schedulingRepository.confirm(input, scope, commandId);
            router.replace(
              pageRegistry.build("schedule.detail", {
                appointment: saved.publicId,
              }),
            );
          }}
        />
      </FormSection>
    </PageLayout>
  );
}
