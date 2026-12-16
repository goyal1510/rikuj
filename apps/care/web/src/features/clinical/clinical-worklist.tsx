"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { MetricCard } from "@rikuj/ui/dashboard";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { clinicalRepository, clinicalStore } from "./local-repository";
import { useLocalActionContext } from "../local/use-action-context";
import { schedulingStore } from "../scheduling/local-repository";
import { clinicalQueueRows } from "./clinical-queue-projection";
export function ClinicalWorklist() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    patients = patientStore.useValue(),
    contacts = clinicalStore.useValue(),
    arrivals = schedulingStore.useValue();
  const [error, setError] = useState(""),
    [stateFilter, setStateFilter] = useState("all");
  const allRows = clinicalQueueRows(
    {
      attendances: arrivals.attendances,
      patients: patients.patients,
      consultations: contacts.consultations,
    },
    context,
  ).map((row) => ({
    ...row,
    doctorName:
      profiles.find((profile) => profile.id === row.clinicianId)?.name ??
      "Doctor Account Unavailable",
  }));
  const rows = allRows.filter(
    (row) => stateFilter === "all" || row.stateLabel === stateFilter,
  );
  const { view, onViewChange } = useScopedTableView(
    "clinical.work",
    [
      "patientName",
      "destination",
      "doctorName",
      "recordedAt",
      "stateLabel",
      "action",
    ],
    ["doctorName", "stateLabel"],
  );
  const helper = createColumnHelper<DataTableFeatures, (typeof rows)[number]>();
  const columns = helper.columns([
    helper.accessor("patientName", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("patient.detail", {
            patient: row.original.patientId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("destination", { header: "Service" }),
    helper.accessor("doctorName", { header: "Doctor", enableGrouping: true }),
    helper.accessor("recordedAt", {
      header: "Check-In Recorded",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor("stateLabel", {
      header: "Note Context",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "Signed"
              ? "success"
              : getValue() === "Waiting"
                ? "warning"
                : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.display({
      id: "action",
      header: "Action",
      cell: ({ row }) =>
        row.original.contact ? (
          <Button variant="outline" size="sm" asChild>
            <WorkspaceLink
              href={pageRegistry.build(
                row.original.note?.attestation ||
                  row.original.contact.clinicianId !== context.actorId ||
                  !pageRegistry.isVisible("clinical.edit", w.displayContext)
                  ? "clinical.detail"
                  : "clinical.edit",
                { consultation: row.original.contact.publicId },
              )}
            >
              Open Consultation
            </WorkspaceLink>
          </Button>
        ) : context.actorId === "doctor" ? (
          <Button
            size="sm"
            onClick={() => {
              try {
                const saved = clinicalRepository.start(
                  row.original.publicId,
                  context,
                );
                setError("");
                router.push(
                  pageRegistry.build("clinical.edit", {
                    consultation: saved.publicId,
                  }),
                );
              } catch (e) {
                setError(
                  e instanceof Error
                    ? e.message
                    : "Unable To Start Consultation",
                );
              }
            }}
          >
            Start Consultation
          </Button>
        ) : null,
    }),
  ]);
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("clinical.work").title} />
      {error && <ErrorState title={error} />}
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Routed Arrivals"
          value={allRows.length}
          labelRows={2}
        />
        {(
          [
            ["Waiting To Start", "Waiting"],
            ["Draft Notes", "Draft"],
            ["Signed Latest Notes", "Signed"],
          ] as const
        ).map(([label, state]) => (
          <MetricCard
            key={state}
            label={label}
            value={allRows.filter((row) => row.stateLabel === state).length}
            labelRows={2}
          />
        ))}
      </div>
      <DataTable
        activeFilterCount={Number(stateFilter !== "all")}
        onResetFilters={() => setStateFilter("all")}
        filters={
          <div className="max-w-sm">
            <SelectionChip
              label="Note Context"
              value={stateFilter}
              options={[
                { value: "all", label: "All Note Contexts" },
                ...[
                  "Waiting",
                  "Started",
                  "Draft",
                  "Signed",
                  "Departure Recorded",
                ].map((value) => ({ value, label: value })),
              ]}
              onValueChange={setStateFilter}
            />
          </div>
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.patientName} · ${row.destination} · ${row.stateLabel}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          patientName: "Patient",
          destination: "Service",
          doctorName: "Doctor",
          recordedAt: "Check-In Recorded",
          stateLabel: "Note Context",
          action: "Action",
        }}
      />
    </PageLayout>
  );
}
