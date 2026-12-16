"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import type { ChargeView } from "@rikuj/care-contracts/billing-preparation-view";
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
import { chargeStore, chargeReviewContext } from "./charge-repository";
const helper = createColumnHelper<DataTableFeatures, ChargeView>();
export function ChargeList() {
  const context = useLocalActionContext();
  const state = chargeStore.useValue();
  const patients = patientStore.useValue();
  const workState = performedWorkStore.useValue();
  const workSource = (row: ChargeView) => {
    const data = row.versions.at(-1)!.data;
    const work = workState.records.find(
      (r) =>
        r.publicId === data.workId &&
        r.organizationId === row.organizationId &&
        r.facilityId === row.facilityId &&
        r.patientId === row.patientId,
    );
    return work?.versions.find((v) => v.version === data.workVersion);
  };
  const w = useWorkspace();
  const rows = patientRecordsInScope(state.charges, patients.patients, context);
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
    helper.accessor((row) => row.versions.at(-1)!.data.description, {
      id: "description",
      header: "Proposed Charge",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("finance.charge", {
            charge: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => workSource(row)?.data.name ?? "Source Version Unavailable",
      {
        id: "work",
        header: "Recorded Work",
        cell: ({ row }) => (
          <WorkspaceLink
            className="text-primary hover:underline"
            href={pageRegistry.build("clinical.workVersion", {
              work: row.original.versions.at(-1)!.data.workId,
              version: String(row.original.versions.at(-1)!.data.workVersion),
            })}
          >
            {workSource(row.original)?.data.name ??
              "Source Version Unavailable"}{" "}
            · Version {row.original.versions.at(-1)!.data.workVersion}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor(
      (row) => {
        const data = row.versions.at(-1)!.data;
        return data.lineAmount !== undefined
          ? `${data.lineAmount} ${data.currency}`
          : `Not Established · ${data.currency}`;
      },
      {
        id: "amount",
        header: "Stated Amount",
        sortFn: (a, b) =>
          a.original.versions
            .at(-1)!
            .data.currency.localeCompare(
              b.original.versions.at(-1)!.data.currency,
            ) ||
          compareOptionalDecimalAmounts(
            a.original.versions.at(-1)!.data.lineAmount,
            b.original.versions.at(-1)!.data.lineAmount,
          ),
      },
    ),
    helper.accessor(
      (row) => chargeReviewContext(row).join(" · ") || "Draft For Review",
      { id: "context", header: "Review Context", enableGrouping: true },
    ),
    helper.accessor((row) => row.versions.at(-1)!.data.currency, {
      id: "currency",
      header: "Currency",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.charges",
    ["patient", "description", "work", "amount", "context", "currency"],
    ["context", "currency"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.charges").title}
        actions={
          pageRegistry.isVisible("finance.chargeNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.chargeNew")}>
                <ActionIcon intent="prepare" />
                Prepare Charge
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Charge Drafts" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Stated Amount"
          value={
            rows.filter((r) => r.versions.at(-1)!.data.lineAmount !== undefined)
              .length
          }
          labelRows={2}
        />
        <MetricCard
          label="With Source Review Items"
          value={rows.filter((r) => chargeReviewContext(r).length > 0).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.data.description}
        labels={{
          currency: "Currency",
          patient: "Patient",
          description: "Proposed Charge",
          work: "Recorded Work",
          amount: "Stated Amount",
          context: "Review Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
