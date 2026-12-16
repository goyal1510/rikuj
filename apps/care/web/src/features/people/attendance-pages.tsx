"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { workforceFieldValue } from "./presentation";
import { useRouter } from "next/navigation";
import {
  workforceAttendanceFields,
  workforceAttendanceOptions,
  workforceAttendanceLabel,
  type WorkforceAttendanceInput,
  type WorkforceAttendanceView,
} from "@rikuj/care-contracts/workforce-attendance-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormField, FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { Textarea } from "@rikuj/ui/textarea";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { directoryStore } from "../directories/local-repository";
import { assignmentStore, assignmentsFor } from "./assignment-repository";
import {
  workforceAttendanceStore,
  workforceAttendanceFor,
  workforceAttendanceRepository,
} from "./attendance-repository";
const detailHref = (id: string) =>
  pageRegistry.build("people.attendanceDetail", { attendance: id });
export function RelatedWorkforceAttendance({ personId }: { personId: string }) {
  const context = useLocalActionContext(),
    state = workforceAttendanceStore.useValue(),
    w = useWorkspace();
  const rows = workforceAttendanceFor(state, context).filter(
    (row) => row.versions.at(-1)?.personId === personId,
  );
  return (
    <FormSection title="Attendance Sources">
      {pageRegistry.isVisible(
        "people.attendanceForPerson",
        w.displayContext,
      ) && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("people.attendanceForPerson", {
                person: personId,
              })}
            >
              Record Attendance Source
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {rows.length ? (
        <ul className="grid gap-3">
          {rows.map((row) => (
            <li key={row.publicId}>
              <WorkspaceLink
                className="font-medium text-primary hover:underline"
                href={detailHref(row.publicId)}
              >
                {" "}
                {workforceAttendanceLabel(row.versions.at(-1)!.kind)}
              </WorkspaceLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          No Attendance Source Recorded
        </p>
      )}
    </FormSection>
  );
}
const helper = createColumnHelper<DataTableFeatures, WorkforceAttendanceView>();
export function WorkforceAttendanceList() {
  const context = useLocalActionContext(),
    state = workforceAttendanceStore.useValue(),
    w = useWorkspace();
  const rows = workforceAttendanceFor(state, context);
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.personName, {
      id: "person",
      header: "Person",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={detailHref(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => workforceAttendanceLabel(row.versions.at(-1)!.kind),
      { id: "kind", header: "Record Meaning", enableGrouping: true },
    ),
    helper.accessor((row) => row.versions.at(-1)!.activityDate ?? "", {
      id: "date",
      header: "Activity Date",
      cell: ({ getValue }) => workforceFieldValue({ mode: "date" }, getValue()),
    }),
    helper.accessor((row) => row.versions.at(-1)!.sourceTimingText, {
      id: "timing",
      header: "Source Timing",
    }),
    helper.accessor((row) => row.versions.at(-1)!.sourceName, {
      id: "source",
      header: "Reported By",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "people.attendance",
    ["person", "kind", "date", "timing", "source"],
    ["kind", "source"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("people.attendance").title}
        actions={
          pageRegistry.isVisible("people.attendanceNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("people.attendanceNew")}>
                <ActionIcon intent="record" />
                Record Attendance Source
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Attendance Sources"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="Return Declarations"
          value={
            rows.filter((r) => r.versions.at(-1)!.kind === "return_declaration")
              .length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Exact Activity Date"
          value={rows.filter((r) => !r.versions.at(-1)!.activityDate).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.versions.at(-1)!.personName} · ${workforceAttendanceLabel(row.versions.at(-1)!.kind)}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          person: "Person",
          kind: "Record Meaning",
          date: "Activity Date",
          timing: "Source Timing",
          source: "Reported By",
        }}
      />
    </PageLayout>
  );
}
export function WorkforceAttendanceForm({
  existing,
  personId,
}: {
  existing?: WorkforceAttendanceView;
  personId?: string;
}) {
  const context = useLocalActionContext(),
    directory = directoryStore.useValue(),
    assignments = assignmentStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const initialPerson = personId
    ? directory.entries.find(
        (r) =>
          r.kind === "professionals" &&
          r.publicId === personId &&
          r.organizationId === context.organizationId &&
          r.facilityIds.includes(context.facilityId),
      )
    : undefined;
  const latest = existing?.versions.at(-1),
    [expectedVersion] = useState(latest?.version ?? 0);
  const [values, setValues] = useState<WorkforceAttendanceInput>(() => ({
    personId: latest?.personId ?? initialPerson?.publicId ?? "",
    personRevision: latest?.personRevision ?? initialPerson?.revision ?? 0,
    assignmentId: latest?.assignmentId,
    assignmentVersion: latest?.assignmentVersion,
    kind: latest?.kind ?? "presence",
    activityDate: latest?.activityDate,
    workContext: latest?.workContext ?? "",
    sourceReference: latest?.sourceReference,
    referenceIssuer: latest?.referenceIssuer,
    sourceName: latest?.sourceName ?? "",
    sourceTimingText: latest?.sourceTimingText ?? "",
    evidence: latest?.evidence ?? "",
  }));
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof WorkforceAttendanceInput>(
    name: K,
    value: WorkforceAttendanceInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const people = directory.entries.filter(
    (row) =>
      row.kind === "professionals" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const person = people.find((row) => row.publicId === values.personId);
  const options = assignmentsFor(assignments, context).flatMap((row) =>
    row.versions
      .filter((version) => version.personId === values.personId)
      .map((version) => ({
        value: row.publicId + "@" + version.version,
        label: (
          " · V" +
          version.version +
          " · " +
          version.responsibility
        ).replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
      })),
  );
  const pageKey = existing
    ? "people.attendanceEdit"
    : personId
      ? "people.attendanceForPerson"
      : "people.attendanceNew";
  if (
    (personId && !initialPerson) ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Attendance Context Not Available In This Workspace" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{
              attendance: existing?.publicId ?? "",
              person: personId ?? "",
            }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = workforceAttendanceRepository.save(
              values,
              context,
              key,
              existing
                ? { id: existing.publicId, expectedVersion, reason }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(detailHref(row.publicId));
          } catch (e) {
            setError(
              validationMessage(e, "Unable To Record Attendance Source"),
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Person And Source Context">
          {existing || personId ? (
            <RecordFieldList
              fields={[
                {
                  key: "person",
                  label: "Person At Capture",
                  value: `${latest?.personName ?? initialPerson?.name ?? "Person Not Available"} · Directory Revision ${values.personRevision}`,
                },
              ]}
            />
          ) : (
            <FormSelection
              name="person"
              label="Person"
              value={values.personId || "none"}
              options={[
                { value: "none", label: "Select A Person" },
                ...people.map((row) => ({
                  value: row.publicId,
                  label: row.name,
                })),
              ]}
              onValueChange={(value) => {
                const selected = people.find((row) => row.publicId === value);
                setValues({
                  ...values,
                  personId: selected?.publicId ?? "",
                  personRevision: selected?.revision ?? 0,
                  assignmentId: undefined,
                  assignmentVersion: undefined,
                });
                setDirty(true);
                setError("");
                setKey(crypto.randomUUID());
              }}
            />
          )}
          {existing && person && person.revision !== values.personRevision && (
            <div className="grid gap-3">
              <p className="text-sm text-muted-foreground">
                The Person Directory Has Changed Since This Capture.
              </p>
              <Button
                type="button"
                variant="outline"
                onClick={() => changed("personRevision", person.revision)}
              >
                Use Current Person Revision
              </Button>
            </div>
          )}
          <FormSelection
            name="assignment"
            label="Related Site Responsibility Version"
            value={
              values.assignmentId
                ? values.assignmentId + "@" + values.assignmentVersion
                : "none"
            }
            options={[
              { value: "none", label: "No Local Responsibility Link" },
              ...options,
            ]}
            onValueChange={(value) => {
              const [id, version] = value.split("@");
              setValues({
                ...values,
                assignmentId: value === "none" ? undefined : id,
                assignmentVersion:
                  value === "none" ? undefined : Number(version),
              });
              setDirty(true);
              setError("");
              setKey(crypto.randomUUID());
            }}
          />
          <FormSelection
            name="kind"
            label="Record Meaning"
            value={values.kind}
            options={workforceAttendanceOptions}
            onValueChange={(value) =>
              changed("kind", value as WorkforceAttendanceInput["kind"])
            }
          />
        </FormSection>
        <FormSection title="Reported Activity">
          <ConfiguredFields
            fields={workforceAttendanceFields}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
          {existing && (
            <FormField name="reason" label="Change Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    setDirty(true);
                    setError("");
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                existing
                  ? detailHref(existing.publicId)
                  : personId
                    ? pageRegistry.build("people.personAttendance", {
                        person: personId,
                      })
                    : pageRegistry.build("people.attendance")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Attendance Source</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function WorkforceAttendanceDetail({
  publicId,
  edit = false,
  version,
  section = "overview",
}: {
  publicId: string;
  edit?: boolean;
  version?: number;
  section?: "overview" | "assignment" | "evidence" | "history";
}) {
  const context = useLocalActionContext(),
    state = workforceAttendanceStore.useValue(),
    assignments = assignmentStore.useValue(),
    w = useWorkspace();
  const row = workforceAttendanceFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  const pageKey = edit
    ? "people.attendanceEdit"
    : version !== undefined
      ? section === "assignment"
        ? "people.attendanceVersionAssignment"
        : section === "evidence"
          ? "people.attendanceVersionEvidence"
          : "people.attendanceVersion"
      : section === "assignment"
        ? "people.attendanceAssignment"
        : section === "evidence"
          ? "people.attendanceEvidence"
          : section === "history"
            ? "people.attendanceHistory"
            : "people.attendanceDetail";
  if (!row || !selected || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Attendance Source Not Found In This Workspace" />
    );
  if (edit) return <WorkforceAttendanceForm key={publicId} existing={row} />;
  const assignment = assignmentsFor(assignments, context).find(
    (r) => r.publicId === selected.assignmentId,
  );
  const basis = assignment?.versions.find(
    (v) =>
      v.version === selected.assignmentVersion &&
      v.personId === selected.personId,
  );
  const recorded = (v: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          version === undefined &&
          pageRegistry.isVisible("people.attendanceEdit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.attendanceEdit", {
                  attendance: publicId,
                })}
              >
                <ActionIcon intent="correction" />
                Correct Source Record
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          version !== undefined ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.attendanceHistory", {
                  attendance: publicId,
                })}
              >
                <ActionIcon intent="history" />
                Open Version History
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      {section === "overview" && (
        <FormSection title="Attendance Source Information">
          <RecordFieldList
            fields={[
              {
                key: "person",
                label: "Person At Capture",
                value: (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("people.person", {
                      person: selected.personId,
                    })}
                  >
                    {selected.personName}
                  </WorkspaceLink>
                ),
              },
              { key: "version", label: "Version", value: selected.version },
              {
                key: "meaning",
                label: "Record Meaning",
                value: workforceAttendanceLabel(selected.kind),
              },
              ...workforceAttendanceFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: workforceFieldValue(f, selected[f.key]),
              })),
              { key: "recorded", label: "Recorded", value: recorded(selected) },
              {
                key: "reason",
                label: "Change Reason",
                value: selected.changeReason ?? "Initial Capture",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "evidence" && (
        <FormSection title="Reported Source Evidence">
          <RecordFieldList
            fields={sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: selected[f.key],
            }))}
          />
        </FormSection>
      )}
      {section === "assignment" && (
        <FormSection title="Captured Responsibility Source">
          <RecordFieldList
            fields={[
              {
                key: "responsibility",
                label: "Responsibility At Capture",
                value:
                  selected.assignmentResponsibility ??
                  "No Local Responsibility Link",
              },
              {
                key: "version",
                label: "Responsibility Version",
                value: !selected.assignmentId ? (
                  "Not Linked"
                ) : basis ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("people.assignmentVersion", {
                      assignment: selected.assignmentId,
                      version: String(selected.assignmentVersion),
                    })}
                  >
                    {selected.assignmentResponsibility ?? basis.responsibility}{" "}
                    · Version {selected.assignmentVersion}
                  </WorkspaceLink>
                ) : (
                  `Version ${selected.assignmentVersion} · Source Unavailable In This Workspace`
                ),
              },
              {
                key: "review",
                label: "Current Source Context",
                value: !selected.assignmentId
                  ? "Not Linked"
                  : !basis
                    ? "Selected Source Unavailable"
                    : assignment?.versions.at(-1)?.version !==
                        selected.assignmentVersion
                      ? "Newer Responsibility Version Exists"
                      : "Selected Version Is Current",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Attendance Source Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("people.attendanceVersion", {
                    attendance: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.personName} · ${workforceAttendanceLabel(v.kind)}`,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
