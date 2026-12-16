"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import {
  savedReportKindLabels,
  type SavedReportView,
} from "@rikuj/care-contracts/saved-report-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import {
  savedReportStore,
  savedReportsFor,
  savedReportRepository,
} from "./saved-view-repository";
import { savedReportHref, savedReportSelectionText } from "./saved-view-link";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@rikuj/ui/dropdown-menu";
const helper = createColumnHelper<DataTableFeatures, SavedReportView>();
export function SavedReportViews() {
  const context = useLocalActionContext(),
    state = savedReportStore.useValue(),
    [stateFilter, setStateFilter] = useState("active"),
    [kindFilter, setKindFilter] = useState("all"),
    [error, setError] = useState("");
  const own = savedReportsFor(state, context);
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.name, {
      id: "name",
      header: "Name",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("management.savedDetail", {
            view: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => savedReportKindLabels[row.versions.at(-1)!.selection.kind],
      { id: "kind", header: "Report", enableGrouping: true },
    ),
    helper.accessor(
      (row) => savedReportSelectionText(row.versions.at(-1)!.selection),
      {
        id: "selection",
        header: "Saved Selection",
        cell: ({ getValue }) => <DataTableText value={getValue()} />,
      },
    ),
    helper.accessor(
      (row) => (row.versions.at(-1)!.archived ? "Archived" : "Active"),
      {
        id: "state",
        header: "State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge tone="neutral">{getValue()}</StatusBadge>
        ),
      },
    ),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
    helper.display({
      id: "actions",
      header: "",
      cell: ({ row }) => {
        const view = row.original,
          latest = view.versions.at(-1)!;
        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                size="sm"
                variant="outline"
                aria-label={"Actions For " + latest.name}
              >
                Actions
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("management.savedDetail", {
                    view: view.publicId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Saved Selection
                </WorkspaceLink>
              </DropdownMenuItem>
              {!latest.archived && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink href={savedReportHref(latest.selection)}>
                    <ActionIcon intent="open" />
                    Open Report With Selection
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("management.savedHistory", {
                    view: view.publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Version History
                </WorkspaceLink>
              </DropdownMenuItem>
              <DropdownMenuItem
                onSelect={() => {
                  try {
                    savedReportRepository.revise(
                      view.publicId,
                      latest.version,
                      { archived: !latest.archived },
                      context,
                      crypto.randomUUID(),
                    );
                    setError("");
                  } catch (e) {
                    setError(
                      validationMessage(e, "Unable To Change Saved View"),
                    );
                  }
                }}
              >
                <ActionIcon intent={latest.archived ? "restore" : "archive"} />

                {latest.archived ? "Restore" : "Archive"}
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "management.saved",
    ["name", "kind", "selection", "state", "version", "actions"],
    ["kind", "state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("management.saved").title}
        breadcrumbs={<PageBreadcrumbs pageKey="management.saved" />}
      />
      {error && <ErrorState title={error} />}
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Active Saved Views"
          value={own.filter((row) => !row.versions.at(-1)!.archived).length}
          labelRows={2}
        />
        <MetricCard
          label="Archived Saved Views"
          value={own.filter((row) => row.versions.at(-1)!.archived).length}
          labelRows={2}
        />
      </div>
      <DataTable
        onResetFilters={() => {
          setStateFilter("active");
          setKindFilter("all");
        }}
        activeFilterCount={
          Number(stateFilter !== "active") + Number(kindFilter !== "all")
        }
        filters={
          <>
            <div className="w-full sm:w-48">
              <SelectionChip
                label="Saved View State"
                value={stateFilter}
                onValueChange={setStateFilter}
                options={[
                  { value: "active", label: "Active Views" },
                  { value: "archived", label: "Archived Views" },
                  { value: "all", label: "All Saved Views" },
                ]}
              />
            </div>
            <div className="w-full sm:w-56">
              <SelectionChip
                label="Report Type"
                value={kindFilter}
                onValueChange={setKindFilter}
                options={[
                  { value: "all", label: "All Report Types" },
                  ...Object.entries(savedReportKindLabels).map(
                    ([value, label]) => ({ value, label }),
                  ),
                ]}
              />
            </div>
          </>
        }
        columns={columns}
        data={own.filter((row) => {
          const latest = row.versions.at(-1)!;
          return (
            (stateFilter === "all" ||
              latest.archived === (stateFilter === "archived")) &&
            (kindFilter === "all" || latest.selection.kind === kindFilter)
          );
        })}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Name",
          kind: "Report",
          selection: "Saved Selection",
          state: "State",
          version: "Version",
          actions: "Actions",
        }}
      />
    </PageLayout>
  );
}
