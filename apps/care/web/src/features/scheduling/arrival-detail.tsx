"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { schedulingStore, schedulingRepository } from "./local-repository";
import { arrivalRows, arrivalState } from "./arrival-presentation";
export function ArrivalDetail({ publicId }: { publicId: string }) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = schedulingStore.useValue(),
    patients = patientStore.useValue(),
    clinical = clinicalStore.useValue();
  const [error, setError] = useState("");
  const row = arrivalRows(state.attendances, patients.patients, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row) return <UnavailablePage title="Arrival Is Unavailable" />;
  const appointment = state.appointments.find(
    (item) =>
      item.publicId === row.appointmentId &&
      item.patientId === row.patientId &&
      inLocalScope(item, context),
  );
  const consultations = clinical.consultations.filter(
    (item) =>
      item.attendanceId === row.publicId &&
      item.patientId === row.patientId &&
      inLocalScope(item, context),
  );
  const actor = (id: string | undefined) =>
    profiles.find((profile) => profile.id === id)?.name ??
    "Account Not Recorded";
  const at = (value: string | undefined) =>
    value ? formatInstant(value, w.facility.timezone) : "Not Recorded";
  const status = arrivalState(row);
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("schedule.arrivalDetail").title}
        actions={
          w.displayContext.capabilities.has("care.appointment.confirm") &&
          !row.routedAt &&
          !row.departedAt ? (
            <Button
              variant="outline"
              onClick={() => {
                try {
                  schedulingRepository.route(row.publicId, context);
                  setError("");
                } catch (e) {
                  setError(
                    e instanceof Error ? e.message : "Unable To Route Arrival",
                  );
                }
              }}
            >
              <ActionIcon intent="assign" />
              Route To Doctor
            </Button>
          ) : undefined
        }
      />
      {error && <ErrorState title={error} />}
      <FormSection title="Arrival Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("patient.detail", {
                    patient: row.patientId,
                  })}
                >
                  {row.patientName}
                </WorkspaceLink>
              ),
            },
            {
              key: "route",
              label: "Entry Route",
              value: row.entryRoute === "booked" ? "Booked" : "Walk-In",
            },
            {
              key: "destination",
              label: "Destination",
              value: row.destination,
            },
            { key: "doctor", label: "Doctor", value: actor(row.clinicianId) },
            {
              key: "recorded",
              label: "Check-In Recorded",
              value: `${at(row.recordedAt)} · ${actor(row.recordedBy)}`,
            },
            {
              key: "reported",
              label: "Reported Arrival",
              value: at(row.reportedArrivalAt),
            },
            {
              key: "state",
              label: "Routing",
              value: (
                <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
              ),
            },
            {
              key: "routed",
              label: "Routed",
              value: row.routedAt
                ? `${at(row.routedAt)} · ${actor(row.routedBy)}`
                : "Not Recorded",
            },
            {
              key: "departure",
              label: "Departure Recorded",
              value: at(row.departedAt),
            },
          ]}
        />
      </FormSection>
      <FormSection title="Connected Records">
        <RecordFieldList
          fields={[
            {
              key: "appointment",
              label: "Linked Appointment",
              value: appointment ? (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("schedule.detail", {
                    appointment: appointment.publicId,
                  })}
                >
                  {formatCivilDate(appointment.localDate)} ·{" "}
                  {appointment.localTime} · {appointment.service}
                </WorkspaceLink>
              ) : row.appointmentId ? (
                "Appointment Unavailable"
              ) : (
                "No Linked Appointment"
              ),
            },
            {
              key: "consultations",
              label: "Recorded Consultations",
              value: consultations.length ? (
                <div className="grid gap-2">
                  {consultations.map((item) => (
                    <WorkspaceLink
                      key={item.publicId}
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.detail", {
                        consultation: item.publicId,
                      })}
                    >
                      {row.patientName} · Started {at(item.startedAt)}
                    </WorkspaceLink>
                  ))}
                </div>
              ) : (
                "No Consultation Recorded"
              ),
            },
          ]}
        />
      </FormSection>
    </PageLayout>
  );
}
