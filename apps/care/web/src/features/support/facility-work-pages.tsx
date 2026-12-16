"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  facilityWorkFields,
  facilityWorkActivityFields,
  facilityWorkActivityOptions,
  facilityWorkProgress,
  facilityWorkResponsibility,
  latestFacilityWorkActivity,
  type FacilityWorkInput,
  type FacilityWorkActivityInput,
  type FacilityWorkView,
} from "@rikuj/care-contracts/facility-work-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormSection } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SourceAccountHistory } from "../local/source-account-history";
import { StatusBadge } from "@rikuj/ui/chips";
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
import { SourceActivityForm } from "../local/source-activity-form";
import {
  facilityWorkStore,
  facilityWorkFor,
  facilityWorkRepository,
} from "./facility-work-repository";
const href = (id: string) =>
  pageRegistry.build("support.facilityWork", { work: id });
const helper = createColumnHelper<DataTableFeatures, FacilityWorkView>();
export function FacilityWorkList() {
  const context = useLocalActionContext(),
    state = facilityWorkStore.useValue(),
    w = useWorkspace();
  const rows = facilityWorkFor(state, context);
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Work Request",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={href(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor("locationContext", {
      header: "Affected Location",
      enableGrouping: true,
    }),
    helper.accessor(facilityWorkProgress, {
      id: "progress",
      header: "Latest Work Activity",
      enableGrouping: true,
      cell: ({ row, getValue }) => (
        <StatusBadge
          tone={
            latestFacilityWorkActivity(row.original)?.kind ===
            "continuing_problem"
              ? "warning"
              : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
    helper.accessor(facilityWorkResponsibility, {
      id: "responsible",
      header: "Reported Responsibility",
      enableGrouping: true,
    }),
    helper.accessor("sourceTimingText", { header: "Reported Timing" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.facilities",
    ["title", "locationContext", "progress", "responsible", "sourceTimingText"],
    ["locationContext", "progress", "responsible"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.facilities").title}
        actions={
          pageRegistry.isVisible(
            "support.facilityWorkNew",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.facilityWorkNew")}
              >
                <ActionIcon intent="request" />
                New Work Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Work Requests" value={rows.length} labelRows={2} />
        <MetricCard
          label="Continuing Problems Reported"
          value={
            rows.filter(
              (r) =>
                latestFacilityWorkActivity(r)?.kind === "continuing_problem",
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Without Work Activity"
          value={rows.filter((r) => !latestFacilityWorkActivity(r)).length}
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Work Request",
          locationContext: "Affected Location",
          progress: "Latest Work Activity",
          responsible: "Reported Responsibility",
          sourceTimingText: "Reported Timing",
        }}
      />
    </PageLayout>
  );
}
export function FacilityWorkForm() {
  const context = useLocalActionContext(),
    router = useRouter();
  const [values, setValues] = useState<FacilityWorkInput>({
    title: "",
    locationContext: "",
    concern: "",
    requestedTeam: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof FacilityWorkInput>(
    name: K,
    value: FacilityWorkInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.facilityWorkNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.facilityWorkNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = facilityWorkRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Work Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Affected Place And Work">
          <ConfiguredFields
            fields={facilityWorkFields}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(name, value) => changed(name, value)}
          />
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("support.facilities")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Work Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function FacilityWorkDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "request" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = facilityWorkStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const row = facilityWorkFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const pageKey =
    section === "request"
      ? "support.facilityWorkRequest"
      : section === "history"
        ? "support.facilityWorkHistory"
        : section === "activity"
          ? "support.facilityWorkActivity"
          : "support.facilityWork";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Facilities Work Not Found In This Workspace" />
    );
  const initialActivity: FacilityWorkActivityInput = {
    kind: "allocation",
    scopeText: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const clarification = [...row.events]
    .reverse()
    .find((e) => e.kind === "clarification");
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "support.facilityWorkActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.facilityWorkActivity", {
                  work: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Work Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <>
          <FormSection title="Work Information">
            <RecordFieldList
              fields={[
                { key: "title", label: "Work Request", value: row.title },
                {
                  key: "location",
                  label: "Affected Location",
                  value: row.locationContext,
                },
                {
                  key: "activity",
                  label: "Latest Work Activity",
                  value: (
                    <StatusBadge
                      tone={
                        latestFacilityWorkActivity(row)?.kind ===
                        "continuing_problem"
                          ? "warning"
                          : "neutral"
                      }
                    >
                      {facilityWorkProgress(row)}
                    </StatusBadge>
                  ),
                },
                {
                  key: "responsibility",
                  label: "Reported Responsibility",
                  value: facilityWorkResponsibility(row),
                },
                {
                  key: "impact",
                  label: "Original Reported Impact",
                  value: row.impactContext ?? "Not Recorded",
                },
              ]}
            />
          </FormSection>
          {clarification && (
            <FormSection title="Latest Source Clarification">
              <RecordFieldList
                fields={[
                  {
                    key: "text",
                    label: "Clarification",
                    value: clarification.scopeText,
                  },
                  {
                    key: "source",
                    label: "Reported By",
                    value: clarification.sourceName,
                  },
                  {
                    key: "timing",
                    label: "Source Event Timing",
                    value: clarification.sourceTimingText,
                  },
                ]}
              />
            </FormSection>
          )}
        </>
      )}
      {section === "request" && (
        <FormSection title="Original Request">
          <RecordFieldList
            fields={[
              ...facilityWorkFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key] ?? "Not Recorded",
              })),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key],
              })),
              {
                key: "recorded",
                label: "Recorded",
                value: `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === row.recordedBy)?.name ?? "Recording Account Unavailable"}`,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <SourceAccountHistory
          entries={row.events}
          label={(kind) =>
            facilityWorkActivityOptions.find((o) => o.value === kind)?.label ??
            "Source Activity"
          }
          fields={(event) => [
            ...facilityWorkActivityFields.map((f) => ({
              key: f.key,
              label: f.label,
              value: event[f.key] ?? "Not Recorded",
            })),
            ...sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: event[f.key],
            })),
          ]}
        />
      )}
      {section === "activity" && (
        <FormSection title="Record Work Activity">
          <SourceActivityForm
            initialValue={initialActivity}
            eventCount={row.events.length}
            fieldDefinitions={facilityWorkActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            options={facilityWorkActivityOptions}
            documents={[]}
            onSave={(input, expected, key) => {
              const saved = facilityWorkRepository.activity(
                publicId,
                input,
                expected,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("support.facilityWorkHistory", {
                  work: publicId,
                }),
              );
              return saved.events.length;
            }}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
