"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  patientDisplayName,
  patientInScope,
  patientRecordsInScope,
} from "@rikuj/care-contracts/patient-view";
import {
  dietaryFields,
  dietaryActivityFields,
  dietaryActivityOptions,
  dietaryInstructionSources,
  dietaryActivityReview,
  dietaryAcknowledgements,
  type DietaryInput,
  type DietaryActivityInput,
  type DietaryView,
} from "@rikuj/care-contracts/dietary-view";
import {
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SourceAccountHistory } from "../local/source-account-history";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { inLocalScope } from "../local/action-context";
import { patientStore, patientRepository } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import {
  dietaryStore,
  dietaryFor,
  dietaryRepository,
} from "./dietary-repository";
const href = (id: string) =>
  pageRegistry.build("support.dietaryRequest", { request: id });
const activityLabel = (kind: DietaryActivityInput["kind"]) =>
  dietaryActivityOptions.find((option) => option.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, DietaryView>();
export function DietaryList() {
  const context = useLocalActionContext(),
    state = dietaryStore.useValue(),
    patients = patientStore.useValue(),
    w = useWorkspace();
  const rows = patientRecordsInScope(
    dietaryFor(state, context),
    patients.patients,
    context,
    true,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Meal Service Request",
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
    helper.accessor(
      (row) => {
        const patient = patientInScope(
          patients.patients,
          row.patientId,
          context,
        );
        return patient ? patientDisplayName(patient) : row.beneficiaryContext;
      },
      {
        id: "recipient",
        header: "Recipient Or Group",
      },
    ),
    helper.accessor("mealContext", {
      header: "Meal Occasion",
      enableGrouping: true,
    }),
    helper.accessor("destinationContext", {
      header: "Receiving Place",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        row.events.at(-1)
          ? activityLabel(row.events.at(-1)!.kind)
          : "Request Recorded",
      {
        id: "activity",
        header: "Latest Recorded Activity",
        enableGrouping: true,
      },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.dietary",
    ["title", "recipient", "mealContext", "destinationContext", "activity"],
    ["mealContext", "destinationContext", "activity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.dietary").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.dietary" />}
        actions={
          pageRegistry.isVisible("support.dietaryNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("support.dietaryNew")}>
                <ActionIcon intent="request" />
                New Dietary Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard
          label="Dietary Requests"
          value={rows.length}
          labelRows={2}
        />
        <MetricCard
          label="With Unacknowledged Changes"
          value={
            rows.filter((r) =>
              r.events.some(
                (e) =>
                  ["instruction_change", "cancellation"].includes(e.kind) &&
                  !dietaryAcknowledgements(r, e.publicId).length,
              ),
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="With Service Review Gaps"
          value={
            rows.filter((r) =>
              r.events.some((e) => dietaryActivityReview(r, e).length > 0),
            ).length
          }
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
          title: "Meal Service Request",
          recipient: "Recipient Or Group",
          mealContext: "Meal Occasion",
          destinationContext: "Receiving Place",
          activity: "Latest Recorded Activity",
        }}
      />
    </PageLayout>
  );
}
export function DietaryForm() {
  const context = useLocalActionContext(),
    router = useRouter(),
    w = useWorkspace();
  patientStore.useValue();
  const hospital = hospitalStore.useValue();
  const [values, setValues] = useState<DietaryInput>({
      title: "",
      beneficiaryContext: "",
      instructionContext: "",
      mealContext: "",
      destinationContext: "",
      requestedTeam: "",
      quantityContext: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: DietaryInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.dietaryNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.dietaryNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = dietaryRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Dietary Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Intended Recipient And Source Instruction">
          <FormSelection
            name="patient"
            label="Patient Association"
            value={values.patientId ?? "none"}
            options={[
              { value: "none", label: "Individual Patient Not Linked" },
              ...patientRepository.list(context).map((patient) => ({
                value: patient.publicId,
                label: patientDisplayName(patient),
              })),
            ]}
            onValueChange={(id) =>
              changed({
                ...values,
                patientId: id === "none" ? undefined : id,
                stayId: undefined,
              })
            }
          />
          {values.patientId && (
            <FormSelection
              name="stay"
              label="Hospital Stay Association"
              value={values.stayId ?? "none"}
              options={[
                { value: "none", label: "Hospital Stay Not Linked" },
                ...hospital.cases
                  .filter(
                    (row) =>
                      row.patientId === values.patientId &&
                      inLocalScope(row, context),
                  )
                  .map((row) => ({
                    value: row.publicId,
                    label: row.admission
                      ? formatRecordedLabel(
                          "Hospital Stay",
                          row.admission.at,
                          w.facility.timezone,
                        )
                      : "Hospital Stay — Admission Not Recorded",
                  })),
              ]}
              onValueChange={(id) =>
                changed({ ...values, stayId: id === "none" ? undefined : id })
              }
            />
          )}
          <ConfiguredFields
            fields={dietaryFields}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("support.dietary")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Dietary Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function DietaryDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "original" | "instructions" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = dietaryStore.useValue(),
    patients = patientStore.useValue(),
    stays = hospitalStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const row = dietaryFor(state, context).find((r) => r.publicId === publicId),
    patient = patientInScope(patients.patients, row?.patientId, context);
  const pageKey =
    section === "original"
      ? "support.dietaryOriginal"
      : section === "instructions"
        ? "support.dietaryInstructions"
        : section === "history"
          ? "support.dietaryHistory"
          : section === "activity"
            ? "support.dietaryActivity"
            : "support.dietaryRequest";
  if (
    !row ||
    (row.patientId && !patient) ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Dietary Request Not Found In This Workspace" />
    );
  const stay = stays.cases.find(
    (r) =>
      r.publicId === row.stayId &&
      r.patientId === row.patientId &&
      inLocalScope(r, context),
  );
  const entryLabel = (id: string) =>
    sourceEvidenceEntryLabel(
      row.events,
      id,
      (e) => activityLabel(e.kind),
      w.facility.timezone,
    ) ?? "Earlier Account Unavailable";
  const instructionLabel = (id: string) =>
    id === row.publicId
      ? "Original Instruction"
      : row.events.some(
            (e) => e.publicId === id && e.kind === "instruction_change",
          )
        ? entryLabel(id)
        : "Instruction Source Unavailable";
  const changes = row.events.filter(
    (e) => e.kind === "instruction_change" || e.kind === "cancellation",
  );
  const initial: DietaryActivityInput = {
    kind: "dispatch",
    instructionBasis: row.publicId,
    scopeText: "",
    responsibleContext: "",
    quantityContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const recorded = (e: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(e.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === e.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "support.dietaryActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.dietaryActivity", {
                  request: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Service Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <FormSection title="Dietary Request Information">
          <RecordFieldList
            fields={[
              { key: "title", label: "Meal Service Request", value: row.title },
              {
                key: "recipient",
                label: "Recipient Or Group As Reported",
                value: row.beneficiaryContext,
              },
              ...(patient
                ? [
                    {
                      key: "patient",
                      label: "Linked Patient",
                      value: (
                        <WorkspaceLink
                          className="text-primary hover:underline"
                          href={pageRegistry.build("patient.detail", {
                            patient: patient.publicId,
                          })}
                        >
                          {patientDisplayName(patient)}
                        </WorkspaceLink>
                      ),
                    },
                  ]
                : []),
              ...(row.stayId
                ? [
                    {
                      key: "stay",
                      label: "Linked Hospital Stay",
                      value: stay ? (
                        <WorkspaceLink
                          className="text-primary hover:underline"
                          href={pageRegistry.build("hospital.detail", {
                            stay: stay.publicId,
                          })}
                        >
                          Open Linked Hospital Stay
                        </WorkspaceLink>
                      ) : (
                        "Stay Source Unavailable In This Workspace"
                      ),
                    },
                  ]
                : []),
              { key: "meal", label: "Meal Occasion", value: row.mealContext },
              {
                key: "destination",
                label: "Original Requested Receiving Place",
                value: row.destinationContext,
              },
              {
                key: "activity",
                label: "Latest Recorded Activity",
                value: row.events.length
                  ? activityLabel(row.events.at(-1)!.kind)
                  : "Request Recorded",
              },
              {
                key: "changes",
                label: "Changes Without Acknowledgement",
                value: String(
                  changes.filter(
                    (e) => !dietaryAcknowledgements(row, e.publicId).length,
                  ).length,
                ),
              },
            ]}
          />
        </FormSection>
      )}
      {section === "original" && (
        <FormSection title="Original Request">
          <RecordFieldList
            fields={[
              ...dietaryFields.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key] ?? "Not Recorded",
              })),
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: row[f.key],
              })),
              { key: "recorded", label: "Recorded", value: recorded(row) },
            ]}
          />
        </FormSection>
      )}
      {section === "instructions" && (
        <>
          <FormSection title="Original Instruction">
            <RecordFieldList
              fields={[
                {
                  key: "instruction",
                  label: "Source Instruction",
                  value: row.instructionContext,
                },
                { key: "source", label: "Reported By", value: row.sourceName },
                {
                  key: "timing",
                  label: "Source Event Timing",
                  value: row.sourceTimingText,
                },
              ]}
            />
          </FormSection>
          <SourceAccountHistory
            entries={changes}
            relatedEntries={row.events}
            label={(kind) => activityLabel(kind)}
            fields={(e) => [
              {
                key: "entry",
                label: "Recorded Entry",
                value: String(row.events.indexOf(e) + 1),
              },
              {
                key: "scope",
                label: "Source Account Scope",
                value: e.scopeText,
              },
              {
                key: "basis",
                label: "Instruction Basis",
                value: instructionLabel(e.instructionBasis),
              },
              {
                key: "ack",
                label: "Acknowledgement",
                value: dietaryAcknowledgements(row, e.publicId).length
                  ? dietaryAcknowledgements(row, e.publicId)
                      .map((a) => entryLabel(a.publicId))
                      .join(" · ")
                  : "Acknowledgement Not Recorded",
              },
              ...sourceEvidenceFieldDefinitions.map((f) => ({
                key: f.key,
                label: f.label,
                value: e[f.key],
              })),
            ]}
          />
        </>
      )}
      {section === "history" && (
        <SourceAccountHistory
          entries={row.events}
          label={(kind) => activityLabel(kind)}
          fields={(e) => [
            {
              key: "entry",
              label: "Recorded Entry",
              value: String(row.events.indexOf(e) + 1),
            },
            {
              key: "instruction",
              label: "Instruction Basis",
              value: instructionLabel(e.instructionBasis),
            },
            {
              key: "review",
              label: "Recorded Review Flags",
              value:
                dietaryActivityReview(row, e).join(" · ") ||
                "No Flags Recorded",
            },
            {
              key: "otherInstructions",
              label: "Other Instructions Known At Capture",
              value:
                e.knownInstructionIds
                  .filter((id) => id !== e.instructionBasis)
                  .map(instructionLabel)
                  .join(" · ") ||
                "No Other Instruction Account Recorded At Capture",
            },
            ...dietaryActivityFields.map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key] ?? "Not Recorded",
            })),
            ...sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: e[f.key],
            })),
          ]}
        />
      )}
      {section === "activity" && (
        <FormSection title="Record Service Account">
          <SourceActivityForm
            initialValue={initial}
            eventCount={row.events.length}
            fieldDefinitions={dietaryActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            options={dietaryActivityOptions}
            selections={[
              {
                key: "instructionBasis",
                label: "Exact Source Instruction Basis",
                options: dietaryInstructionSources(row).map((id) => ({
                  value: id,
                  label: instructionLabel(id),
                })),
              },
              {
                key: "relatedActivityId",
                label: "Related Service Account",
                options: [
                  {
                    value: "none",
                    label: "Earlier Service Account Not Linked",
                  },
                  ...row.events.map((e) => ({
                    value: e.publicId,
                    label: entryLabel(e.publicId),
                  })),
                ],
              },
            ]}
            documents={[]}
            onSave={(input, expected, key) => {
              const saved = dietaryRepository.activity(
                publicId,
                {
                  ...input,
                  relatedActivityId:
                    input.relatedActivityId === "none"
                      ? undefined
                      : input.relatedActivityId,
                },
                expected,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("support.dietaryHistory", {
                  request: publicId,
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
