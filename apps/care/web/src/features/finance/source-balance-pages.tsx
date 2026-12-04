"use client";
import { useId, useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import {
  DataTable,
  DataTableText,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { Checkbox } from "@rikuj/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { Button } from "@rikuj/ui/button";
import {
  formatINRAmount,
  compareDecimalAmounts,
  compareOptionalDecimalAmounts,
} from "@rikuj/values/decimal";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import type { CollectionView } from "@rikuj/care-contracts/collection-view";
import { pageRegistry } from "../../config/navigation";
import { useLocalActionContext } from "../local/use-action-context";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { patientStore } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { financeStore } from "./local-repository";
import {
  collectionStore,
  collectionContext,
  collectionsFor,
} from "./collection-repository";
import {
  sourceFinancialPositions,
  sourceReceivables,
  sourceTotal,
  type SourceFinancialPosition,
  type SourceReceivable,
} from "./source-balance-projection";
const money = (value: string | undefined) =>
  value === undefined ? "Not Established" : formatINRAmount(value);
function useSourcePositions() {
  const context = useLocalActionContext(),
    finance = financeStore.useValue(),
    hospital = hospitalStore.useValue(),
    patients = patientStore.useValue();
  return sourceFinancialPositions(
    context,
    finance.records,
    hospital.cases,
    patients.patients,
  );
}
function OpenAccount({ patientId }: { patientId: string }) {
  return (
    <Button asChild size="sm" variant="outline">
      <WorkspaceLink
        href={pageRegistry.build("patient.account", { patient: patientId })}
      >
        Open Account
      </WorkspaceLink>
    </Button>
  );
}
const receivableHelper = createColumnHelper<
  DataTableFeatures,
  SourceReceivable
>();
export function ReceivablesPage() {
  const positions = useSourcePositions(),
    all = sourceReceivables(positions),
    [showZero, setShowZero] = useState(false),
    checkboxId = useId();
  const rows = showZero
    ? all
    : all.filter(
        (row) =>
          row.remaining === undefined ||
          compareDecimalAmounts(row.remaining, "0") !== 0,
      );
  const columns = receivableHelper.columns([
    receivableHelper.accessor((row) => row.source.billId, {
      id: "bill",
      header: "Bill Reference",
      enableHiding: false,
    }),
    receivableHelper.accessor((row) => row.source.patientName, {
      id: "patient",
      header: "Patient",
    }),
    receivableHelper.accessor("party", {
      header: "Responsible Party In Source",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    receivableHelper.accessor("responsibility", {
      header: "Source Responsibility",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.responsibility,
          b.original.responsibility,
        ),
    }),
    receivableHelper.accessor("remaining", {
      header: "Source Balance",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.remaining,
          b.original.remaining,
        ),
    }),
    receivableHelper.accessor((row) => row.source.asOfText, {
      id: "dateBasis",
      header: "Balance And Aging Date",
    }),
    receivableHelper.accessor(
      (row) =>
        row.source.reviewNotes.length
          ? row.source.reviewNotes.join("; ")
          : "Source Totals Agree",
      { id: "review", header: "Source Totals Review" },
    ),
    receivableHelper.display({
      id: "account",
      header: "",
      cell: ({ row }) => (
        <OpenAccount patientId={row.original.source.patientId} />
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.receivables",
    [
      "bill",
      "patient",
      "party",
      "responsibility",
      "remaining",
      "dateBasis",
      "review",
      "account",
    ],
    ["party"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("finance.receivables").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Source Patient Balance"
          value={money(
            sourceTotal(
              all
                .filter((row) => row.party === "Patient")
                .map((row) => row.remaining),
            ),
          )}
        />
        <MetricCard
          label="Source Employer Balance"
          value={money(
            sourceTotal(
              all
                .filter((row) => row.party === "Employer")
                .map((row) => row.remaining),
            ),
          )}
        />
        <MetricCard
          label="Summaries Needing Review"
          value={positions.filter((row) => row.reviewNotes.length).length}
        />
      </div>
      <label
        htmlFor={checkboxId}
        className="flex w-fit items-center gap-2 text-sm"
      >
        <Checkbox
          id={checkboxId}
          checked={showZero}
          onCheckedChange={(value) => setShowZero(value === true)}
        />
        Include Zero Source Balances
      </label>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.id}
        rowLabel={(row) => row.source.billId + " " + row.party}
        view={view}
        onViewChange={onViewChange}
        labels={{
          bill: "Bill Reference",
          patient: "Patient",
          party: "Responsible Party In Source",
          responsibility: "Source Responsibility",
          remaining: "Source Balance",
          dateBasis: "Balance And Aging Date",
          review: "Source Totals Review",
          account: "Open Account",
        }}
      />
    </PageLayout>
  );
}
const applicationHelper = createColumnHelper<
  DataTableFeatures,
  SourceFinancialPosition
>();
function SourceApplicationsTable({
  rows,
}: {
  rows: SourceFinancialPosition[];
}) {
  const columns = applicationHelper.columns([
    applicationHelper.accessor("billId", {
      header: "Bill Reference",
      enableHiding: false,
    }),
    applicationHelper.accessor("patientName", { header: "Patient" }),
    applicationHelper.accessor("collectionAmount", {
      header: "Source Collection",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.collectionAmount,
          b.original.collectionAmount,
        ),
    }),
    applicationHelper.accessor("appliedAmount", {
      header: "Source Applied",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.appliedAmount,
          b.original.appliedAmount,
        ),
    }),
    applicationHelper.accessor("refundAmount", {
      header: "Source Refund",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.refundAmount,
          b.original.refundAmount,
        ),
    }),
    applicationHelper.accessor("unapplied", {
      header: "Source Unapplied",
      cell: ({ getValue }) => money(getValue()),
      sortFn: (a, b) =>
        compareOptionalDecimalAmounts(
          a.original.unapplied,
          b.original.unapplied,
        ),
    }),
    applicationHelper.accessor(
      (row) =>
        row.reviewNotes.length
          ? row.reviewNotes.join("; ")
          : "Source Totals Agree",
      { id: "review", header: "Source Totals Review" },
    ),
    applicationHelper.display({
      id: "account",
      header: "",
      cell: ({ row }) => <OpenAccount patientId={row.original.patientId} />,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.applications/supplied",
    [
      "billId",
      "patientName",
      "collectionAmount",
      "appliedAmount",
      "refundAmount",
      "unapplied",
      "review",
      "account",
    ],
  );
  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      rowLabel={(row) => row.billId}
      view={view}
      onViewChange={onViewChange}
      labels={{
        billId: "Bill Reference",
        patientName: "Patient",
        collectionAmount: "Source Collection",
        appliedAmount: "Source Applied",
        refundAmount: "Source Refund",
        unapplied: "Source Unapplied",
        review: "Source Totals Review",
        account: "Open Account",
      }}
    />
  );
}
const collectionHelper = createColumnHelper<
  DataTableFeatures,
  CollectionView
>();
function CollectionApplicationReview() {
  const context = useLocalActionContext(),
    state = collectionStore.useValue(),
    patients = patientStore.useValue();
  const rows = collectionsFor(state, patients.patients, context);
  const columns = collectionHelper.columns([
    collectionHelper.accessor("purposeText", {
      header: "Collection Purpose",
      enableHiding: false,
      cell: ({ getValue }) => <DataTableText value={getValue()} />,
    }),
    collectionHelper.accessor(
      (row) =>
        row.patientId
          ? patientDisplayName(
              patients.patients.find(
                (patient) =>
                  patient.publicId === row.patientId &&
                  patient.organizationId === row.organizationId,
              ) ?? {},
            )
          : "Not Associated",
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
    collectionHelper.accessor(
      (row) => row.reportedAmount + " " + row.currency,
      {
        id: "reported",
        header: "Reported Amount",
        sortFn: (a, b) =>
          a.original.currency.localeCompare(b.original.currency) ||
          compareDecimalAmounts(
            a.original.reportedAmount,
            b.original.reportedAmount,
          ),
      },
    ),
    collectionHelper.accessor(collectionContext, {
      id: "receipt",
      header: "Receipt Source",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone="neutral">{getValue()}</StatusBadge>
      ),
    }),
    collectionHelper.accessor(
      (row) => {
        const last = row.events.at(-1);
        return last?.amount === undefined
          ? "Not Established"
          : last.amount + " " + last.currency;
      },
      { id: "evidenced", header: "Latest Evidenced Amount" },
    ),
    collectionHelper.accessor(
      () => "Not Established By This Collection Report",
      { id: "application", header: "Bill Application" },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "finance.applications/collections",
    [
      "purposeText",
      "patient",
      "reported",
      "receipt",
      "evidenced",
      "application",
    ],
    ["receipt"],
  );
  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.publicId}
      rowLabel={(row) =>
        `${row.purposeText} · ${row.reportedAmount} ${row.currency}`
      }
      view={view}
      onViewChange={onViewChange}
      labels={{
        purposeText: "Collection Purpose",
        patient: "Patient",
        reported: "Reported Amount",
        receipt: "Receipt Source",
        evidenced: "Latest Evidenced Amount",
        application: "Bill Application",
      }}
    />
  );
}
export function AllocationReviewPage() {
  const rows = useSourcePositions(),
    context = useLocalActionContext(),
    collectionState = collectionStore.useValue(),
    patients = patientStore.useValue(),
    collections = collectionsFor(collectionState, patients.patients, context);
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("finance.applications").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Source Applied"
          value={money(
            sourceTotal(
              rows.map((row) =>
                row.reviewNotes.length ? undefined : row.appliedAmount,
              ),
            ),
          )}
        />
        <MetricCard
          label="Source Unapplied"
          value={money(sourceTotal(rows.map((row) => row.unapplied)))}
        />
        <MetricCard label="Collection Reports" value={collections.length} />
      </div>
      <Tabs defaultValue="collections">
        <TabsList>
          <TabsTrigger value="collections">Collections For Review</TabsTrigger>
          <TabsTrigger value="source">Supplied Applications</TabsTrigger>
        </TabsList>
        <TabsContent value="collections">
          <CollectionApplicationReview />
        </TabsContent>
        <TabsContent value="source">
          <SourceApplicationsTable rows={rows} />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
