"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { workforceFieldValue } from "./presentation";
import { useRouter } from "next/navigation";
import {
  engagementFields,
  type EngagementInput,
  type EngagementView,
} from "@rikuj/care-contracts/engagement-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormField, FormSection } from "@rikuj/ui/form-layout";
import { FormMultiSelection } from "@rikuj/ui/form-selection";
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
import {
  engagementStore,
  engagementsFor,
  engagementVersionFor,
  engagementRepository,
} from "./engagement-repository";
import { RelatedAssignments } from "./assignment-pages";
const detailHref = (id: string) =>
  pageRegistry.build("people.engagement", { engagement: id });
export function PersonEngagements({ personId }: { personId: string }) {
  const context = useLocalActionContext(),
    state = engagementStore.useValue(),
    w = useWorkspace();
  const rows = engagementsFor(state, context).filter(
    (row) => row.versions.at(-1)?.personId === personId,
  );
  return (
    <FormSection title="Work Engagements">
      <div>
        {pageRegistry.isVisible("people.engagementNew", w.displayContext) && (
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("people.engagementNew", {
                person: personId,
              })}
            >
              Record Engagement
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
                {row.versions.at(-1)!.relationship}
              </WorkspaceLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">No Engagement Recorded</p>
      )}
    </FormSection>
  );
}
const helper = createColumnHelper<DataTableFeatures, EngagementView>();
export function EngagementList() {
  const context = useLocalActionContext(),
    state = engagementStore.useValue();
  const rows = engagementsFor(state, context);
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
    helper.accessor((row) => row.versions.at(-1)!.relationship, {
      id: "relationship",
      header: "Work Relationship",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.engagingParty, {
      id: "party",
      header: "Engaging Organisation Or Person",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.designation, {
      id: "designation",
      header: "Designation",
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "people.engagements",
    ["person", "relationship", "party", "designation", "version"],
    ["relationship", "party"],
  );
  return (
    <PageLayout width="full">
      <PageHeader title={pageRegistry.get("people.engagements").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Engagements" value={rows.length} labelRows={2} />
        <MetricCard
          label="Across Multiple Clinics"
          value={
            rows.filter((r) => r.versions.at(-1)!.facilityIds.length > 1).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Exact Start Date"
          value={rows.filter((r) => !r.versions.at(-1)!.effectiveFrom).length}
          labelRows={2}
        />
      </div>
      <DataTable
        labels={{
          person: "Person",
          relationship: "Work Relationship",
          party: "Engaging Organisation Or Person",
          designation: "Designation",
          version: "Version",
        }}
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          `${row.versions.at(-1)!.personName} · ${row.versions.at(-1)!.relationship}`
        }
        view={view}
        onViewChange={onViewChange}
      />
    </PageLayout>
  );
}
export function EngagementForm({
  personId,
  existing,
}: {
  personId: string;
  existing?: EngagementView;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    directory = directoryStore.useValue();
  const person = directory.entries.find(
    (row) =>
      row.kind === "professionals" &&
      row.publicId === personId &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const latest = existing?.versions.at(-1);
  const [expectedVersion] = useState(latest?.version ?? 0);
  const [values, setValues] = useState<EngagementInput>(() => ({
    personId,
    personRevision: person?.revision ?? 0,
    facilityIds: latest?.facilityIds ?? [context.facilityId],
    relationship: latest?.relationship ?? "",
    engagingParty: latest?.engagingParty ?? "",
    designation: latest?.designation ?? "",
    employerContext: latest?.employerContext,
    sourceReference: latest?.sourceReference,
    sourceIssuer: latest?.sourceIssuer,
    effectiveFrom: latest?.effectiveFrom,
    effectiveThrough: latest?.effectiveThrough,
    periodContext: latest?.periodContext ?? "",
    sourceEvidence: latest?.sourceEvidence ?? "",
  }));
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof EngagementInput>(
    name: K,
    value: EngagementInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  if (!person)
    return <UnavailablePage title="Person Not Found In This Workspace" />;
  const pageKey = existing ? "people.engagementEdit" : "people.engagementNew";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{
              person: personId,
              engagement: existing?.publicId ?? "",
            }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = engagementRepository.save(
              values,
              context,
              key,
              existing
                ? {
                    id: existing.publicId,
                    expectedVersion,
                    reason,
                  }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(detailHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Engagement"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title={person.name}>
          <RecordFieldList
            fields={[
              {
                key: "person",
                label: "Person",
                value: person.name,
              },
              {
                key: "revision",
                label: "Directory Revision",
                value: values.personRevision,
              },
            ]}
          />
          <FormMultiSelection
            name="facilityIds"
            label="Related Clinics And Hospitals"
            values={values.facilityIds}
            options={w.availableFacilities
              .filter((site) => person.facilityIds.includes(site.id))
              .map((site) => ({ value: site.id, label: site.name }))}
            onValuesChange={(value) => changed("facilityIds", value)}
          />
        </FormSection>
        <FormSection title="Engagement Context">
          <ConfiguredFields
            fields={engagementFields}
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
                  : pageRegistry.build("people.person", { person: personId })
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Engagement</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function EngagementDetail({
  publicId,
  edit = false,
  section = "overview",
  version,
}: {
  publicId: string;
  edit?: boolean;
  section?: "overview" | "assignments" | "history";
  version?: number;
}) {
  const context = useLocalActionContext(),
    state = engagementStore.useValue(),
    w = useWorkspace();
  const row = engagementsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected = row
    ? engagementVersionFor(row, context, version)
    : undefined;
  const pageKey = edit
    ? "people.engagementEdit"
    : version !== undefined
      ? "people.engagementVersion"
      : section === "assignments"
        ? "people.engagementAssignments"
        : section === "history"
          ? "people.engagementHistory"
          : "people.engagement";
  if (!row || !selected || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Engagement Not Found In This Workspace" />;
  if (edit)
    return (
      <EngagementForm
        key={row.publicId}
        personId={selected.personId}
        existing={row}
      />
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
          pageRegistry.isVisible("people.engagementEdit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.engagementEdit", {
                  engagement: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Engagement
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("people.engagementHistory", {
                    engagement: publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Open Version History
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible(
              "people.payrollForEngagement",
              w.displayContext,
            ) &&
              version === undefined && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("people.payrollForEngagement", {
                      engagement: publicId,
                    })}
                  >
                    <ActionIcon intent="create" />
                    New Payroll Work
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Engagement Information">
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
                      {selected.personName} · Directory Revision{" "}
                      {selected.personRevision}
                    </WorkspaceLink>
                  ),
                },
                { key: "version", label: "Version", value: selected.version },
                ...engagementFields.map((f) => ({
                  key: f.key,
                  label: f.label,
                  value: workforceFieldValue(f, selected[f.key]),
                })),
                {
                  key: "sites",
                  label: "Related Clinics And Hospitals",
                  value: selected.facilityIds
                    .map(
                      (id) =>
                        w.availableFacilities.find((site) => site.id === id)
                          ?.name ?? "Clinic Reference Unavailable",
                    )
                    .join(" · "),
                },
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recorded(selected),
                },
                {
                  key: "reason",
                  label: "Change Reason",
                  value: selected.changeReason ?? "Initial Capture",
                },
              ]}
            />
          </FormSection>
        </>
      )}
      {section === "assignments" && (
        <RelatedAssignments engagementId={publicId} />
      )}
      {section === "history" && (
        <FormSection title="Engagement Versions">
          <RecordVersionList
            entries={[...row.versions]
              .reverse()
              .filter((v) => !!engagementVersionFor(row, context, v.version))
              .map((v) => ({
                key: String(v.version),
                link: (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("people.engagementVersion", {
                      engagement: publicId,
                      version: String(v.version),
                    })}
                  >
                    Version {v.version}
                  </WorkspaceLink>
                ),
                description: `${v.personName} · ${v.relationship}`,
                recorded: recorded(v),
                reason: v.changeReason ?? "Initial Capture",
              }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
