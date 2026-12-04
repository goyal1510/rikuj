"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { hospitalStore } from "./local-repository";
import { hospitalQueueRows, type HospitalQueueRow } from "./queue-projection";

type QueueKey =
  "hospital.admissions" | "hospital.nursing" | "hospital.discharges";
const helper = createColumnHelper<DataTableFeatures, HospitalQueueRow>();
export function HospitalQueue({ pageKey }: { pageKey: QueueKey }) {
  const w = useWorkspace();
  const state = hospitalStore.useValue();
  const patients = patientStore.useValue();
  const scoped = hospitalQueueRows(state.cases, state.beds, patients.patients, {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
  });
  const rows = scoped.filter(
    (r) =>
      pageKey === "hospital.admissions" ||
      (r.admittedAt && (pageKey !== "hospital.nursing" || !r.departedAt)),
  );
  const time = (value?: string) =>
    value ? formatInstant(value, w.facility.timezone) : "Not Recorded";
  const columns = helper.columns([
    helper.accessor("patient", {
      header: "Patient",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("hospital.detail", {
            stay: row.original.id,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("state", {
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "Admitted"
              ? "success"
              : getValue() === "Departed"
                ? "neutral"
                : "warning"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor("admittedAt", {
      header: "Admission",
      cell: ({ getValue }) => time(getValue()),
    }),
    helper.accessor("ward", { header: "Ward", enableGrouping: true }),
    helper.accessor("bed", { header: "Actual Bed" }),
    ...(pageKey === "hospital.admissions"
      ? [helper.accessor("allocation", { header: "Latest Allocation" })]
      : []),
    ...(pageKey === "hospital.nursing"
      ? [
          helper.accessor("nursingAt", {
            header: "Current Bed Receipt",
            cell: ({ getValue }) => time(getValue()),
          }),
        ]
      : []),
    ...(pageKey === "hospital.discharges"
      ? [
          helper.accessor("decisionAt", {
            header: "Discharge Decision",
            cell: ({ getValue }) => time(getValue()),
          }),
          helper.accessor("summary", { header: "Latest Summary" }),
          helper.accessor("departedAt", {
            header: "Physical Departure",
            cell: ({ getValue }) => time(getValue()),
          }),
        ]
      : []),
  ]);
  const columnIds = [
    "patient",
    "state",
    "admittedAt",
    "ward",
    "bed",
    ...(pageKey === "hospital.admissions"
      ? ["allocation"]
      : pageKey === "hospital.nursing"
        ? ["nursingAt"]
        : ["decisionAt", "summary", "departedAt"]),
  ];
  const { view, onViewChange } = useScopedTableView(pageKey, columnIds, [
    "state",
    "ward",
  ]);
  const metrics =
    pageKey === "hospital.admissions"
      ? [
          ["Awaiting Admission", rows.filter((r) => !r.admittedAt).length],
          [
            "Active Stays",
            rows.filter((r) => r.admittedAt && !r.departedAt).length,
          ],
          ["Departed", rows.filter((r) => r.departedAt).length],
        ]
      : pageKey === "hospital.nursing"
        ? [
            ["Active Stays", rows.length],
            ["Occupancy Recorded", rows.filter((r) => r.occupied).length],
            [
              "Current Bed Receipt Recorded",
              rows.filter((r) => r.nursingAt).length,
            ],
          ]
        : [
            ["Decision Recorded", rows.filter((r) => r.decisionAt).length],
            ["Summary Signed", rows.filter((r) => r.summarySigned).length],
            ["Departed", rows.filter((r) => r.departedAt).length],
          ];
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        actions={
          pageKey === "hospital.admissions" &&
          w.profile.capabilities.some((duty) => duty === "hospital") ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("hospital.new")}>
                Record Admission Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        {metrics.map(([label, value]) => (
          <MetricCard key={label} label={String(label)} value={value} />
        ))}
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(r) => r.id}
        rowLabel={(r) => r.patient}
        view={view}
        onViewChange={onViewChange}
        empty="No Hospital Work Recorded"
        labels={{
          patient: "Patient",
          state: "State",
          admittedAt: "Admission",
          ward: "Ward",
          bed: "Actual Bed",
          allocation: "Latest Allocation",
          nursingAt: "Current Bed Receipt",
          decisionAt: "Discharge Decision",
          summary: "Latest Summary",
          departedAt: "Physical Departure",
        }}
      />
    </PageLayout>
  );
}
