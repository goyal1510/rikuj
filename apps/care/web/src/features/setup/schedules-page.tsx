"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import type { ServiceSessionView } from "@rikuj/care-contracts/scheduling-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { WorkspaceLink } from "../workspace/workspace-link";
import { sessionPresentation } from "./session-presentation";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@rikuj/ui/sheet";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useScopedTableView } from "../workspace/use-table-view";
import { directoryStore } from "../directories/local-repository";
import { schedulingStore } from "../scheduling/local-repository";
import { inLocalScope } from "../local/action-context";
import { pageRegistry } from "../../config/navigation";
import { setupStore } from "./local-repository";
import { calendarStore, calendarRepository } from "./calendar-repository";
import { SessionFields } from "./session-fields";
const helper = createColumnHelper<DataTableFeatures, ServiceSessionView>();
export function SchedulesPage() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const calendar = calendarStore.useValue();
  const directory = directoryStore.useValue();
  const setup = setupStore.useValue();
  const appointments = schedulingStore
    .useValue()
    .appointments.filter(
      (row) => inLocalScope(row, context) && row.state !== "cancelled",
    );
  const [open, setOpen] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [error, setError] = useState("");
  const rows = calendar.sessions.filter((row) => inLocalScope(row, context));
  const { view, onViewChange } = useScopedTableView(
    "admin.schedules",
    [
      "service",
      "startsOn",
      "startsAt",
      "endsOn",
      "endsAt",
      "booked",
      "capacity",
      "state",
    ],
    ["service", "state"],
  );
  const columns = helper.columns([
    helper.accessor(
      (row) => {
        const offer = setup.offers.find(
          (offer) =>
            offer.publicId === row.offerId && inLocalScope(offer, context),
        );
        return (
          directory.entries.find(
            (entry) =>
              entry.publicId === offer?.serviceId &&
              entry.organizationId === context.organizationId,
          )?.name ?? "Service Unavailable"
        );
      },
      {
        id: "service",
        header: "Service",
        enableGrouping: true,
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
    helper.accessor("startsOn", {
      header: "Start Date",
      cell: ({ getValue }) => formatCivilDate(getValue()),
    }),
    helper.accessor("startsAt", { header: "Start Time" }),
    helper.accessor("endsOn", {
      header: "End Date",
      cell: ({ getValue }) => formatCivilDate(getValue()),
    }),
    helper.accessor("endsAt", { header: "End Time" }),
    helper.accessor(
      (row) =>
        appointments.filter(
          (appointment) => appointment.serviceSessionId === row.publicId,
        ).length,
      { id: "booked", header: "Linked Bookings" },
    ),
    helper.accessor(
      (row) =>
        row.bookingCapacity === undefined
          ? "Not Set"
          : String(row.bookingCapacity),
      { id: "capacity", header: "Configured Capacity" },
    ),
    helper.accessor((row) => (row.closed ? "Closed" : "Open"), {
      id: "state",
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "Open" ? "success" : "neutral"}>
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.display({
      id: "actions",
      header: "",
      enableHiding: false,
      cell: ({ row }) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            try {
              calendarRepository.setClosed(
                row.original.publicId,
                !row.original.closed,
                context,
              );
              setError("");
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Change Session",
              );
            }
          }}
        >
          {row.original.closed ? "Reopen Session" : "Close Session"}
        </Button>
      ),
    }),
  ]);
  const unlinked = appointments.filter(
    (appointment) => !appointment.serviceSessionId,
  ).length;
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("admin.schedules").title}
        actions={
          <Sheet
            open={open}
            onOpenChange={(value) => {
              if (!value && dirty && !w.canNavigate()) return;
              setOpen(value);
              if (!value) setDirty(false);
            }}
          >
            <SheetTrigger asChild>
              <Button>
                <ActionIcon intent="create" />
                Add Session
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Add Service Session</SheetTitle>
              </SheetHeader>
              {open && (
                <SessionFields
                  onDirty={setDirty}
                  onSaved={() => setOpen(false)}
                />
              )}
            </SheetContent>
          </Sheet>
        }
      />
      {error && <ErrorState title={error} />}{" "}
      {unlinked > 0 && (
        <p className="text-sm text-muted-foreground">
          {unlinked} Earlier Appointments Need Session Review
        </p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Service Sessions"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Open For Bookings"
          value={rows.filter((row) => !row.closed).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          sessionPresentation(row, context, setup.offers, directory.entries)
            .name
        }
        labels={{
          service: "Service",
          startsOn: "Start Date",
          startsAt: "Start Time",
          endsOn: "End Date",
          endsAt: "End Time",
          booked: "Linked Bookings",
          capacity: "Configured Capacity",
          state: "State",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
