"use client";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { formatInstant, compareInstants } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { pageRegistry } from "../../config/navigation";
import { hospitalStateTone } from "./presentation";
import type { PatientStayCareRow } from "./patient-care-projection";
const helper = createColumnHelper<DataTableFeatures, PatientStayCareRow>();
function CareCount({
  row,
  value,
  anchor,
  label,
}: {
  row: PatientStayCareRow;
  value: number;
  anchor: string;
  label: string;
}) {
  return value ? (
    <WorkspaceLink
      className="text-primary hover:underline"
      href={`${pageRegistry.build("hospital.care", { stay: row.publicId })}#${anchor}`}
    >
      {value} {label}
    </WorkspaceLink>
  ) : (
    "Not Recorded"
  );
}
export function PatientHospitalCareTable({
  rows,
}: {
  rows: readonly PatientStayCareRow[];
}) {
  const w = useWorkspace();
  const columns = helper.columns([
    helper.accessor("admissionAt", {
      header: "Admission Recorded",
      enableHiding: false,
      sortUndefined: "last",
      sortFn: (left, right) =>
        left.original.admissionAt && right.original.admissionAt
          ? compareInstants(
              left.original.admissionAt,
              right.original.admissionAt,
            )
          : 0,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("hospital.care", {
            stay: row.original.publicId,
          })}
        >
          {getValue()
            ? formatInstant(getValue()!, w.facility.timezone)
            : "Timing Not Available"}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("state", {
      header: "Stay State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={hospitalStateTone(getValue())}>
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor("observations", {
      header: "Observations",
      cell: ({ row, getValue }) => (
        <CareCount
          row={row.original}
          value={getValue()}
          anchor="observations"
          label={getValue() === 1 ? "Observation" : "Observations"}
        />
      ),
    }),
    helper.accessor("assessments", {
      header: "Assessments",
      cell: ({ row, getValue }) => (
        <CareCount
          row={row.original}
          value={getValue()}
          anchor="assessments"
          label={getValue() === 1 ? "Assessment" : "Assessments"}
        />
      ),
    }),
    helper.accessor("noteEntries", {
      header: "Note Entries",
      cell: ({ row, getValue }) => (
        <CareCount
          row={row.original}
          value={getValue()}
          anchor="care-notes"
          label={getValue() === 1 ? "Entry" : "Entries"}
        />
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "patient.care/hospital",
    ["admissionAt", "state", "observations", "assessments", "noteEntries"],
    ["state"],
  );
  return (
    <DataTable
      columns={columns}
      data={[...rows]}
      getRowId={(row) => row.publicId}
      rowLabel={(row) =>
        `${row.state} · ${row.admissionAt ? formatInstant(row.admissionAt, w.facility.timezone) : "Timing Not Available"}`
      }
      view={view}
      onViewChange={onViewChange}
      labels={{
        admissionAt: "Admission Recorded",
        state: "Stay State",
        observations: "Observations",
        assessments: "Assessments",
        noteEntries: "Note Entries",
      }}
    />
  );
}
