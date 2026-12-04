"use client";
import { arrivalRows, arrivalState } from "./arrival-presentation";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
import { useScopedTableView } from "../workspace/use-table-view";
import { useState } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@rikuj/ui/sheet";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { directoryStore } from "../directories/local-repository";
import { patientStore } from "../patients/local-repository";
import { schedulingStore, schedulingRepository } from "./local-repository";
import { pageRegistry } from "../../config/navigation";
export function ArrivalsPage() {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const state = schedulingStore.useValue();
  const patients = patientStore
    .useValue()
    .patients.filter(
      (item) =>
        item.organizationId === context.organizationId &&
        item.facilityIds.includes(context.facilityId),
    );
  const [open, setOpen] = useState(false);
  const [patientId, setPatientId] = useState("");
  const directory = directoryStore.useValue();
  const destinationOptions = directory.entries
    .filter(
      (entry) =>
        entry.kind === "services" &&
        entry.organizationId === context.organizationId &&
        entry.facilityIds.includes(context.facilityId) &&
        entry.status === "active",
    )
    .map((entry) => ({ value: entry.name, label: entry.name }));
  const [destination, setDestination] = useState(
    () => destinationOptions[0]?.value ?? "",
  );
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState("");
  const allRows = arrivalRows(state.attendances, patients, context).map(
    (row) => ({
      ...row,
      doctorName:
        profiles.find((profile) => profile.id === row.clinicianId)?.name ??
        "Doctor Account Unavailable",
    }),
  );
  const [stateFilter, setStateFilter] = useState("all");
  const rows = allRows.filter(
    (row) => stateFilter === "all" || row.stateLabel === stateFilter,
  );
  const { view, onViewChange } = useScopedTableView(
    "schedule.arrivals",
    [
      "patientName",
      "entryRoute",
      "destination",
      "doctorName",
      "recordedAt",
      "stateLabel",
      "action",
    ],
    ["entryRoute", "doctorName", "stateLabel"],
  );
  const canAct = w.displayContext.capabilities.has("care.appointment.confirm");
  const run = (action: () => void) => {
    try {
      setError("");
      action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable To Record Arrival");
    }
  };
  const helper = createColumnHelper<DataTableFeatures, (typeof rows)[number]>();
  const columns = helper.columns([
    helper.accessor("patientName", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("schedule.arrivalDetail", {
            attendance: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("entryRoute", {
      header: "Entry Route",
      enableGrouping: true,
      cell: ({ getValue }) => (getValue() === "booked" ? "Booked" : "Walk-In"),
    }),
    helper.accessor("destination", { header: "Destination" }),
    helper.accessor("doctorName", { header: "Doctor", enableGrouping: true }),
    helper.accessor("recordedAt", {
      header: "Check-In Recorded",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor("stateLabel", {
      header: "Routing",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge tone={arrivalState(row.original).tone}>
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.display({
      id: "action",
      header: "Action",
      cell: ({ row }) =>
        canAct && !row.original.routedAt && !row.original.departedAt ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              run(() => {
                schedulingRepository.route(row.original.publicId, context);
              })
            }
          >
            Route To Doctor
          </Button>
        ) : null,
    }),
  ]);
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("schedule.arrivals").title}
        actions={
          canAct ? (
            <Sheet
              open={open}
              onOpenChange={(value) => {
                setOpen(value);
                if (value) {
                  setKey(crypto.randomUUID());
                  setPatientId("");
                }
              }}
            >
              <SheetTrigger asChild>
                <Button>Record Walk-In</Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Record Walk-In</SheetTitle>
                </SheetHeader>
                <form
                  className="grid gap-5 p-5"
                  onSubmit={(event) => {
                    event.preventDefault();
                    run(() => {
                      schedulingRepository.arrive(
                        { patientId, clinicianId: "doctor", destination },
                        context,
                        key,
                      );
                      setOpen(false);
                    });
                  }}
                >
                  <SelectionChip
                    label="Patient"
                    value={patientId}
                    options={patients.map((patient) => ({
                      value: patient.publicId,
                      label: (patientDisplayName(patient) + " · ").replace(
                        /^[ ·:—–]+|[ ·:—–]+$/g,
                        "",
                      ),
                    }))}
                    onValueChange={setPatientId}
                  />
                  <SelectionChip
                    label="Destination"
                    value={destination}
                    options={destinationOptions}
                    onValueChange={setDestination}
                  />
                  <p className="text-sm text-muted-foreground">
                    Check-In Time Is Recorded Now · {w.facility.timezone}
                  </p>
                  {error && <ErrorState title={error} />}
                  <FormActions>
                    <Button type="submit">Record Check-In Now</Button>
                  </FormActions>
                </form>
              </SheetContent>
            </Sheet>
          ) : undefined
        }
      />
      {error && !open && <ErrorState title={error} />}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Recorded Arrivals"
          value={allRows.length}
          labelRows={2}
        />
        {(["Routing Needed", "Routed", "Departed"] as const).map((label) => (
          <MetricCard
            key={label}
            label={label}
            value={allRows.filter((row) => row.stateLabel === label).length}
            labelRows={2}
          />
        ))}
      </div>
      <div className="max-w-sm">
        <SelectionChip
          label="Routing"
          value={stateFilter}
          options={[
            { value: "all", label: "All Routing States" },
            ...["Routing Needed", "Routed", "Departed"].map((value) => ({
              value,
              label: value,
            })),
          ]}
          onValueChange={setStateFilter}
        />
      </div>
      <DataTable
        data={rows}
        columns={columns}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => `${row.patientName} · ${row.destination}`}
        view={view}
        onViewChange={onViewChange}
        labels={{
          patientName: "Patient",
          entryRoute: "Entry Route",
          destination: "Destination",
          doctorName: "Doctor",
          recordedAt: "Check-In Recorded",
          stateLabel: "Routing",
          action: "Action",
        }}
      />
    </PageLayout>
  );
}
