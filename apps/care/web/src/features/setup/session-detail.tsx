"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import type { AppointmentView } from "@rikuj/care-contracts/scheduling-view";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage, ErrorState } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from "@rikuj/ui/table";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { directoryStore } from "../directories/local-repository";
import { calendarStore, calendarRepository } from "./calendar-repository";
import { setupStore } from "./local-repository";
import {
  sessionPresentation,
  sessionChangeLabel,
} from "./session-presentation";
const helper = createColumnHelper<DataTableFeatures, AppointmentView>();
export function ServiceSessionDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "bookings" | "history";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    calendar = calendarStore.useValue(),
    setup = setupStore.useValue(),
    directory = directoryStore.useValue(),
    scheduling = schedulingStore.useValue(),
    patients = patientStore.useValue();
  const [error, setError] = useState("");
  const { view, onViewChange } = useScopedTableView(
    "admin.sessionBookings",
    ["patient", "date", "time", "service", "state"],
    ["state"],
  );
  const row = calendar.sessions.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const appointments = patientRecordsInScope(
    scheduling.appointments,
    patients.patients,
    context,
  ).filter((a) => a.serviceSessionId === publicId);
  const columns = helper.columns([
    helper.accessor(
      (a) => {
        const patient = patientInScope(patients.patients, a.patientId, context);
        return patient ? patientDisplayName(patient) : "Patient Unavailable";
      },
      {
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
      },
    ),
    helper.accessor("localDate", {
      id: "date",
      header: "Appointment Date",
      cell: ({ getValue }) => formatCivilDate(getValue()),
    }),
    helper.accessor("localTime", { id: "time", header: "Appointment Time" }),
    helper.accessor("service", { header: "Service At Booking" }),
    helper.accessor("state", {
      header: "Booking State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">
          {getValue() === "confirmed" ? "Confirmed" : "Cancelled"}
        </StatusBadge>
      ),
    }),
  ]);
  if (!row)
    return (
      <UnavailablePage title="Service Session Not Available In This Workspace" />
    );
  if (
    section === "bookings" &&
    !pageRegistry.isVisible("admin.sessionBookings", w.displayContext)
  )
    return <UnavailablePage title="Session Bookings Not Available" />;
  const info = sessionPresentation(
    row,
    context,
    setup.offers,
    directory.entries,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        title={info.name}
        reference={publicId}
        actions={
          <Button
            variant="outline"
            onClick={() => {
              try {
                calendarRepository.setClosed(publicId, !row.closed, context);
                setError("");
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : "Unable To Change Session",
                );
              }
            }}
          >
            <ActionIcon intent="toggle" />

            {row.closed ? "Reopen Session" : "Close Session"}
          </Button>
        }
      />
      {error && <ErrorState title={error} />}
      {section === "overview" && (
        <FormSection title="Service Session Information">
          <RecordFieldList
            fields={[
              {
                key: "service",
                label: "Current Offered Service",
                value: info.offer ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("admin.serviceOffer", {
                      offering: info.offer.publicId,
                    })}
                  >
                    {info.serviceName}
                  </WorkspaceLink>
                ) : (
                  info.serviceName
                ),
              },
              {
                key: "doctor",
                label: "Current Offering Doctor",
                value:
                  profiles.find((p) => p.id === info.offer?.clinicianId)
                    ?.name ?? "Doctor Unavailable",
              },
              {
                key: "start",
                label: "Starts",
                value: `${formatCivilDate(row.startsOn)} · ${row.startsAt}`,
              },
              {
                key: "end",
                label: "Ends (Excluded)",
                value: `${formatCivilDate(row.endsOn)} · ${row.endsAt}`,
              },
              {
                key: "zone",
                label: "Clinic Timezone",
                value: w.facility.timezone,
              },
              {
                key: "state",
                label: "Booking Availability",
                value: (
                  <StatusBadge tone={row.closed ? "neutral" : "success"}>
                    {row.closed ? "Closed" : "Open"}
                  </StatusBadge>
                ),
              },
              {
                key: "capacity",
                label: "Configured Booking Capacity",
                value:
                  row.bookingCapacity === undefined
                    ? "Not Set"
                    : String(row.bookingCapacity),
              },
              {
                key: "recorded",
                label: "Recorded",
                value: `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === row.recordedBy)?.name ?? "Account Reference Unavailable"}`,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "bookings" && (
        <FormSection title="Linked Appointment Records">
          <DataTable
            columns={columns}
            data={appointments}
            getRowId={(a) => a.publicId}
            rowLabel={(a) => {
              const patient = patientInScope(
                patients.patients,
                a.patientId,
                context,
              );
              return patient ? patientDisplayName(patient) : "Appointment";
            }}
            view={view}
            onViewChange={onViewChange}
            labels={{
              patient: "Patient",
              date: "Appointment Date",
              time: "Appointment Time",
              service: "Service At Booking",
              state: "Booking State",
            }}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Session Changes">
          {row.history.length ? (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recorded Change</TableHead>
                    <TableHead>Recorded</TableHead>
                    <TableHead>Recorded By</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[...row.history].reverse().map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{sessionChangeLabel(item)}</TableCell>
                      <TableCell>
                        {formatInstant(item.at, w.facility.timezone)}
                      </TableCell>
                      <TableCell>
                        {profiles.find((p) => p.id === item.actorId)?.name ??
                          "Account Reference Unavailable"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Session Change Recorded
            </p>
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
