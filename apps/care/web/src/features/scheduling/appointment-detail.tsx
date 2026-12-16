"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  appointmentInputSchema,
  type AppointmentView,
} from "@rikuj/care-contracts/scheduling-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { ErrorState, EmptyState, UnavailablePage } from "@rikuj/ui/page-state";
import { StatusBadge } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@rikuj/ui/sheet";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { calendarStore } from "../setup/calendar-repository";
import { clinicalStore } from "../clinical/local-repository";
import {
  schedulingStore,
  schedulingRepository,
  doctors,
} from "./local-repository";
import { appointmentRequestStore } from "./request-repository";
import { AppointmentFields } from "./appointment-fields";
import { appointmentState } from "./presentation";
const actor = (id: string) =>
  profiles.find((p) => p.id === id)?.name ?? "Recording Account Unavailable";
export function AppointmentDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "arrival";
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    router = useRouter();
  const state = schedulingStore.useValue(),
    calendar = calendarStore.useValue(),
    requests = appointmentRequestStore.useValue(),
    clinical = clinicalStore.useValue();
  patientStore.useValue();
  const [error, setError] = useState(""),
    [open, setOpen] = useState(false),
    [commandId, setCommandId] = useState(() => crypto.randomUUID());
  const item = state.appointments.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = item
    ? patientRepository.get(context, item.patientId)
    : undefined;
  if (!item || !patient)
    return <UnavailablePage title="Appointment Is Unavailable" />;
  const attendance = state.attendances.find(
    (r) =>
      r.appointmentId === publicId &&
      r.patientId === item.patientId &&
      inLocalScope(r, context),
  );
  const contact = attendance
    ? clinical.consultations.find(
        (r) =>
          r.attendanceId === attendance.publicId &&
          r.patientId === item.patientId &&
          inLocalScope(r, context),
      )
    : undefined;
  const session = calendar.sessions.find(
    (r) => r.publicId === item.serviceSessionId && inLocalScope(r, context),
  );
  const canChange =
    w.displayContext.capabilities.has("care.appointment.confirm") &&
    item.state !== "cancelled" &&
    !attendance;
  const run = (act: () => void) => {
    try {
      setError("");
      act();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable To Complete Action");
    }
  };
  const checkIn = () =>
    run(() => {
      schedulingRepository.arrive(
        {
          patientId: item.patientId,
          appointmentId: publicId,
          clinicianId: item.clinicianId,
          destination: item.service,
        },
        context,
        `check-in/${publicId}`,
      );
      router.push(
        pageRegistry.build("schedule.detailArrival", { appointment: publicId }),
      );
    });
  const relatedRequests = requests.rows.filter(
    (r) =>
      inLocalScope(r, context) &&
      r.patientId === item.patientId &&
      r.events.some((e) => e.appointmentId === publicId),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={publicId}
        title={patientDisplayName(patient)}
        actions={
          canChange ? (
            <Button className="hidden lg:inline-flex" onClick={checkIn}>
              <ActionIcon intent="record" />
              Record Check-In Now
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.detail", {
                  patient: item.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Open Patient
              </WorkspaceLink>
            </DropdownMenuItem>
            {canChange && (
              <>
                <DropdownMenuItem className="lg:hidden" onSelect={checkIn}>
                  <ActionIcon intent="record" />
                  Record Check-In Now
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() => {
                    setCommandId(crypto.randomUUID());
                    setOpen(true);
                  }}
                >
                  <ActionIcon intent="schedule" />
                  Reschedule
                </DropdownMenuItem>
                <DropdownMenuItem
                  onSelect={() =>
                    run(() => {
                      if (window.confirm("Cancel This Appointment?"))
                        schedulingRepository.change(
                          publicId,
                          item.revision,
                          undefined,
                          "",
                          context,
                          crypto.randomUUID(),
                        );
                    })
                  }
                >
                  <ActionIcon intent="cancel" />
                  Cancel Appointment
                </DropdownMenuItem>
              </>
            )}
            {attendance && (
              <DropdownMenuItem asChild>
                <WorkspaceLink href={pageRegistry.build("schedule.arrivals")}>
                  <ActionIcon intent="open" />
                  Open Arrivals
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {contact && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("clinical.detail", {
                    consultation: contact.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Consultation
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {error && <ErrorState title={error} />}
      {section === "overview" && (
        <>
          <FormSection title="Appointment Information">
            <RecordFieldList
              fields={[
                {
                  key: "patient",
                  label: "Patient",
                  value: patientDisplayName(patient),
                },
                {
                  key: "state",
                  label: "State",
                  value: (
                    <StatusBadge
                      tone={item.state === "cancelled" ? "neutral" : "success"}
                    >
                      {appointmentState(item, Boolean(attendance))}
                    </StatusBadge>
                  ),
                },
                {
                  key: "date",
                  label: "Appointment Date",
                  value: formatCivilDate(item.localDate),
                },
                {
                  key: "time",
                  label: "Appointment Time",
                  value: item.localTime + " · " + item.timezone,
                },
                { key: "service", label: "Service", value: item.service },
                {
                  key: "doctor",
                  label: "Doctor",
                  value:
                    doctors.find((d) => d.id === item.clinicianId)?.name ??
                    "Doctor Unavailable",
                },
                {
                  key: "session",
                  label: "Service Session",
                  value: session ? (
                    formatCivilDate(session.startsOn) +
                    " " +
                    session.startsAt +
                    " – " +
                    formatCivilDate(session.endsOn) +
                    " " +
                    session.endsAt
                  ) : (
                    <StatusBadge tone="warning">
                      Session Review Needed
                    </StatusBadge>
                  ),
                },
              ]}
            />
          </FormSection>
          {relatedRequests.length > 0 && (
            <FormSection title="Appointment Request">
              {relatedRequests.map((r) => (
                <WorkspaceLink
                  key={r.publicId}
                  className="text-primary hover:underline"
                  href={pageRegistry.build("schedule.request", {
                    request: r.publicId,
                  })}
                >
                  {r.requestedService}
                </WorkspaceLink>
              ))}
            </FormSection>
          )}
        </>
      )}
      {section === "history" && (
        <FormSection title="Booking History">
          <ol className="grid gap-5">
            {[...item.changes].reverse().map((change, index) => (
              <li key={index} className="border-b pb-5 last:border-0 last:pb-0">
                <RecordFieldList
                  fields={[
                    {
                      key: "action",
                      label: "Action",
                      value:
                        change.kind === "confirmed"
                          ? "Confirmed"
                          : change.kind === "rescheduled"
                            ? "Rescheduled"
                            : "Cancelled",
                    },
                    {
                      key: "at",
                      label: "Recorded",
                      value: formatInstant(change.at, item.timezone),
                    },
                    {
                      key: "actor",
                      label: "Recorded By",
                      value: actor(change.actorId),
                    },
                    ...(change.previous
                      ? [
                          {
                            key: "previous",
                            label: "Previous Arrangement",
                            value:
                              formatCivilDate(change.previous.localDate) +
                              " · " +
                              change.previous.localTime +
                              " · " +
                              change.previous.service,
                          },
                        ]
                      : []),
                    ...(change.reason
                      ? [
                          {
                            key: "reason",
                            label: "Reason",
                            value: change.reason,
                          },
                        ]
                      : []),
                  ]}
                />
              </li>
            ))}
          </ol>
        </FormSection>
      )}
      {section === "arrival" &&
        (attendance ? (
          <FormSection title="Arrival And Routing">
            <RecordFieldList
              fields={[
                {
                  key: "patient",
                  label: "Patient",
                  value: patientDisplayName(patient),
                },
                {
                  key: "entry",
                  label: "Entry Route",
                  value:
                    attendance.entryRoute === "booked"
                      ? "Booked Appointment"
                      : "Walk-In",
                },
                {
                  key: "arrival",
                  label: "Reported Arrival",
                  value: attendance.reportedArrivalAt
                    ? formatInstant(attendance.reportedArrivalAt, item.timezone)
                    : "Not Recorded",
                },
                {
                  key: "checkin",
                  label: "Check-In Recorded",
                  value: formatInstant(attendance.recordedAt, item.timezone),
                },
                {
                  key: "recorder",
                  label: "Checked In By",
                  value: actor(attendance.recordedBy),
                },
                {
                  key: "destination",
                  label: "Destination",
                  value: attendance.destination,
                },
                {
                  key: "routing",
                  label: "Routing",
                  value: attendance.routedAt
                    ? "Routed To Doctor"
                    : "Routing Needed",
                },
                ...(attendance.routedAt
                  ? [
                      {
                        key: "routedAt",
                        label: "Routed At",
                        value: formatInstant(
                          attendance.routedAt,
                          item.timezone,
                        ),
                      },
                    ]
                  : []),
                ...(attendance.routedBy
                  ? [
                      {
                        key: "routedBy",
                        label: "Routed By",
                        value: actor(attendance.routedBy),
                      },
                    ]
                  : []),
                {
                  key: "consultation",
                  label: "Consultation",
                  value: contact ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.detail", {
                        consultation: contact.publicId,
                      })}
                    >
                      Open Consultation
                    </WorkspaceLink>
                  ) : (
                    "Not Started"
                  ),
                },
              ]}
            />
            <Button asChild variant="outline">
              <WorkspaceLink href={pageRegistry.build("schedule.arrivals")}>
                Open Arrivals
              </WorkspaceLink>
            </Button>
          </FormSection>
        ) : (
          <EmptyState title="No Check-In Recorded" />
        ))}
      <Sheet
        open={open}
        onOpenChange={(value) => {
          if (!value && !w.canNavigate()) return;
          setOpen(value);
        }}
      >
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Reschedule Appointment</SheetTitle>
          </SheetHeader>
          <div className="overflow-y-auto p-5">
            <AppointmentFields
              key={commandId}
              onCancel={() => setOpen(false)}
              initial={appointmentInputSchema.parse(
                Object.fromEntries(
                  Object.keys(appointmentInputSchema.shape).map((key) => [
                    key,
                    item[key as keyof AppointmentView],
                  ]),
                ),
              )}
              submitLabel="Save New Appointment Time"
              onSave={(input) => {
                schedulingRepository.change(
                  publicId,
                  item.revision,
                  input,
                  "",
                  context,
                  commandId,
                );
                setOpen(false);
              }}
            />
          </div>
        </SheetContent>
      </Sheet>
    </PageLayout>
  );
}
