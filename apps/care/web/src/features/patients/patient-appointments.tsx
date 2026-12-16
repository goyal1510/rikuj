"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PatientPage } from "./patient-page";
import { AppointmentList } from "../scheduling/appointment-list";
import { ArrivalsPage } from "../scheduling/arrivals-page";
export function PatientAppointments({
  publicId,
  view = "appointments",
}: {
  publicId: string;
  view?: "appointments" | "arrivals";
}) {
  const w = useWorkspace();
  const primary =
    view === "arrivals" ? "patient.walkIn" : "patient.appointmentNew";
  const secondary =
    view === "arrivals" ? "patient.appointmentNew" : "patient.walkIn";
  return (
    <PatientPage
      publicId={publicId}
      pageKey={
        view === "arrivals" ? "patient.arrivals" : "patient.appointments"
      }
      actions={
        pageRegistry.isVisible(primary, w.displayContext) && (
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={pageRegistry.build(primary, {
                patient: publicId,
              })}
            >
              <ActionIcon
                intent={view === "arrivals" ? "create" : "schedule"}
              />

              {pageRegistry.get(primary).title}
            </WorkspaceLink>
          </Button>
        )
      }
      secondaryActions={
        pageRegistry.isVisible(secondary, w.displayContext) && (
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build(secondary, { patient: publicId })}
            >
              <ActionIcon
                intent={view === "arrivals" ? "schedule" : "create"}
              />

              {pageRegistry.get(secondary).title}
            </WorkspaceLink>
          </DropdownMenuItem>
        )
      }
    >
      {view === "appointments" ? (
        <AppointmentList patientId={publicId} embedded />
      ) : (
        <ArrivalsPage patientId={publicId} embedded />
      )}
    </PatientPage>
  );
}
