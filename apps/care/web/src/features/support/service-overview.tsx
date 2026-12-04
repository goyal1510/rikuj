"use client";
import { patientRecordsInScope } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { linenStore, linenFor } from "./linen-repository";
import { wasteStore, wasteFor } from "./waste-repository";
import { dietaryStore, dietaryFor } from "./dietary-repository";
import { sterilePackStore, sterilePacksFor } from "./sterile-supply-repository";
type ServiceRecord = {
  key: string;
  name: string;
  category: string;
  href: string;
  recordedAt: string;
};
const helper = createColumnHelper<DataTableFeatures, ServiceRecord>();
export function SupportServicesHome() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    linen = linenStore.useValue(),
    waste = wasteStore.useValue(),
    dietary = dietaryStore.useValue(),
    packs = sterilePackStore.useValue(),
    patients = patientStore.useValue();
  const groups = [
    {
      key: "support.linen",
      label: "Linen Movements",
      rows: linenFor(linen, context).map((row) => ({
        key: row.publicId,
        name: row.itemDescription,
        category: "Linen Movement",
        href: pageRegistry.build("support.linenMovement", {
          movement: row.publicId,
        }),
        recordedAt: row.recordedAt,
      })),
    },
    {
      key: "support.waste",
      label: "Waste Handovers",
      rows: wasteFor(waste, context).map((row) => ({
        key: row.publicId,
        name: row.collectionPoint,
        category: "Waste Handover",
        href: pageRegistry.build("support.wasteHandover", {
          handover: row.publicId,
        }),
        recordedAt: row.recordedAt,
      })),
    },
    {
      key: "support.dietary",
      label: "Dietary Requests",
      rows: patientRecordsInScope(
        dietaryFor(dietary, context),
        patients.patients,
        context,
        true,
      ).map((row) => ({
        key: row.publicId,
        name: row.title,
        category: "Dietary Request",
        href: pageRegistry.build("support.dietaryRequest", {
          request: row.publicId,
        }),
        recordedAt: row.recordedAt,
      })),
    },
    {
      key: "support.sterilePacks",
      label: "Physical Packs",
      rows: sterilePacksFor(packs, context).map((row) => ({
        key: row.publicId,
        name: row.sourcePackReference ?? `${row.setName} · Physical Pack`,
        category: "Physical Pack",
        href: pageRegistry.build("support.sterilePack", { pack: row.publicId }),
        recordedAt: row.recordedAt,
      })),
    },
  ] as const;
  const visible = groups.filter((group) =>
    pageRegistry.isVisible(group.key, w.displayContext),
  );
  const rows: ServiceRecord[] = visible
    .flatMap((group) => [...group.rows])
    .sort((a, b) => b.recordedAt.localeCompare(a.recordedAt));
  const columns = helper.columns([
    helper.accessor("name", {
      header: "Service Record",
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
    helper.accessor("category", {
      header: "Record Type",
      enableGrouping: true,
    }),
    helper.accessor("recordedAt", {
      header: "Recorded",
      cell: ({ getValue }) => formatInstant(getValue(), w.facility.timezone),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.services",
    ["name", "category", "recordedAt"],
    ["category"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("support.services").title} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {visible.map((group) => (
          <MetricCard
            key={group.key}
            label={group.label}
            value={group.rows.length}
            labelRows={2}
            detail={
              <Button asChild variant="outline" size="sm">
                <WorkspaceLink href={pageRegistry.build(group.key)}>
                  Open {group.label}
                </WorkspaceLink>
              </Button>
            }
          />
        ))}
      </div>
      <FormSection title="Service Records">
        <DataTable
          columns={columns}
          data={rows}
          getRowId={(row) => row.key}
          rowLabel={(row) => row.name}
          view={view}
          onViewChange={onViewChange}
          labels={{
            name: "Service Record",
            category: "Record Type",
            recordedAt: "Recorded",
          }}
        />
      </FormSection>
      <FormSection title="Related Work">
        <div className="flex flex-wrap gap-3">
          {(
            [
              "support.sterile",
              "records.transport",
              "support.facilities",
              "support.equipment",
            ] as const
          )
            .filter((key) => pageRegistry.isVisible(key, w.displayContext))
            .map((key) => (
              <Button key={key} asChild variant="outline">
                <WorkspaceLink href={pageRegistry.build(key)}>
                  {pageRegistry.get(key).title}
                </WorkspaceLink>
              </Button>
            ))}
        </div>
      </FormSection>
    </PageLayout>
  );
}
