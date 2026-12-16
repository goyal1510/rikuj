"use client";
import { useRef, useState } from "react";
import { Button } from "@rikuj/ui/button";
import {
  helpRequestKinds,
  helpRequestStates,
  type HelpRequestView,
} from "@rikuj/care-contracts/help-request-view";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useScopedTableView } from "../workspace/use-table-view";
import { helpRequestsFor, helpRequestStore } from "./help-request-repository";
import { HelpRequestDetail } from "./help-request-detail";
const helper = createColumnHelper<DataTableFeatures, HelpRequestView>();
export function HelpRequests() {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = helpRequestStore.useValue();
  const [selectedId, setSelectedId] = useState<string>();
  const [stateFilter, setStateFilter] = useState("all");
  const [kindFilter, setKindFilter] = useState("all");
  const triggers = useRef(new Map<string, HTMLButtonElement>());
  const table = useRef<HTMLDivElement>(null);
  const rows = helpRequestsFor(state, context);
  const selected = rows.find((row) => row.publicId === selectedId);
  const columns = helper.columns([
    helper.accessor("subject", {
      header: "Subject",
      enableHiding: false,
      cell: ({ row }) => (
        <Button
          variant="link"
          className="h-auto whitespace-normal break-words p-0 text-left"
          ref={(node) => {
            if (node) triggers.current.set(row.original.publicId, node);
            else triggers.current.delete(row.original.publicId);
          }}
          onClick={() => setSelectedId(row.original.publicId)}
        >
          {row.original.subject}
        </Button>
      ),
    }),
    helper.accessor("kind", {
      header: "Type",
      enableGrouping: true,
      cell: ({ getValue }) =>
        helpRequestKinds.find((kind) => kind.value === getValue())?.label,
    }),
    helper.accessor("state", {
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "open" ? "success" : "neutral"}>
          {helpRequestStates[getValue()]}
        </StatusBadge>
      ),
    }),
    helper.accessor("createdAt", {
      header: "Created",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
    helper.accessor("updatedAt", {
      header: "Latest Change",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "personal.help.requests",
    ["subject", "kind", "state", "createdAt", "updatedAt"],
    ["kind", "state"],
  );
  return (
    <>
      <div ref={table} tabIndex={-1} className="min-w-0">
        <DataTable
          onResetFilters={() => {
            setStateFilter("all");
            setKindFilter("all");
          }}
          activeFilterCount={
            Number(stateFilter !== "all") + Number(kindFilter !== "all")
          }
          filters={
            <>
              <div className="w-full sm:w-44">
                <SelectionChip
                  label="Request Status"
                  value={stateFilter}
                  onValueChange={setStateFilter}
                  options={[
                    { value: "all", label: "All Statuses" },
                    ...Object.entries(helpRequestStates).map(
                      ([value, label]) => ({ value, label }),
                    ),
                  ]}
                />
              </div>
              <div className="w-full sm:w-44">
                <SelectionChip
                  label="Request Type"
                  value={kindFilter}
                  onValueChange={setKindFilter}
                  options={[
                    { value: "all", label: "All Types" },
                    ...helpRequestKinds,
                  ]}
                />
              </div>
            </>
          }
          columns={columns}
          data={rows.filter(
            (row) =>
              (stateFilter === "all" || row.state === stateFilter) &&
              (kindFilter === "all" || row.kind === kindFilter),
          )}
          getRowId={(row) => row.publicId}
          rowLabel={(row) => row.subject}
          view={view}
          onViewChange={onViewChange}
          labels={{
            subject: "Subject",
            kind: "Type",
            state: "State",
            createdAt: "Created",
            updatedAt: "Latest Change",
          }}
        />
      </div>
      {selected && (
        <HelpRequestDetail
          key={selected.publicId}
          row={selected}
          onClose={() => setSelectedId(undefined)}
          onReturnFocus={() => {
            (triggers.current.get(selected.publicId) ?? table.current)?.focus();
          }}
        />
      )}
    </>
  );
}
