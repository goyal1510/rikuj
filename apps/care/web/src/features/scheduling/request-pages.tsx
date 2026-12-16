"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { useRouter } from "next/navigation";
import {
  appointmentRequestState,
  type AppointmentRequestView,
  type AppointmentRequestInput,
} from "@rikuj/care-contracts/appointment-request-view";
import {
  patientDisplayName,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions, FormField } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { ErrorState, EmptyState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore, patientRepository } from "../patients/local-repository";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { AppointmentFields } from "./appointment-fields";
import { schedulingStore } from "./local-repository";
import { appointmentState } from "./presentation";
import { formatCivilDate } from "@rikuj/values/civil-date";
import {
  appointmentRequestStore,
  appointmentRequestRepository,
} from "./request-repository";
const fields = [
  {
    key: "requestedService",
    label: "Requested Service Or Doctor",
    mode: "text",
  },
  { key: "timingPreference", label: "Requested Timing", mode: "text" },
  { key: "bookerContext", label: "Requested By", mode: "text" },
  {
    key: "contactPurpose",
    label: "Appointment Contact And Purpose",
    mode: "area",
  },
  { key: "sourceContext", label: "Received Through", mode: "area" },
] as const;
const helper = createColumnHelper<DataTableFeatures, AppointmentRequestView>();
function DetailLink({
  row,
  label = row.requestedService,
}: {
  row: AppointmentRequestView;
  label?: string;
}) {
  return (
    <WorkspaceLink
      className="font-medium text-primary hover:underline"
      href={pageRegistry.build("schedule.request", { request: row.publicId })}
    >
      {label}
    </WorkspaceLink>
  );
}
export function AppointmentRequestList() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = appointmentRequestStore.useValue(),
    patients = patientStore.useValue();
  const [stateFilter, setStateFilter] = useState("all");
  const allRows = patientRecordsInScope(state.rows, patients.patients, context);
  const rows = allRows.filter(
    (row) =>
      stateFilter === "all" || appointmentRequestState(row) === stateFilter,
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId,
          ) ?? {},
        ),
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <DetailLink row={row.original} label={getValue()} />
        ),
      },
    ),
    helper.accessor("requestedService", { header: "Requested Service" }),
    helper.accessor("timingPreference", { header: "Requested Timing" }),
    helper.accessor("bookerContext", { header: "Requested By" }),
    helper.accessor(appointmentRequestState, {
      id: "state",
      header: "Status",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "Arranged"
              ? "success"
              : getValue() === "Needs Clarification"
                ? "warning"
                : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "schedule.requests",
    [
      "patient",
      "requestedService",
      "timingPreference",
      "bookerContext",
      "state",
    ],
    ["state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("schedule.requests").title}
        actions={
          w.displayContext.capabilities.has("care.appointment.confirm") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("schedule.requestNew")}>
                <ActionIcon intent="request" />
                New Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {["Received", "Needs Clarification", "Arranged", "Withdrawn"].map(
          (label) => (
            <MetricCard
              key={label}
              label={label}
              value={
                allRows.filter((row) => appointmentRequestState(row) === label)
                  .length
              }
            />
          ),
        )}
      </div>

      <DataTable
        onResetFilters={() => {
          setStateFilter("all");
        }}
        activeFilterCount={Number(stateFilter !== "all")}
        filters={
          <SelectionChip
            label="Request Status"
            value={stateFilter}
            options={[
              { value: "all", label: "All Statuses" },
              ...[
                "Received",
                "Needs Clarification",
                "Arranged",
                "Withdrawn",
              ].map((value) => ({ value, label: value })),
            ]}
            onValueChange={setStateFilter}
          />
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${patientDisplayName(patients.patients.find((patient) => patient.publicId === row.patientId && patient.organizationId === row.organizationId) ?? {})} · ${row.requestedService}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patient: "Patient",
          requestedService: "Requested Service",
          timingPreference: "Requested Timing",
          bookerContext: "Requested By",
          state: "Status",
        }}
      />
    </PageLayout>
  );
}
export function AppointmentRequestNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    patients = patientStore.useValue();
  const [values, setValues] = useState<AppointmentRequestInput>({
    patientId: "",
    requestedService: "",
    timingPreference: "",
    bookerContext: "",
    contactPurpose: "",
    sourceContext: "",
  });
  const [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (field: keyof AppointmentRequestInput, value: string) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("schedule.requestNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="schedule.requestNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = appointmentRequestRepository.record(
              values,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(
              pageRegistry.build("schedule.request", { request: row.publicId }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Request Details">
          <FormSelection
            name="patient"
            label="Patient"
            value={values.patientId}
            options={patients.patients
              .filter(
                (patient) =>
                  patient.organizationId === context.organizationId &&
                  patient.facilityIds.includes(context.facilityId),
              )
              .map((patient) => ({
                value: patient.publicId,
                label: patientDisplayName(patient),
              }))}
            onValueChange={(value) => change("patientId", value)}
          />
          <ConfiguredFields
            fields={fields}
            values={values}
            onValueChange={change}
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Request</Button>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("schedule.requests")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function RequestSummary({ row }: { row: AppointmentRequestView }) {
  const context = useLocalActionContext();
  patientStore.useValue();
  const patient = patientRepository.get(context, row.patientId);
  return (
    <FormSection title="Request Information">
      <RecordFieldList
        fields={[
          {
            key: "patient",
            label: "Patient",
            value: patient
              ? patientDisplayName(patient)
              : "Patient Unavailable",
          },
          {
            key: "state",
            label: "State",
            value: (
              <StatusBadge
                tone={
                  appointmentRequestState(row) === "Arranged"
                    ? "success"
                    : "neutral"
                }
              >
                {appointmentRequestState(row)}
              </StatusBadge>
            ),
          },
          ...fields.map((f) => ({
            key: f.key,
            label: f.label,
            value: row[f.key],
          })),
        ]}
      />
    </FormSection>
  );
}
export function AppointmentRequestDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = appointmentRequestStore.useValue();
  const [note, setNote] = useState(""),
    [error, setError] = useState(""),
    [saved, setSaved] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(Boolean(note));
  patientStore.useValue();
  const bookings = schedulingStore.useValue();
  const row = state.rows.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  if (!row || !patientRepository.get(context, row.patientId))
    return <UnavailablePage title="Request Not Found In This Workspace" />;
  const linkedAppointment = bookings.appointments.find(
    (a) =>
      inLocalScope(a, context) &&
      a.patientId === row.patientId &&
      row.events.some(
        (e) => e.kind === "arranged" && e.appointmentId === a.publicId,
      ),
  );
  const disposition = row.events.some(
      (event) => event.kind === "arranged" || event.kind === "withdrawn",
    ),
    canAct = w.displayContext.capabilities.has("care.appointment.confirm");
  const act = (kind: "clarification" | "withdrawn") => {
    try {
      appointmentRequestRepository.note(
        row.publicId,
        row.revision,
        kind,
        note,
        context,
        key,
      );
      clear();
      setNote("");
      setError("");
      setSaved(true);
      setKey(crypto.randomUUID());
    } catch (e) {
      setError(validationMessage(e, "Unable To Update Request"));
    }
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={pageRegistry.get("schedule.request").title}
        breadcrumbs={<PageBreadcrumbs pageKey="schedule.request" />}
        actions={
          !disposition && canAct ? (
            <Button asChild className="hidden lg:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("schedule.requestArrange", {
                  request: row.publicId,
                })}
              >
                <ActionIcon intent="schedule" />
                Arrange Appointment
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {linkedAppointment && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("schedule.detail", {
                    appointment: linkedAppointment.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Open Appointment
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {!disposition && canAct && (
              <>
                <DropdownMenuItem asChild className="lg:hidden">
                  <WorkspaceLink
                    href={pageRegistry.build("schedule.requestArrange", {
                      request: row.publicId,
                    })}
                  >
                    <ActionIcon intent="schedule" />
                    Arrange Appointment
                  </WorkspaceLink>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("schedule.requestActivity", {
                      request: row.publicId,
                    })}
                  >
                    <ActionIcon intent="edit" />
                    Update Request
                  </WorkspaceLink>
                </DropdownMenuItem>
              </>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.detail", {
                  patient: row.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Open Patient
              </WorkspaceLink>
            </DropdownMenuItem>
          </>
        }
      />
      {section === "overview" && <RequestSummary row={row} />}
      {section === "overview" && linkedAppointment && (
        <FormSection title="Appointment">
          <RecordFieldList
            fields={[
              {
                key: "open",
                label: "Booking",
                value: (
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("schedule.detail", {
                      appointment: linkedAppointment.publicId,
                    })}
                  >
                    Open Appointment
                  </WorkspaceLink>
                ),
              },
              {
                key: "state",
                label: "State",
                value: appointmentState(
                  linkedAppointment,
                  bookings.attendances.some(
                    (a) =>
                      a.appointmentId === linkedAppointment.publicId &&
                      inLocalScope(a, context),
                  ),
                ),
              },
              {
                key: "date",
                label: "Appointment Date",
                value: formatCivilDate(linkedAppointment.localDate),
              },
              {
                key: "time",
                label: "Appointment Time",
                value:
                  linkedAppointment.localTime +
                  " · " +
                  linkedAppointment.timezone,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Request History">
          <p className="text-sm text-muted-foreground">
            Received {formatInstant(row.recordedAt, w.facility.timezone)} ·{" "}
            {profiles.find((profile) => profile.id === row.recordedBy)?.name ??
              "Recording Account Unavailable"}
          </p>
          {row.events.map((event, index) => (
            <div key={index} className="grid gap-2 border-t pt-4">
              <div className="text-sm font-medium">
                {event.kind === "arranged"
                  ? "Arranged"
                  : event.kind === "withdrawn"
                    ? "Withdrawn"
                    : "Clarification Recorded"}{" "}
                · {formatInstant(event.at, w.facility.timezone)} ·{" "}
                {profiles.find((profile) => profile.id === event.actorId)
                  ?.name ?? "Recording Account Unavailable"}
              </div>
              <p className="whitespace-pre-wrap break-words">{event.note}</p>
              {event.appointmentId && (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("schedule.detail", {
                    appointment: event.appointmentId,
                  })}
                >
                  Open Appointment
                </WorkspaceLink>
              )}
            </div>
          ))}
        </FormSection>
      )}
      {section === "activity" && (disposition || !canAct) && (
        <EmptyState title="No Further Request Changes Available" />
      )}
      {section === "activity" && !disposition && canAct && (
        <FormSection title="Clarification Or Withdrawal">
          {error && <ErrorState title={error} />}
          {saved && (
            <p role="status" className="text-sm text-primary">
              Request Updated
            </p>
          )}
          <FormField name="request-note" label="Context">
            {(props) => (
              <Textarea
                {...props}
                value={note}
                onChange={(event) => {
                  setNote(event.target.value);
                  setSaved(false);
                  setError("");
                  setKey(crypto.randomUUID());
                }}
              />
            )}
          </FormField>
          <FormActions>
            <Button type="button" onClick={() => act("clarification")}>
              Record Clarification
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => act("withdrawn")}
            >
              Withdraw Request
            </Button>
            {error && <ReloadRecordButton onDiscard={() => clear()} />}
          </FormActions>
        </FormSection>
      )}
    </PageLayout>
  );
}
export function AppointmentRequestArrange({ publicId }: { publicId: string }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    state = appointmentRequestStore.useValue();
  const [note, setNote] = useState("");
  const clear = useUnsavedChanges(Boolean(note));
  patientStore.useValue();
  const row = state.rows.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  if (!row || !patientRepository.get(context, row.patientId))
    return <UnavailablePage title="Request Not Found In This Workspace" />;
  if (
    row.events.some(
      (event) => event.kind === "arranged" || event.kind === "withdrawn",
    )
  )
    return (
      <PageLayout>
        <PageHeader title={pageRegistry.get("schedule.requestArrange").title} />
        <EmptyState
          title={
            appointmentRequestState(row) === "Arranged"
              ? "Request Already Arranged"
              : "Request Withdrawn"
          }
        />
        <DetailLink row={row} />
      </PageLayout>
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("schedule.requestArrange").title}
        breadcrumbs={<PageBreadcrumbs pageKey="schedule.requestArrange" />}
      />
      <RequestSummary row={row} />
      <FormSection title="Arrangement Context">
        <FormField
          name="arrangement-context"
          label="Confirmed Arrangement And Request Differences"
        >
          {(props) => (
            <Textarea
              {...props}
              value={note}
              onChange={(event) => setNote(event.target.value)}
            />
          )}
        </FormField>
      </FormSection>
      <FormSection title="Confirmed Appointment">
        <AppointmentFields
          initialPatientId={row.patientId}
          submitLabel="Confirm Appointment"
          onSave={(input) => {
            appointmentRequestRepository.arrange(
              row.publicId,
              row.revision,
              input,
              note,
              context,
            );
            clear();
            setNote("");
            router.replace(
              pageRegistry.build("schedule.request", { request: row.publicId }),
            );
          }}
          onCancel={() =>
            router.push(
              pageRegistry.build("schedule.request", { request: row.publicId }),
            )
          }
        />
      </FormSection>
    </PageLayout>
  );
}
