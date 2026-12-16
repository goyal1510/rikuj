"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { FormSelection } from "@rikuj/ui/form-selection";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  followUpStateLabels,
  type FollowUpView,
} from "@rikuj/care-contracts/follow-up-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { followUpStore, canReadFollowUp } from "./follow-up-repository";
const helper = createColumnHelper<DataTableFeatures, FollowUpView>();
const empty = { state: "all", owner: "all" };
export function FollowUpList() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const state = followUpStore.useValue();
  const patients = patientStore.useValue();
  const [filters, setFilters] = useState(empty);
  const [draft, setDraft] = useState(empty);
  const allRows = state.items.filter((row) => canReadFollowUp(row, context));
  const rows = allRows.filter(
    (row) =>
      (filters.state === "all" || row.state === filters.state) &&
      (filters.owner === "all" || row.ownerId === filters.owner),
  );
  const columns = helper.columns([
    helper.accessor(
      (row) =>
        patientDisplayName(
          patients.patients.find(
            (patient) =>
              patient.publicId === row.patientId &&
              patient.organizationId === row.organizationId &&
              patient.facilityIds.includes(context.facilityId),
          ) ?? {},
        ),
      { id: "patient", header: "Patient" },
    ),
    helper.accessor("actionText", {
      header: "Remaining Action",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("clinical.followUpDetail", {
            followup: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("ownerId", {
      header: "Receiver",
      enableGrouping: true,
      cell: ({ getValue }) =>
        profiles.find((profile) => profile.id === getValue())?.name ??
        "Receiver Account Unavailable",
    }),
    helper.accessor("state", {
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "resolved"
              ? "success"
              : getValue() === "deferred"
                ? "warning"
                : "neutral"
          }
        >
          {followUpStateLabels[getValue()]}
        </StatusBadge>
      ),
    }),
    helper.accessor((row) => row.intendedOn ?? "", {
      id: "date",
      header: "Stated Review Date",
      cell: ({ getValue }) =>
        getValue() ? formatCivilDate(getValue()) : "Not Stated",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "clinical.followup",
    ["patient", "actionText", "ownerId", "state", "date"],
    ["ownerId", "state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("clinical.followup").title}
        actions={
          w.profile.id === "doctor" ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("clinical.followUpNew")}>
                <ActionIcon intent="create" />
                New Follow-Up
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard
          label="Follow-Up Records"
          value={allRows.length}
          labelRows={2}
        />
        <MetricCard
          label="Awaiting Acceptance"
          value={allRows.filter((row) => row.state === "proposed").length}
          labelRows={2}
        />
        <MetricCard
          label="In Progress"
          value={allRows.filter((row) => row.state === "in_progress").length}
          labelRows={2}
        />
        <MetricCard
          label="Resolved"
          value={allRows.filter((row) => row.state === "resolved").length}
          labelRows={2}
        />
      </div>
      <DataTable
        formatGroup={(columnId, value) =>
          columnId === "ownerId"
            ? (profiles.find((profile) => profile.id === value)?.name ??
              "Receiver Account Unavailable")
            : columnId === "state"
              ? (followUpStateLabels[
                  String(value) as keyof typeof followUpStateLabels
                ] ?? "State Unavailable")
              : String(value)
        }
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.actionText}
        labels={{
          patient: "Patient",
          actionText: "Remaining Action",
          ownerId: "Receiver",
          state: "State",
          date: "Stated Review Date",
        }}
        view={view}
        onViewChange={onViewChange}
        filterActions={{
          activeCount:
            Number(filters.state !== "all") + Number(filters.owner !== "all"),
          onOpen: () => setDraft(filters),
          onClear: () => setDraft(empty),
          onApply: () => setFilters(draft),
        }}
        onResetFilters={() => {
          setFilters(empty);
          setDraft(empty);
        }}
        filters={
          <>
            <FormSelection
              name="stateFilter"
              label="Status"
              value={draft.state}
              options={[
                { value: "all", label: "All Statuses" },
                ...Object.entries(followUpStateLabels).map(
                  ([value, label]) => ({ value, label }),
                ),
              ]}
              onValueChange={(value) => setDraft({ ...draft, state: value })}
            />
            <FormSelection
              name="ownerFilter"
              label="Receiver"
              value={draft.owner}
              options={[
                { value: "all", label: "All Receivers" },
                ...profiles
                  .filter((profile) =>
                    (profile.facilities as readonly string[]).includes(
                      context.facilityId,
                    ),
                  )
                  .map((profile) => ({
                    value: profile.id,
                    label: profile.name,
                  })),
              ]}
              onValueChange={(value) => setDraft({ ...draft, owner: value })}
            />
          </>
        }
      />
    </PageLayout>
  );
}
