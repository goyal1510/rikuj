"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { MetricCard, WorkItemCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { FormSection } from "@rikuj/ui/form-layout";
import { EmptyState } from "@rikuj/ui/page-state";
import { PersonalTaskList } from "./personal-task-list";
import { myDayProjection } from "./my-day-projection";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore, operatingDate } from "../patients/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { clinicalStore } from "../clinical/local-repository";
export function MyDay() {
  const w = useWorkspace();
  const patientState = patientStore.useValue();
  const scheduling = schedulingStore.useValue();
  const clinical = clinicalStore.useValue();
  const { patients, appointments, arrivals, unsigned, waiting } =
    myDayProjection(
      {
        patients: patientState.patients,
        appointments: scheduling.appointments,
        attendances: scheduling.attendances,
        consultations: clinical.consultations,
      },
      { organizationId: w.organization.id, facilityId: w.facility.id },
      operatingDate,
    );
  const canRegister = w.displayContext.capabilities.has(
    "care.registration.create",
  );
  const canClinical = w.displayContext.capabilities.has(
    "care.clinical.consultations.search",
  );
  const name = (id: string) => {
    const patient = patients.find((row) => row.publicId === id);
    return patient ? patientDisplayName(patient) : "Patient Unavailable";
  };
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("start.day").title}
        actions={
          canRegister ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("patient.new")}>
                <ActionIcon intent="create" />
                Register Patient
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <p className="text-sm text-muted-foreground">
        {formatCivilDate(operatingDate)}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Appointments Today" value={appointments.length} />
        <MetricCard label="Waiting To Be Seen" value={waiting.length} />
        <MetricCard label="Patients" value={patients.length} />
        {canClinical ? (
          <MetricCard label="Unsigned Notes" value={unsigned.length} />
        ) : (
          <MetricCard
            label="Routing Needed"
            value={arrivals.filter((row) => !row.routedAt).length}
          />
        )}
      </div>
      <div className="grid items-start gap-6 xl:grid-cols-[1.3fr_1fr]">
        <FormSection title="Schedule">
          <div className="grid gap-3">
            {appointments.length ? (
              appointments
                .slice()
                .sort((a, b) => a.localTime.localeCompare(b.localTime))
                .map((row) => (
                  <WorkItemCard
                    key={row.publicId}
                    title={name(row.patientId)}
                    meta={`${row.localTime} · ${row.service}`}
                    actions={
                      <Button asChild variant="outline" size="sm">
                        <WorkspaceLink
                          href={pageRegistry.build("schedule.detail", {
                            appointment: row.publicId,
                          })}
                        >
                          Open
                        </WorkspaceLink>
                      </Button>
                    }
                  />
                ))
            ) : (
              <EmptyState title="No Appointments Today" />
            )}
          </div>
        </FormSection>
        <FormSection title="Today's Tasks">
          <PersonalTaskList />
        </FormSection>
      </div>
    </PageLayout>
  );
}
