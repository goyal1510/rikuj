"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import type { BillDraftView } from "@rikuj/care-contracts/billing-preparation-view";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import { MetricCard } from "@rikuj/ui/dashboard";
import { compareOptionalDecimalAmounts } from "@rikuj/values/decimal";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { pageRegistry } from "../../config/navigation";
import { chargeStore } from "./charge-repository";
import {
  billDraftStore,
  billDraftTotal,
  billDraftReview,
  billReviewLabels,
} from "./bill-repository";
const helper = createColumnHelper<DataTableFeatures, BillDraftView>();
export function BillList() {
  const context = useLocalActionContext();
  const state = billDraftStore.useValue();
  const patients = patientStore.useValue();
  chargeStore.useValue();
  performedWorkStore.useValue();
  const w = useWorkspace();
  const rows = patientRecordsInScope(state.bills, patients.patients, context);
  const columns = helper.columns([
    helper.accessor(
      (row) => {
        const patient = patientInScope(
          patients.patients,
          row.patientId,
          context,
        );
        return patient ? patientDisplayName(patient) : "Patient Not Available";
      },
      { id: "patient", header: "Patient" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.title, {
      id: "title",
      header: "Bill Draft",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.bill", {
            bill: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
    helper.accessor(
      (row) => {
        const version = row.versions.at(-1)!;
        const total = billDraftTotal(version);
        return total !== undefined
          ? `${total} ${version.data.currency}`
          : `Not Established · ${version.data.currency}`;
      },
      {
        id: "total",
        header: "Selected Charge Total",
        sortFn: (a, b) =>
          a.original.versions
            .at(-1)!
            .data.currency.localeCompare(
              b.original.versions.at(-1)!.data.currency,
            ) ||
          compareOptionalDecimalAmounts(
            billDraftTotal(a.original.versions.at(-1)!),
            billDraftTotal(b.original.versions.at(-1)!),
          ),
      },
    ),
    helper.accessor(
      (row) => (row.versions.at(-1)!.frozen ? "Frozen For Review" : "Draft"),
      {
        id: "context",
        header: "Review State",
        enableGrouping: true,
        cell: ({ getValue }) => (
          <StatusBadge tone={getValue() === "Draft" ? "neutral" : "success"}>
            {getValue()}
          </StatusBadge>
        ),
      },
    ),
    helper.accessor(
      (row) =>
        billReviewLabels(row, billDraftReview(row, context)).join(" · ") ||
        "No Open Source Review Items",
      {
        id: "holds",
        header: "Source Review",
      },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.currency, {
      id: "currency",
      header: "Currency",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.bills",
    ["patient", "title", "version", "total", "context", "holds", "currency"],
    ["context", "currency"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.bills").title}
        actions={
          pageRegistry.isVisible("finance.billNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.billNew")}>
                <ActionIcon intent="create" />
                New Bill Draft
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Bill Drafts" value={rows.length} labelRows={2} />
        <MetricCard
          label="Latest Version Frozen"
          value={rows.filter((r) => !!r.versions.at(-1)!.frozen).length}
          labelRows={2}
        />
        <MetricCard
          label="With Current Source Review Items"
          value={
            rows.filter((r) => billDraftReview(r, context).length > 0).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.data.title}
        labels={{
          currency: "Currency",
          patient: "Patient",
          title: "Bill Draft",
          version: "Version",
          total: "Selected Charge Total",
          context: "Review State",
          holds: "Source Review",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
