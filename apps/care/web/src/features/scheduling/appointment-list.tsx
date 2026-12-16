"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { pageRegistry } from "../../config/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { schedulingStore, doctors } from "./local-repository";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { patientStore } from "../patients/local-repository";
import { appointmentQueueRows, type AppointmentQueueRow } from "./presentation";
import { useScopedTableView } from "../workspace/use-table-view";
import { PatientPage } from "../patients/patient-page";
const helper = createColumnHelper<DataTableFeatures, AppointmentQueueRow>();
export function AppointmentList({
  patientId,
  embedded = false,
}: { patientId?: string; embedded?: boolean } = {}) {
  const w = useWorkspace();
  const state = schedulingStore.useValue();
  const patients = patientStore.useValue();
  const [stateFilter, setStateFilter] = useState("all");
  const allRows = appointmentQueueRows(
    state.appointments,
    state.attendances,
    patients.patients,
    { organizationId: w.organization.id, facilityId: w.facility.id },
  ).filter((row) => !patientId || row.patientId === patientId);
  const rows = allRows.filter(
    (row) => stateFilter === "all" || row.statusLabel === stateFilter,
  );
  const columns = helper.columns([
    helper.accessor("patientName", {
      id: "patient",
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("schedule.detail", {
            appointment: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("localDate", {
      header: "Date",
      cell: ({ row }) => formatCivilDate(row.original.localDate),
    }),
    helper.accessor("localTime", { header: "Time" }),
    helper.accessor("service", { header: "Service" }),
    helper.accessor(
      (row) =>
        doctors.find((doctor) => doctor.id === row.clinicianId)?.name ??
        "Not Recorded",
      { id: "doctor", header: "Doctor" },
    ),
    helper.accessor("statusLabel", {
      id: "status",
      header: "Status",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "Cancelled" ? "neutral" : "success"}>
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    patientId ? "patient.appointments" : "schedule.calendar",
    ["patient", "localDate", "localTime", "service", "doctor", "status"],
    ["status"],
  );
  const table = (
    <>
      <DataTable
        onResetFilters={() => {
          setStateFilter("all");
        }}
        activeFilterCount={Number(stateFilter !== "all")}
        filters={
          <SelectionChip
            label="Appointment Status"
            value={stateFilter}
            options={[
              { value: "all", label: "All Statuses" },
              ...["Confirmed", "Checked In", "Cancelled"].map((value) => ({
                value,
                label: value,
              })),
            ]}
            onValueChange={setStateFilter}
          />
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.patientName} · ${formatCivilDate(row.localDate)} · ${row.localTime} · ${row.service}`
        }
        labels={{
          patient: "Patient",
          localDate: "Date",
          localTime: "Time",
          service: "Service",
          doctor: "Doctor",
          status: "Status",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </>
  );
  if (embedded) return <div className="grid gap-5">{table}</div>;
  if (patientId)
    return (
      <PatientPage publicId={patientId} pageKey="patient.appointments">
        {table}
      </PatientPage>
    );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("schedule.calendar").title}
        actions={
          w.displayContext.capabilities.has("care.appointment.confirm") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("schedule.new")}>
                <ActionIcon intent="schedule" />
                Book Appointment
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        {["Confirmed", "Checked In", "Cancelled"].map((label) => (
          <MetricCard
            key={label}
            label={label}
            value={allRows.filter((row) => row.statusLabel === label).length}
          />
        ))}
      </div>
      {table}
    </PageLayout>
  );
}
