"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@rikuj/ui/tabs";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useWorkspace } from "../workspace/workspace-provider";
import { dispensingRows, type DispensingQueueRow } from "./queue-projection";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import { pageRegistry } from "../../config/navigation";
import { supplyStore } from "./supply-repository";
type WorkRow = DispensingQueueRow & { href: string };
const helper = createColumnHelper<DataTableFeatures, WorkRow>();
function WorkTable({
  rows,
  kind,
}: {
  rows: WorkRow[];
  kind: "instructions" | "supplies";
}) {
  const columns = helper.columns([
    helper.accessor("patient", { header: "Patient", enableGrouping: true }),
    helper.accessor("product", {
      header: "Product Or Item",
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
    helper.accessor("quantity", {
      header:
        kind === "instructions" ? "Prescribed Quantity" : "Prepared Quantity",
    }),
    helper.accessor("sourceSupply", { header: "Recorded Handover Quantity" }),
    helper.accessor("state", {
      header: "State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={getValue() === "Handover Recorded" ? "success" : "neutral"}
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    `pharmacy.work.${kind}`,
    ["patient", "product", "quantity", "sourceSupply", "state"],
    ["patient", "state"],
  );
  return (
    <DataTable
      columns={columns}
      data={rows}
      getRowId={(row) => row.id}
      rowLabel={(row) => `${row.patient} — ${row.product}`}
      labels={{
        patient: "Patient",
        product: "Product Or Item",
        quantity:
          kind === "instructions" ? "Prescribed Quantity" : "Prepared Quantity",
        sourceSupply: "Recorded Handover Quantity",
        state: "State",
      }}
      view={view}
      onViewChange={onViewChange}
    />
  );
}
export function DispensingWork() {
  const context = useLocalActionContext(),
    w = useWorkspace();
  patientStore.useValue();
  const prescriptions = prescriptionStore.useValue();
  const supply = supplyStore.useValue();
  const [tab, setTab] = useState("instructions");
  const rows = dispensingRows(
    prescriptions.prescriptions,
    supply.supplies,
    context,
    (id) => {
      const patient = patientRepository.get(context, id);
      return patient ? patientDisplayName(patient) : undefined;
    },
  );
  const instructionRows: WorkRow[] = rows.instructions.map((r) => ({
    ...r,
    href: pageRegistry.build("clinical.prescriptionVersion", {
      prescription: r.sourceId,
      version: String(r.version),
    }),
  }));
  const supplyRows: WorkRow[] = rows.supplies.map((r) => ({
    ...r,
    href: pageRegistry.build("pharmacy.detail", { supply: r.sourceId }),
  }));
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("pharmacy.work").title}
        actions={
          pageRegistry.isVisible("pharmacy.new", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("pharmacy.new")}>
                <ActionIcon intent="prepare" />
                Prepare Supply
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Issued Item Accounts"
          value={instructionRows.length}
          labelRows={2}
        />
        <MetricCard
          label="Prepared Supply Accounts"
          value={supplyRows.length}
          labelRows={2}
        />
        <MetricCard
          label="Handover Accounts"
          value={
            supplyRows.filter((r) => r.state === "Handover Recorded").length
          }
          labelRows={2}
        />
      </div>
      <Tabs value={tab} onValueChange={setTab}>
        <TabsList>
          <TabsTrigger value="instructions">Issued Instructions</TabsTrigger>
          <TabsTrigger value="supplies">Recorded Supplies</TabsTrigger>
        </TabsList>
        <TabsContent className="mt-4" value="instructions">
          <WorkTable rows={instructionRows} kind="instructions" />
        </TabsContent>
        <TabsContent className="mt-4" value="supplies">
          <WorkTable rows={supplyRows} kind="supplies" />
        </TabsContent>
      </Tabs>
    </PageLayout>
  );
}
