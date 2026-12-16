"use client";
import { useState } from "react";
import { SelectionChip } from "@rikuj/ui/chips";
import { recordedChanges, type ChangeRow } from "./change-audit-projection";
import { setupStore } from "./local-repository";
import { patientStore } from "../patients/local-repository";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { directoryStore } from "../directories/local-repository";
import { tariffStore } from "./tariff-repository";
import { calendarStore } from "./calendar-repository";
import { clinicalStore } from "../clinical/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
const helper = createColumnHelper<DataTableFeatures, ChangeRow>();
const recordingAccountName = (actorId: string) =>
  profiles.find((profile) => profile.id === actorId)?.name ??
  "Recording Account Unavailable";
export function ChangeAuditPage() {
  const [areaFilter, setAreaFilter] = useState("all");
  const [actorFilter, setActorFilter] = useState("all");
  const w = useWorkspace();
  const directory = directoryStore.useValue();
  const tariffs = tariffStore.useValue();
  const calendar = calendarStore.useValue();
  const scheduling = schedulingStore.useValue();
  const setup = setupStore.useValue();
  const patients = patientStore.useValue();
  const clinical = clinicalStore.useValue();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const events = recordedChanges(
    {
      directory: directory.entries,
      tariffs: tariffs.tariffs,
      sessions: calendar.sessions,
      offers: setup.offers,
      appointments: scheduling.appointments,
      patients: patients.patients,
      consultations: clinical.consultations,
    },
    context,
  );
  const columns = helper.columns([
    helper.accessor("at", {
      header: "Recorded At",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor("recordName", {
      header: "Record",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={row.original.href}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("action", {
      header: "Change",
      enableHiding: false,
    }),
    helper.accessor("area", { header: "Area", enableGrouping: true }),
    helper.accessor((row) => recordingAccountName(row.actorId), {
      id: "actorId",
      header: "Recorded By",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "admin.audit",
    ["at", "recordName", "action", "area", "actorId"],
    ["area"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("admin.audit").title} />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard
          label="Recorded Changes"
          value={events.length}
          labelRows={2}
        />
        <MetricCard
          label="Rate Versions"
          value={events.filter((row) => row.area === "Rates").length}
          labelRows={2}
        />
        <MetricCard
          label="Appointment Changes"
          value={events.filter((row) => row.area === "Appointments").length}
          labelRows={2}
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setAreaFilter("all");
          setActorFilter("all");
        }}
        activeFilterCount={
          Number(areaFilter !== "all") + Number(actorFilter !== "all")
        }
        filters={
          <>
            <div className="w-full sm:w-48">
              <SelectionChip
                label="Change Area"
                value={areaFilter}
                onValueChange={setAreaFilter}
                options={[
                  { value: "all", label: "All Areas" },
                  ...Array.from(new Set(events.map((row) => row.area)))
                    .sort()
                    .map((area) => ({ value: area, label: area })),
                ]}
              />
            </div>
            <div className="w-full sm:w-56">
              <SelectionChip
                label="Recording Account"
                value={actorFilter}
                onValueChange={setActorFilter}
                options={[
                  { value: "all", label: "All Recording Accounts" },
                  ...Array.from(new Set(events.map((row) => row.actorId)))
                    .map((actorId) => ({
                      value: actorId,
                      label: recordingAccountName(actorId),
                    }))
                    .sort((a, b) => a.label.localeCompare(b.label)),
                ]}
              />
            </div>
          </>
        }
        data={events.filter(
          (row) =>
            (areaFilter === "all" || row.area === areaFilter) &&
            (actorFilter === "all" || row.actorId === actorFilter),
        )}
        columns={columns}
        getRowId={(row) => row.id}
        rowLabel={(row) => `${row.recordName} ${row.action}`}
        labels={{
          at: "Recorded At",
          recordName: "Record",
          action: "Change",
          area: "Area",
          actorId: "Recorded By",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
