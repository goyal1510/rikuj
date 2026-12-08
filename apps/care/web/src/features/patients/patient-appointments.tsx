"use client";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PatientPage } from "./patient-page";
import { AppointmentList } from "../scheduling/appointment-list";
import { ArrivalsPage } from "../scheduling/arrivals-page";
export function PatientAppointments({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  return (
    <PatientPage
      publicId={publicId}
      pageKey="patient.appointments"
      actions={
        pageRegistry.isVisible("patient.appointmentNew", w.displayContext) && (
          <Button variant="outline" asChild>
            <WorkspaceLink
              href={pageRegistry.build("patient.appointmentNew", {
                patient: publicId,
              })}
            >
              {pageRegistry.get("patient.appointmentNew").title}
            </WorkspaceLink>
          </Button>
        )
      }
      secondaryActions={
        pageRegistry.isVisible("patient.walkIn", w.displayContext) && (
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build("patient.walkIn", { patient: publicId })}
            >
              {pageRegistry.get("patient.walkIn").title}
            </WorkspaceLink>
          </DropdownMenuItem>
        )
      }
    >
      <Tabs defaultValue="appointments">
        <TabsList>
          <TabsTrigger value="appointments">Appointments</TabsTrigger>
          <TabsTrigger value="arrivals">Arrivals</TabsTrigger>
        </TabsList>
        <TabsContent value="appointments">
          <AppointmentList patientId={publicId} embedded />
        </TabsContent>
        <TabsContent value="arrivals">
          <ArrivalsPage patientId={publicId} embedded />
        </TabsContent>
      </Tabs>
    </PatientPage>
  );
}
