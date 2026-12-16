"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { Filter, Plus } from "lucide-react";
import { formatCivilDate } from "@rikuj/values/civil-date";
import {
  patientDisplayName,
  patientFields,
} from "@rikuj/care-contracts/patient-view";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { UiIcon } from "@rikuj/ui/icon";
import { SelectionChip, StatusBadge, FilterChip } from "@rikuj/ui/chips";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@rikuj/ui/sheet";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import {
  patientStore,
  registrationStatuses,
  type PatientView,
} from "./local-repository";
import { pageRegistry } from "../../config/navigation";

const columnIds = [
  "publicId",
  "recordedName",
  "sourceGenderText",
  "dateOfBirth",
  "contactPhone",
  "registrationStatus",
];
const labels = {
  publicId: "Reference",
  recordedName: patientFields.name.recorded.label,
  sourceGenderText: patientFields.gender.label,
  dateOfBirth: patientFields.birth.date.label,
  contactPhone: patientFields.contact.phone.label,
  registrationStatus: patientFields.status.label,
};
const helper = createColumnHelper<DataTableFeatures, PatientView>();
const name = (patient: PatientView) => patientDisplayName(patient);
const id = (patient: PatientView) => patient.publicId;
const columns = helper.columns([
  helper.accessor("publicId", { header: "Reference", enableHiding: true }),
  helper.accessor(patientDisplayName, {
    id: "recordedName",
    header: labels.recordedName,
    enableHiding: false,
    cell: ({ row }) => (
      <Link
        className="font-medium hover:underline"
        href={pageRegistry.build("patient.detail", {
          patient: row.original.publicId,
        })}
      >
        {name(row.original)}
      </Link>
    ),
  }),
  helper.accessor((row) => row.sourceGenderText ?? "Not Recorded", {
    id: "sourceGenderText",
    header: labels.sourceGenderText,
    enableGrouping: true,
  }),
  helper.accessor((row) => row.dateOfBirth ?? "Not Recorded", {
    id: "dateOfBirth",
    header: labels.dateOfBirth,
    cell: ({ row }) =>
      row.original.dateOfBirth
        ? formatCivilDate(row.original.dateOfBirth)
        : "Not Recorded",
  }),
  helper.accessor((row) => row.contactPhone ?? "Not Recorded", {
    id: "contactPhone",
    header: labels.contactPhone,
  }),
  helper.accessor("registrationStatus", {
    header: labels.registrationStatus,
    enableGrouping: true,
    cell: ({ row }) => {
      const status = registrationStatuses.find(
        (item) => item.value === row.original.registrationStatus,
      );
      return (
        <StatusBadge tone={status?.tone ?? "neutral"}>
          {status?.label ?? row.original.registrationStatus}
        </StatusBadge>
      );
    },
  }),
]);

export function PatientDirectory() {
  const workspace = useWorkspace();
  const data = patientStore.useValue();
  const [status, setStatus] = useState("all");
  const [gender, setGender] = useState("all");
  const { view, onViewChange } = useScopedTableView("patient.list", columnIds, [
    "sourceGenderText",
    "registrationStatus",
  ]);
  const scopedPatients = useMemo(
    () =>
      data.patients.filter(
        (patient) =>
          patient.organizationId === workspace.organization.id &&
          patient.facilityIds.includes(workspace.facility.id),
      ),
    [data.patients, workspace.organization.id, workspace.facility.id],
  );
  const rows = useMemo(
    () =>
      scopedPatients.filter(
        (patient) =>
          (status === "all" || patient.registrationStatus === status) &&
          (gender === "all" || patient.sourceGenderText === gender),
      ),
    [scopedPatients, status, gender],
  );
  return (
    <Sheet>
      <PageLayout width="full">
        <PageHeader
          title={pageRegistry.get("patient.list").title}
          actions={
            workspace.displayContext.capabilities.has(
              "care.registration.create",
            ) ? (
              <Button asChild>
                <Link href={pageRegistry.build("patient.new")}>
                  <UiIcon icon={Plus} />
                  Register Patient
                </Link>
              </Button>
            ) : undefined
          }
        />
        <div
          className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          aria-label="Patient Summary"
        >
          <MetricCard
            label="Total Patients"
            value={scopedPatients.length}
            selected={status === "all" && gender === "all"}
            onSelect={() => {
              setStatus("all");
              setGender("all");
            }}
          />
          {registrationStatuses.map((item) => (
            <MetricCard
              key={item.value}
              label={item.label}
              value={
                scopedPatients.filter(
                  (patient) => patient.registrationStatus === item.value,
                ).length
              }
              selected={status === item.value && gender === "all"}
              onSelect={() => {
                setStatus(item.value);
                setGender("all");
              }}
            />
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          {status !== "all" && (
            <FilterChip
              label={
                registrationStatuses.find((item) => item.value === status)
                  ?.label ?? status
              }
              onRemove={() => setStatus("all")}
            />
          )}
          {gender !== "all" && (
            <FilterChip label={gender} onRemove={() => setGender("all")} />
          )}
        </div>
        <DataTable
          key={`${workspace.scopeKey}/${status}/${gender}`}
          columns={columns}
          data={rows}
          getRowId={id}
          rowLabel={name}
          formatGroup={(column, value) =>
            column === "registrationStatus"
              ? (registrationStatuses.find((item) => item.value === value)
                  ?.label ?? String(value))
              : String(value)
          }
          labels={labels}
          view={view}
          onViewChange={onViewChange}
          filters={
            <SheetTrigger asChild>
              <Button variant="outline">
                <UiIcon icon={Filter} />
                Filters
              </Button>
            </SheetTrigger>
          }
        />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
          </SheetHeader>
          <div className="grid gap-5 p-4">
            <div className="grid gap-2">
              <span className="text-sm font-medium">Status</span>
              <SelectionChip
                label="Registration Status"
                value={status}
                options={[
                  { value: "all", label: "All Statuses" },
                  ...registrationStatuses,
                ]}
                onValueChange={setStatus}
              />
            </div>
            <div className="grid gap-2">
              <span className="text-sm font-medium">Gender</span>
              <SelectionChip
                label="Patient Gender"
                value={gender}
                options={[
                  { value: "all", label: "All Values" },
                  ...["Female", "Male", "Other"].map((value) => ({
                    value,
                    label: value,
                  })),
                ]}
                onValueChange={setGender}
              />
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setStatus("all");
                setGender("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        </SheetContent>
      </PageLayout>
    </Sheet>
  );
}
