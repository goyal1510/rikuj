"use client";
import { useState } from "react";
import { MetricCard } from "@rikuj/ui/dashboard";
import { FormSelection } from "@rikuj/ui/form-selection";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { homeArrangementStore } from "./arrangement-repository";
import { homeRequestStore } from "./request-repository";
import { homeServiceStore } from "./service-repository";
import { homeHandoverStore } from "./handover-repository";
import {
  homeWorkRows,
  filterHomeWork,
  initialHomeWorkFilters,
  type HomeWorkRow,
} from "./work-projection";
const helper = createColumnHelper<DataTableFeatures, HomeWorkRow>();
const initial = initialHomeWorkFilters;
export function HomeWorkQueue() {
  const context = useLocalActionContext();
  const services = homeServiceStore.useValue(),
    handovers = homeHandoverStore.useValue();
  patientStore.useValue();
  homeArrangementStore.useValue();
  homeRequestStore.useValue();
  const all = homeWorkRows(context, services, handovers);
  const [filters, setFilters] = useState(initial),
    [draft, setDraft] = useState(initial);
  const rows = filterHomeWork(all, filters);
  const columns = helper.columns([
    helper.accessor("kind", {
      header: "Work Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        getValue() === "service" ? "Home Service" : "Handover",
    }),
    helper.accessor("patientName", { header: "Patient Context" }),
    helper.accessor("workLabel", {
      header: "Work",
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
    helper.accessor(
      (row) =>
        profiles.find((profile) => profile.id === row.ownerId)?.name ??
        "Recorded Receiver Unavailable",
      { id: "owner", header: "Assigned Receiver", enableGrouping: true },
    ),
    helper.accessor("stateLabel", {
      header: "Source Account",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge
          tone={
            ["declined", "assignment_declined"].includes(row.original.state)
              ? "warning"
              : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor("reviewReasons", {
      header: "Allocation Review",
      enableSorting: false,
      cell: ({ getValue }) =>
        getValue().length ? (
          <StatusBadge tone="warning">Review Needed</StatusBadge>
        ) : (
          "—"
        ),
    }),
    helper.accessor("sourceVersion", { header: "Service Version" }),
    helper.accessor("recordedActions", { header: "Recorded Actions" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "start.team.home",
    [
      "kind",
      "patientName",
      "workLabel",
      "owner",
      "stateLabel",
      "sourceVersion",
      "recordedActions",
      "reviewReasons",
    ],
    ["kind", "owner", "stateLabel"],
  );
  return (
    <div className="grid gap-5">
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <MetricCard label="Work Records" value={rows.length} labelRows={2} />
        <MetricCard
          label="Awaiting Acceptance"
          value={rows.filter((row) => row.state === "awaiting").length}
          labelRows={2}
        />
        <MetricCard
          label="Accepted Accounts"
          value={
            rows.filter((row) =>
              ["accepted", "assignment_accepted"].includes(row.state),
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Decline Accounts"
          value={
            rows.filter((row) =>
              ["declined", "assignment_declined"].includes(row.state),
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        rowLabel={(row) => `${row.patientName} · ${row.workLabel}`}
        view={view}
        onViewChange={onViewChange}
        labels={{
          kind: "Work Type",
          patientName: "Patient Context",
          workLabel: "Work",
          owner: "Assigned Receiver",
          stateLabel: "Source Account",
          sourceVersion: "Service Version",
          recordedActions: "Recorded Actions",
          reviewReasons: "Allocation Review",
        }}
        filterActions={{
          activeCount:
            Number(filters.owner !== "all") +
            Number(filters.kind !== "all") +
            Number(filters.state !== "pending"),
          onOpen: () => setDraft(filters),
          onClear: () => setDraft(initial),
          onApply: () => setFilters(draft),
        }}
        onResetFilters={() => {
          setFilters(initial);
          setDraft(initial);
        }}
        filters={
          <>
            <FormSelection
              name="homeWorkOwner"
              label="Assigned Receiver"
              value={draft.owner}
              options={[
                { value: "all", label: "All Receivers" },
                ...[...new Set(all.map((row) => row.ownerId))].map((id) => ({
                  value: id,
                  label:
                    profiles.find((profile) => profile.id === id)?.name ??
                    "Recorded Receiver Unavailable",
                })),
              ]}
              onValueChange={(owner) => setDraft({ ...draft, owner })}
            />
            <FormSelection
              name="homeWorkKind"
              label="Work Type"
              value={draft.kind}
              options={[
                { value: "all", label: "All Work Types" },
                { value: "service", label: "Home Service" },
                { value: "handover", label: "Handover" },
              ]}
              onValueChange={(kind) => setDraft({ ...draft, kind })}
            />
            <FormSelection
              name="homeWorkState"
              label="Source Account"
              value={draft.state}
              options={[
                { value: "pending", label: "Pending Work" },
                { value: "all", label: "All Recorded Accounts" },
                { value: "review_needed", label: "Allocation Review Needed" },
                ...[
                  ...new Map(
                    all.map((row) => [
                      `${row.kind}:${row.state}`,
                      `${row.kind === "service" ? "Home Service" : "Handover"} · ${row.stateLabel}`,
                    ]),
                  ).entries(),
                ].map(([value, label]) => ({ value, label })),
              ]}
              onValueChange={(state) => setDraft({ ...draft, state })}
            />
          </>
        }
      />
    </div>
  );
}
