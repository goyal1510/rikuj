"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import type { ServiceSessionView } from "@rikuj/care-contracts/scheduling-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { Input } from "@rikuj/ui/input";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { directoryStore } from "../directories/local-repository";
import { operatingDate } from "../patients/local-repository";
import {
  setupStore,
  setupRepository,
  type LocalServiceOffer,
} from "./local-repository";
import { calendarStore } from "./calendar-repository";
import { offeringPresentation } from "./offering-presentation";
import { sessionPresentation } from "./session-presentation";
const offerHelper = createColumnHelper<DataTableFeatures, LocalServiceOffer>(),
  sessionHelper = createColumnHelper<DataTableFeatures, ServiceSessionView>();
export function FacilitySetup() {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    directory = directoryStore.useValue(),
    state = setupStore.useValue();
  const rows = state.offers.filter((row) => inLocalScope(row, context));
  const { view, onViewChange } = useScopedTableView(
    "admin.facility",
    ["service", "doctor", "effectiveFrom", "active"],
    ["doctor", "active"],
  );
  const columns = offerHelper.columns([
    offerHelper.accessor(
      (row) =>
        offeringPresentation(row, context, directory.entries).serviceName,
      {
        id: "service",
        header: "Service",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("admin.serviceOffer", {
              offering: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    offerHelper.accessor(
      (row) => offeringPresentation(row, context, directory.entries).doctorName,
      { id: "doctor", header: "Booking Doctor Account", enableGrouping: true },
    ),
    offerHelper.accessor("effectiveFrom", {
      header: "Effective From",
      cell: ({ getValue }) => formatCivilDate(getValue()),
    }),
    offerHelper.accessor((row) => (row.active ? "Active" : "Inactive"), {
      id: "active",
      header: "Offering State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "Active" ? "success" : "neutral"}>
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("admin.facility").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("admin.serviceOfferNew")}>
              <ActionIcon intent="create" />
              Add Offering
            </WorkspaceLink>
          </Button>
        }
      />
      <FormSection title={w.facility.name}>
        <RecordFieldList
          fields={[
            {
              key: "organisation",
              label: "Organisation",
              value: w.organization.name,
            },
            {
              key: "kind",
              label: "Facility Type",
              value: w.facility.kind === "hospital" ? "Hospital" : "Clinic",
            },
            { key: "timezone", label: "Timezone", value: w.facility.timezone },
          ]}
        />
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("directory.facilities")}>
              Open Facility Directory
            </WorkspaceLink>
          </Button>
        </div>
      </FormSection>
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Service Offerings"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Active Offerings"
          value={rows.filter((row) => row.active).length}
          labelRows={2}
        />
      </div>
      <FormSection title="Configured Service Offerings">
        <DataTable
          columns={columns}
          data={rows}
          getRowId={(row) => row.publicId}
          rowLabel={(row) =>
            offeringPresentation(row, context, directory.entries).name
          }
          view={view}
          onViewChange={onViewChange}
          labels={{
            service: "Service",
            doctor: "Booking Doctor Account",
            effectiveFrom: "Effective From",
            active: "Offering State",
          }}
        />
      </FormSection>
    </PageLayout>
  );
}
export function ServiceOfferingNew() {
  const context = useLocalActionContext(),
    router = useRouter(),
    directory = directoryStore.useValue();
  const [serviceId, setService] = useState(""),
    [clinicianId, setDoctor] = useState(""),
    [date, setDate] = useState(operatingDate),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const clear = useUnsavedChanges(dirty);
  const changed = () => {
    setDirty(true);
    setError("");
  };
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("admin.serviceOfferNew").title} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const submittedDate = new FormData(event.currentTarget).get(
              "effectiveFrom",
            );
            const row = setupRepository.offer(
              {
                serviceId,
                clinicianId,
                effectiveFrom:
                  typeof submittedDate === "string" ? submittedDate : "",
              },
              context,
            );
            clear();
            setDirty(false);
            router.push(
              pageRegistry.build("admin.serviceOffer", {
                offering: row.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Record Offering",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Service And Booking Context">
          <FormSelection
            name="service"
            label="Service"
            value={serviceId}
            options={directory.entries
              .filter(
                (row) =>
                  row.kind === "services" &&
                  row.organizationId === context.organizationId &&
                  row.facilityIds.includes(context.facilityId) &&
                  row.status === "active",
              )
              .map((row) => ({ value: row.publicId, label: row.name }))}
            onValueChange={(value) => {
              setService(value);
              changed();
            }}
          />
          <FormSelection
            name="doctor"
            label="Booking Doctor Account"
            value={clinicianId}
            options={profiles
              .filter(
                (row) =>
                  row.id === "doctor" &&
                  (row.facilities as readonly string[]).includes(
                    context.facilityId,
                  ),
              )
              .map((row) => ({ value: row.id, label: row.name }))}
            onValueChange={(value) => {
              setDoctor(value);
              changed();
            }}
          />
          <FormField name="effectiveFrom" label="Effective From">
            {(props) => (
              <Input
                {...props}
                type="date"
                value={date}
                onInput={(event) => {
                  setDate(event.currentTarget.value);
                  changed();
                }}
                onChange={(event) => {
                  setDate(event.target.value);
                  changed();
                }}
              />
            )}
          </FormField>
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("admin.facility")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Offering</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function ServiceOfferingDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "sessions";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = setupStore.useValue(),
    directory = directoryStore.useValue(),
    calendar = calendarStore.useValue();
  const [error, setError] = useState("");
  const { view, onViewChange } = useScopedTableView(
    "admin.serviceOfferSessions",
    ["session", "startsOn", "startsAt", "closed"],
    ["closed"],
  );
  const columns = sessionHelper.columns([
    sessionHelper.accessor(
      (row) =>
        sessionPresentation(row, context, state.offers, directory.entries).name,
      {
        id: "session",
        header: "Service Session",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("admin.sessionDetail", {
              session: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    sessionHelper.accessor("startsOn", {
      header: "Start Date",
      cell: ({ getValue }) => formatCivilDate(getValue()),
    }),
    sessionHelper.accessor("startsAt", { header: "Start Time" }),
    sessionHelper.accessor((row) => (row.closed ? "Closed" : "Open"), {
      id: "closed",
      header: "Session State",
      enableGrouping: true,
    }),
  ]);
  const row = state.offers.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  if (!row)
    return (
      <UnavailablePage title="Service Offering Not Available In This Workspace" />
    );
  const info = offeringPresentation(row, context, directory.entries);
  const sessions = calendar.sessions.filter(
    (session) => session.offerId === publicId && inLocalScope(session, context),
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
                setupRepository.setActive(publicId, !row.active, context);
                setError("");
              } catch (e) {
                setError(
                  e instanceof Error ? e.message : "Unable To Change Offering",
                );
              }
            }}
          >
            <ActionIcon intent="toggle" />

            {row.active ? "Deactivate Offering" : "Activate Offering"}
          </Button>
        }
      />
      {error && <ErrorState title={error} />}
      {section === "overview" && (
        <FormSection title="Service Offering Information">
          <RecordFieldList
            fields={[
              {
                key: "service",
                label: "Current Service Name",
                value: info.serviceName,
              },
              {
                key: "doctor",
                label: "Booking Doctor Account",
                value: info.doctorName,
              },
              {
                key: "effective",
                label: "Effective From",
                value: formatCivilDate(row.effectiveFrom),
              },
              {
                key: "state",
                label: "Offering State",
                value: (
                  <StatusBadge tone={row.active ? "success" : "neutral"}>
                    {row.active ? "Active" : "Inactive"}
                  </StatusBadge>
                ),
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
      {section === "sessions" && (
        <FormSection title="Linked Service Sessions">
          <DataTable
            columns={columns}
            data={sessions}
            getRowId={(session) => session.publicId}
            rowLabel={(session) =>
              sessionPresentation(
                session,
                context,
                state.offers,
                directory.entries,
              ).name
            }
            view={view}
            onViewChange={onViewChange}
            labels={{
              session: "Service Session",
              startsOn: "Start Date",
              startsAt: "Start Time",
              closed: "Session State",
            }}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
