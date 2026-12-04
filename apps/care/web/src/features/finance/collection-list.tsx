"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { compareDecimalAmounts } from "@rikuj/values/decimal";
import { useWorkspace } from "../workspace/workspace-provider";
import { StatusBadge } from "@rikuj/ui/chips";
import type { CollectionView } from "@rikuj/care-contracts/collection-view";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import {
  collectionStore,
  collectionsFor,
  collectionContext,
  collectionReview,
} from "./collection-repository";
const helper = createColumnHelper<DataTableFeatures, CollectionView>();
export function CollectionList() {
  const context = useLocalActionContext();
  const state = collectionStore.useValue();
  const patients = patientStore.useValue();
  const w = useWorkspace(),
    rows = collectionsFor(state, patients.patients, context);
  const columns = helper.columns([
    helper.accessor(
      (row) => {
        const patient = patientInScope(
          patients.patients,
          row.patientId,
          context,
        );
        return patient ? patientDisplayName(patient) : "Patient Not Matched";
      },
      {
        id: "patient",
        header: "Patient",
        enableHiding: false,
        cell: ({ row, getValue }) => (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("finance.collection", {
              collection: row.original.publicId,
            })}
          >
            {getValue()}
          </WorkspaceLink>
        ),
      },
    ),
    helper.accessor("payerContext", {
      header: "Reported Paying Party",
      enableGrouping: true,
    }),
    helper.accessor((row) => `${row.reportedAmount} ${row.currency}`, {
      id: "reported",
      header: "Reported Amount",
      sortFn: (a, b) =>
        a.original.currency.localeCompare(b.original.currency) ||
        compareDecimalAmounts(
          a.original.reportedAmount,
          b.original.reportedAmount,
        ),
    }),
    helper.accessor(
      (row) => {
        const event = row.events.at(-1);
        return event?.outcome === "received"
          ? `${event.amount} ${event.currency}`
          : "Not Established";
      },
      { id: "receipt", header: "Latest Source Receipt" },
    ),
    helper.accessor(collectionContext, {
      id: "context",
      header: "Evidence Context",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge
          tone={
            row.original.events.at(-1)?.outcome === "received"
              ? "success"
              : row.original.events.length
                ? "warning"
                : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor((row) => collectionReview(row).join(" · "), {
      id: "review",
      header: "Review Context",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.collections",
    ["patient", "payerContext", "reported", "receipt", "context", "review"],
    ["context", "payerContext"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("finance.collections").title}
        actions={
          pageRegistry.isVisible("finance.collectionNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("finance.collectionNew")}>
                Record Collection
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Collection Reports"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Latest Receipt Confirmed"
          value={
            rows.filter((r) => r.events.at(-1)?.outcome === "received").length
          }
          labelRows={2}
        />
        <MetricCard
          label="With Review Context"
          value={rows.filter((r) => collectionReview(r).length > 0).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.purposeText} · ${row.reportedAmount} ${row.currency} · ${row.payerContext}`
        }
        labels={{
          patient: "Patient",
          payerContext: "Reported Paying Party",
          reported: "Reported Amount",
          receipt: "Latest Source Receipt",
          context: "Evidence Context",
          review: "Review Context",
        }}
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
