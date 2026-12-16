"use client";
import { useState } from "react";
import type { PageDefinition } from "@rikuj/ui/page-registry";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  profiles,
  facilities,
  displayCapabilities,
  enabledModules,
} from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useScopedTableView } from "../workspace/use-table-view";
type AccountRow = {
  id: string;
  name: string;
  email: string;
  visiblePages: number;
};
type VisibilityRow = {
  key: string;
  title: string;
  area: string;
  context: string;
  path: string;
  availability: string;
};
const accountHelper = createColumnHelper<DataTableFeatures, AccountRow>(),
  pageHelper = createColumnHelper<DataTableFeatures, VisibilityRow>();
function visiblePages(accountId: string, facilityId: string) {
  const context = {
    capabilities: displayCapabilities(accountId),
    modules: enabledModules(facilityId),
  };
  return pageRegistry
    .pages()
    .filter(
      (page) =>
        page.layout === "workspace" &&
        (page.pattern !== "blank" || page.availability === "coming-soon") &&
        pageRegistry.isVisible(page.key, context),
    );
}
export function AccessPage() {
  const w = useWorkspace(),
    accounts = profiles.filter((p) =>
      (p.facilities as readonly string[]).includes(w.facility.id),
    );
  const columns = accountHelper.columns([
    accountHelper.accessor("name", {
      header: "Account",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("administration.accountDetail", {
            account: row.original.id,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    accountHelper.accessor("email", { header: "Email" }),
    accountHelper.accessor("visiblePages", { header: "Visible Pages" }),
  ]);
  const { view, onViewChange } = useScopedTableView("administration.access", [
    "name",
    "email",
    "visiblePages",
  ]);
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("administration.access").title} />
      <MetricCard label="Accounts In This Clinic" value={accounts.length} />
      <DataTable
        columns={columns}
        data={accounts.map((p) => ({
          id: p.id,
          name: p.name,
          email: p.email,
          visiblePages: visiblePages(p.id, w.facility.id).length,
        }))}
        getRowId={(row) => row.id}
        rowLabel={(row) => row.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Account",
          email: "Email",
          visiblePages: "Visible Pages",
        }}
      />
    </PageLayout>
  );
}
export function AccountVisibilityDetail({
  accountId,
  section = "overview",
}: {
  accountId: string;
  section?: "overview" | "clinics" | "pages";
}) {
  const w = useWorkspace();
  const [areaFilter, setAreaFilter] = useState("all");
  const [kindFilter, setKindFilter] = useState("all");
  const account = profiles.find(
    (p) =>
      p.id === accountId &&
      (p.facilities as readonly string[]).includes(w.facility.id),
  );
  const { view, onViewChange } = useScopedTableView(
    `administration.accountPages/${accountId}`,
    ["title", "context", "area", "availability"],
    ["area"],
  );
  const columns = pageHelper.columns([
    pageHelper.accessor("title", { header: "Page", enableHiding: false }),
    pageHelper.accessor("context", { header: "Section" }),
    pageHelper.accessor("area", { header: "Area", enableGrouping: true }),
    pageHelper.display({
      id: "availability",
      header: "Page Context",
      cell: ({ row }) =>
        row.original.availability === "coming-soon" ? (
          <StatusBadge tone="neutral">Coming Soon</StatusBadge>
        ) : row.original.path.includes("[") ? (
          <StatusBadge tone="neutral">Record Context</StatusBadge>
        ) : accountId !== w.profile.id ? (
          <StatusBadge tone="neutral">Visible</StatusBadge>
        ) : (
          <Button asChild variant="outline" size="sm">
            <WorkspaceLink href={row.original.path}>Open Page</WorkspaceLink>
          </Button>
        ),
    }),
  ]);
  if (!account)
    return <UnavailablePage title="Account Not Available In This Clinic" />;
  const rows: VisibilityRow[] = visiblePages(account.id, w.facility.id).map(
    (page) => {
      const pageModule = pageRegistry
        .breadcrumbs(page.key)
        .map((item): PageDefinition => pageRegistry.get(item.key))
        .reverse()
        .find((definition) => definition.module)?.module;
      return {
        key: page.key,
        title: page.title,
        context: page.parent
          ? pageRegistry.get(
              page.parent as Parameters<typeof pageRegistry.get>[0],
            ).title
          : "Workspace",
        area: pageModule
          ? pageModule[0]!.toUpperCase() + pageModule.slice(1)
          : "Workspace",
        path: page.path,
        availability: page.availability,
      };
    },
  );
  const sites = facilities.filter(
    (site) =>
      site.organization === w.organization.id &&
      (account.facilities as readonly string[]).includes(site.id),
  );
  return (
    <PageLayout width="wide">
      <PageHeader title={account.name} />
      {section === "overview" && (
        <FormSection title="Account Information">
          <RecordFieldList
            fields={[
              { key: "name", label: "Account Name", value: account.name },
              { key: "email", label: "Email", value: account.email },
              {
                key: "clinic",
                label: "Current Clinic",
                value: w.facility.name,
              },
              {
                key: "pages",
                label: "Visible Pages In This Clinic",
                value: rows.length,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "clinics" && (
        <FormSection title="Clinic Associations">
          <RecordFieldList
            fields={sites.map((site) => ({
              key: site.id,
              label: site.name,
              value: site.timezone,
            }))}
          />
        </FormSection>
      )}
      {section === "pages" && (
        <FormSection title="Page Visibility">
          <DataTable
            onResetFilters={() => {
              setAreaFilter("all");
              setKindFilter("all");
            }}
            activeFilterCount={
              Number(areaFilter !== "all") + Number(kindFilter !== "all")
            }
            filters={
              <>
                <div className="w-full sm:w-48">
                  <SelectionChip
                    label="Page Area"
                    value={areaFilter}
                    onValueChange={setAreaFilter}
                    options={[
                      { value: "all", label: "All Areas" },
                      ...Array.from(new Set(rows.map((row) => row.area)))
                        .sort()
                        .map((area) => ({ value: area, label: area })),
                    ]}
                  />
                </div>
                <div className="w-full sm:w-56">
                  <SelectionChip
                    label="Page Kind"
                    value={kindFilter}
                    onValueChange={setKindFilter}
                    options={[
                      { value: "all", label: "All Page Kinds" },
                      { value: "direct", label: "Direct Pages" },
                      { value: "record", label: "Record Context Pages" },
                    ]}
                  />
                </div>
              </>
            }
            columns={columns}
            data={rows.filter(
              (row) =>
                (areaFilter === "all" || row.area === areaFilter) &&
                (kindFilter === "all" ||
                  row.path.includes("[") === (kindFilter === "record")),
            )}
            getRowId={(row) => row.key}
            rowLabel={(row) => row.title}
            view={view}
            onViewChange={onViewChange}
            labels={{
              title: "Page",
              context: "Section",
              area: "Area",
              availability: "Page Context",
            }}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
