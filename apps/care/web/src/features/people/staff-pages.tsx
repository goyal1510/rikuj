"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { FormSection } from "@rikuj/ui/form-layout";
import { MetricCard } from "@rikuj/ui/dashboard";
import { Button } from "@rikuj/ui/button";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  directoryInput,
  type DirectoryEntry,
} from "@rikuj/care-contracts/directory-view";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useScopedTableView } from "../workspace/use-table-view";
import { WorkspaceLink } from "../workspace/workspace-link";
import {
  directoryRepository,
  directoryStore,
} from "../directories/local-repository";
import { getDirectoryFields } from "../directories/definition";
import { directoryValue } from "../directories/presentation";
import { RelatedWorkforceAttendance } from "./attendance-pages";
import { RelatedAssignments } from "./assignment-pages";
import { PersonEngagements } from "./engagement-pages";
type Professional = Extract<DirectoryEntry, { kind: "professionals" }>;
function useStaff() {
  const context = useLocalActionContext();
  directoryStore.useValue();
  return directoryRepository
    .list("professionals", context)
    .filter((r): r is Professional => r.kind === "professionals");
}
const helper = createColumnHelper<DataTableFeatures, Professional>();
export function StaffList() {
  const rows = useStaff(),
    w = useWorkspace();
  const columns = helper.columns([
    helper.accessor("name", {
      header: "Name",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("people.person", {
            person: row.original.publicId,
          })}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("designation", {
      header: "Directory Designation",
      enableGrouping: true,
    }),
    helper.accessor("serviceScope", {
      header: "Recorded Service Scope",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    helper.accessor("status", {
      header: "Directory State",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge tone={getValue() === "active" ? "success" : "neutral"}>
          {getValue() === "active" ? "Active" : "Inactive"}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "people.staff",
    ["name", "designation", "serviceScope", "status"],
    ["designation", "status"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("people.staff").title}
        actions={
          pageRegistry.isVisible(
            "directory.professionals",
            w.displayContext,
          ) ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("directory.professionals")}
              >
                <ActionIcon intent="open" />
                Manage Directory
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="People" value={rows.length} labelRows={2} />
        <MetricCard
          label="Directory Active"
          value={rows.filter((r) => r.status === "active").length}
          labelRows={2}
        />
        <MetricCard
          label="With Recorded Service Scope"
          value={rows.filter((r) => !!r.serviceScope).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Name",
          designation: "Directory Designation",
          serviceScope: "Recorded Service Scope",
          status: "Directory State",
        }}
      />
    </PageLayout>
  );
}
export function StaffPerson({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?:
    "overview" | "engagements" | "assignments" | "attendance" | "clinics";
}) {
  const w = useWorkspace(),
    person = useStaff().find((r) => r.publicId === publicId);
  const pageKey =
    section === "engagements"
      ? "people.personEngagements"
      : section === "assignments"
        ? "people.personAssignments"
        : section === "attendance"
          ? "people.personAttendance"
          : section === "clinics"
            ? "people.personClinics"
            : "people.person";
  if (!person || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Person Not Found In This Workspace" />;
  const fields = getDirectoryFields("professionals").filter(
    (f) => f.name !== "name",
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={person.publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          pageRegistry.isVisible("directory.detail", w.displayContext) ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("directory.detail", {
                  kind: "professionals",
                  entry: publicId,
                })}
              >
                <ActionIcon intent="open" />
                Open Directory Record
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <FormSection title="Person Information">
          <RecordFieldList
            fields={[
              { key: "name", label: "Name", value: person.name },
              {
                key: "state",
                label: "Directory State",
                value: (
                  <StatusBadge
                    tone={person.status === "active" ? "success" : "neutral"}
                  >
                    {person.status === "active" ? "Active" : "Inactive"}
                  </StatusBadge>
                ),
              },
              ...fields.map((f) => ({
                key: f.name,
                label: f.label,
                value: directoryValue(directoryInput(person), f.name),
              })),
            ]}
          />
        </FormSection>
      )}
      {section === "engagements" && <PersonEngagements personId={publicId} />}
      {section === "assignments" && <RelatedAssignments personId={publicId} />}
      {section === "attendance" && (
        <RelatedWorkforceAttendance personId={publicId} />
      )}
      {section === "clinics" && (
        <FormSection title="Related Clinics And Hospitals">
          <ul className="grid gap-2 text-sm">
            {person.facilityIds
              .filter((id) =>
                w.availableFacilities.some((site) => site.id === id),
              )
              .map((id) => (
                <li key={id}>
                  {w.availableFacilities.find((site) => site.id === id)?.name ??
                    "Clinic Reference Unavailable"}
                </li>
              ))}
          </ul>
        </FormSection>
      )}
    </PageLayout>
  );
}
