"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { workforceFieldValue } from "./presentation";
import { useRouter } from "next/navigation";
import {
  assignmentFields,
  type AssignmentInput,
  type AssignmentView,
} from "@rikuj/care-contracts/assignment-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormField, FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { Textarea } from "@rikuj/ui/textarea";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  directoryRepository,
  directoryStore,
} from "../directories/local-repository";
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
import { engagementStore, engagementVersionFor } from "./engagement-repository";
import {
  assignmentStore,
  assignmentsFor,
  assignmentRepository,
} from "./assignment-repository";
const detailHref = (id: string) =>
  pageRegistry.build("people.assignment", { assignment: id });
const engagementHref = (id: string, version: number) =>
  pageRegistry.build("people.engagementVersion", {
    engagement: id,
    version: String(version),
  });
export function RelatedAssignments({
  personId,
  engagementId,
}: {
  personId?: string;
  engagementId?: string;
}) {
  const context = useLocalActionContext(),
    state = assignmentStore.useValue(),
    w = useWorkspace();
  const rows = assignmentsFor(state, context).filter((row) => {
    const version = row.versions.at(-1)!;
    return (
      (!personId || version.personId === personId) &&
      (!engagementId || version.engagementId === engagementId)
    );
  });
  return (
    <FormSection title="Site Responsibilities">
      <div>
        {pageRegistry.isVisible("people.assignmentNew", w.displayContext) && (
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                engagementId
                  ? pageRegistry.build("people.assignmentForEngagement", {
                      engagement: engagementId,
                    })
                  : personId
                    ? pageRegistry.build("people.assignmentForPerson", {
                        person: personId,
                      })
                    : pageRegistry.build("people.assignmentNew")
              }
            >
              Record Site Responsibility
            </WorkspaceLink>
          </Button>
        )}
      </div>
      {rows.length ? (
        <ul className="grid gap-3">
          {rows.map((row) => (
            <li key={row.publicId}>
              <WorkspaceLink
                className="font-medium text-primary hover:underline"
                href={detailHref(row.publicId)}
              >
                {row.versions.at(-1)!.responsibility}
              </WorkspaceLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          No Site Responsibility Recorded
        </p>
      )}
    </FormSection>
  );
}
const helper = createColumnHelper<DataTableFeatures, AssignmentView>();
export function AssignmentList() {
  const context = useLocalActionContext(),
    state = assignmentStore.useValue(),
    w = useWorkspace();
  const rows = assignmentsFor(state, context);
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
    helper.accessor((row) => row.versions.at(-1)!.responsibility, {
      id: "responsibility",
      header: "Responsibility",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.sourceState, {
      id: "state",
      header: "Source-Reported State",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        `${row.versions.at(-1)!.engagementDesignation} · Version ${row.versions.at(-1)!.engagementVersion}`,
      { id: "engagement", header: "Engagement Basis" },
    ),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "people.assignments",
    ["person", "responsibility", "state", "engagement", "version"],
    ["responsibility", "state"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("people.assignments").title}
        actions={
          pageRegistry.isVisible("people.assignmentNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("people.assignmentNew")}>
                <ActionIcon intent="record" />
                Record Site Responsibility
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Site Responsibilities"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Cover Context"
          value={rows.filter((r) => !!r.versions.at(-1)!.coverContext).length}
          labelRows={2}
        />
        <MetricCard
          label="Without Exact Start Date"
          value={rows.filter((r) => !r.versions.at(-1)!.effectiveFrom).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.versions.at(-1)!.personName} · ${row.versions.at(-1)!.responsibility}`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          person: "Person",
          responsibility: "Responsibility",
          state: "Source-Reported State",
          engagement: "Engagement Basis",
          version: "Version",
        }}
      />
    </PageLayout>
  );
}
export function AssignmentForm({
  existing,
  personId,
  engagementId,
}: {
  existing?: AssignmentView;
  personId?: string;
  engagementId?: string;
}) {
  const context = useLocalActionContext(),
    engagements = engagementStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  directoryStore.useValue();
  const requestedEngagement = engagementId
    ? engagements.rows.find((r) => r.publicId === engagementId)
    : undefined;
  const initialBasis = requestedEngagement
    ? engagementVersionFor(requestedEngagement, context)
    : undefined;
  const latest = existing?.versions.at(-1),
    [expectedVersion] = useState(latest?.version ?? 0);
  const [values, setValues] = useState<AssignmentInput>(() => ({
    engagementId: latest?.engagementId ?? (initialBasis ? engagementId! : ""),
    engagementVersion: latest?.engagementVersion ?? initialBasis?.version ?? 0,
    responsibility: latest?.responsibility ?? "",
    serviceContext: latest?.serviceContext,
    locationContext: latest?.locationContext,
    supervisionContext: latest?.supervisionContext,
    coverContext: latest?.coverContext,
    effectiveFrom: latest?.effectiveFrom,
    effectiveThrough: latest?.effectiveThrough,
    periodContext: latest?.periodContext ?? "",
    sourceState: latest?.sourceState ?? "",
    sourceEvidence: latest?.sourceEvidence ?? "",
  }));
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof AssignmentInput>(
    name: K,
    value: AssignmentInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const options = engagements.rows
    .filter(
      (row) =>
        row.organizationId === context.organizationId &&
        (!engagementId || row.publicId === engagementId),
    )
    .flatMap((row) =>
      row.versions
        .filter(
          (version) =>
            !!engagementVersionFor(row, context, version.version) &&
            (!personId || version.personId === personId),
        )
        .map((version) => ({
          value: row.publicId + "@" + version.version,
          label: [
            version.personName,
            `Version ${version.version}`,
            version.designation,
          ].join(" · "),
        })),
    );
  const selected = engagements.rows.find(
      (row) => row.publicId === values.engagementId,
    ),
    basis = selected?.versions.find(
      (version) => version.version === values.engagementVersion,
    );
  const pageKey = existing
    ? "people.assignmentEdit"
    : engagementId
      ? "people.assignmentForEngagement"
      : personId
        ? "people.assignmentForPerson"
        : "people.assignmentNew";
  if (
    (engagementId && !initialBasis) ||
    (personId &&
      !directoryRepository.get("professionals", personId, context)) ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Responsibility Context Not Available In This Workspace" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{
              assignment: existing?.publicId ?? "",
              person: personId ?? "",
              engagement: engagementId ?? "",
            }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = assignmentRepository.save(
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
            setError(validationMessage(e, "Unable To Save Responsibility"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Person And Engagement">
          {existing || engagementId ? (
            <WorkspaceLink
              className="font-medium text-primary hover:underline"
              href={engagementHref(
                values.engagementId,
                values.engagementVersion,
              )}
            >
              {basis?.personName ??
                latest?.personName ??
                "Person Not Available"}{" "}
              · Version {values.engagementVersion}
            </WorkspaceLink>
          ) : (
            <FormSelection
              name="engagement"
              label="Engagement Version"
              value={
                values.engagementId
                  ? values.engagementId + "@" + values.engagementVersion
                  : "none"
              }
              options={[
                { value: "none", label: "Select An Engagement Version" },
                ...options,
              ]}
              onValueChange={(value) => {
                const [id, version] = value.split("@");
                setValues({
                  ...values,
                  engagementId: value === "none" ? "" : id!,
                  engagementVersion: value === "none" ? 0 : Number(version),
                });
                setDirty(true);
                setError("");
                setKey(crypto.randomUUID());
              }}
            />
          )}
          <RecordFieldList
            fields={[
              {
                key: "site",
                label: "Assigned Clinic Or Hospital",
                value: w.facility.name,
              },
            ]}
          />
          {selected &&
            selected.versions.at(-1)?.version !== values.engagementVersion && (
              <p className="text-sm text-warning-foreground">
                A Newer Engagement Version Exists. This Responsibility Keeps The
                Selected Version.
              </p>
            )}
        </FormSection>
        <FormSection title="Responsibility Context">
          <ConfiguredFields
            fields={assignmentFields}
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
                  : engagementId
                    ? pageRegistry.build("people.engagementAssignments", {
                        engagement: engagementId,
                      })
                    : personId
                      ? pageRegistry.build("people.personAssignments", {
                          person: personId,
                        })
                      : pageRegistry.build("people.assignments")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Responsibility</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function AssignmentDetail({
  publicId,
  edit = false,
  version,
  section = "overview",
}: {
  publicId: string;
  edit?: boolean;
  version?: number;
  section?: "overview" | "engagement" | "history";
}) {
  const context = useLocalActionContext(),
    state = assignmentStore.useValue(),
    engagements = engagementStore.useValue(),
    w = useWorkspace();
  const row = assignmentsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  const pageKey = edit
    ? "people.assignmentEdit"
    : version !== undefined
      ? section === "engagement"
        ? "people.assignmentVersionSource"
        : "people.assignmentVersion"
      : section === "engagement"
        ? "people.assignmentSource"
        : section === "history"
          ? "people.assignmentHistory"
          : "people.assignment";
  if (!row || !selected || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Responsibility Not Found In This Workspace" />
    );
  if (edit) return <AssignmentForm key={publicId} existing={row} />;
  const source = engagements.rows.find(
    (r) =>
      r.publicId === selected.engagementId &&
      r.organizationId === row.organizationId,
  );
  const basis = source
    ? engagementVersionFor(source, context, selected.engagementVersion)
    : undefined;
  const recorded = (v: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          version === undefined &&
          pageRegistry.isVisible("people.assignmentEdit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.assignmentEdit", {
                  assignment: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Responsibility
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          version !== undefined ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.assignmentHistory", {
                  assignment: publicId,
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
        <FormSection title="Responsibility Information">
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
                key: "site",
                label: "Assigned Clinic Or Hospital",
                value: w.facility.name,
              },
              ...assignmentFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: workforceFieldValue(f, selected[f.key]),
              })),
              {
                key: "reason",
                label: "Change Reason",
                value: selected.changeReason ?? "Initial Capture",
              },
              { key: "recorded", label: "Recorded", value: recorded(selected) },
            ]}
          />
        </FormSection>
      )}
      {section === "engagement" && (
        <FormSection title="Captured Engagement Basis">
          <RecordFieldList
            fields={[
              {
                key: "person",
                label: "Person At Capture",
                value: selected.personName,
              },
              {
                key: "designation",
                label: "Captured Engagement Designation",
                value: selected.engagementDesignation,
              },
              {
                key: "version",
                label: "Engagement Version",
                value: basis ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={engagementHref(
                      selected.engagementId,
                      selected.engagementVersion,
                    )}
                  >
                    Version {selected.engagementVersion}
                  </WorkspaceLink>
                ) : (
                  `Version ${selected.engagementVersion} · Source Unavailable In This Workspace`
                ),
              },
              {
                key: "review",
                label: "Current Source Context",
                value: !basis
                  ? "Selected Source Unavailable"
                  : source?.versions.at(-1)?.version !==
                      selected.engagementVersion
                    ? "Newer Engagement Version Exists"
                    : "Selected Version Is Current",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Responsibility Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("people.assignmentVersion", {
                    assignment: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.personName} · ${v.responsibility}`,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
