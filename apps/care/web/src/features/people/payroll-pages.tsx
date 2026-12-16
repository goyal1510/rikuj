"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  payrollFields,
  payrollAccountFields,
  payrollAccountOptions,
  payrollMoneyFields,
  payrollMoneyKinds,
  payrollReview,
  type PayrollInput,
  type PayrollAccountInput,
  type PayrollView,
  type PayrollVersion,
} from "@rikuj/care-contracts/payroll-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { MetricCard } from "@rikuj/ui/dashboard";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { engagementStore, engagementVersionFor } from "./engagement-repository";
import {
  payrollStore,
  payrollFor,
  payrollEngagementChoices,
  payrollRepository,
} from "./payroll-repository";
const target = (id: string) =>
  pageRegistry.build("people.payrollDetail", { payroll: id });
const accountLabel = (kind: PayrollAccountInput["kind"]) =>
  payrollAccountOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, PayrollView>();
export function PayrollList() {
  const context = useLocalActionContext(),
    state = payrollStore.useValue(),
    w = useWorkspace();
  const rows = payrollFor(state, context);
  const columns = helper.columns([
    helper.accessor((r) => r.versions.at(-1)!.title, {
      id: "title",
      header: "Payroll Work",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={target(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor((r) => r.versions.at(-1)!.engagementSnapshot.personName, {
      id: "person",
      header: "Person",
      enableGrouping: true,
    }),
    helper.accessor(
      (r) => r.versions.at(-1)!.engagementSnapshot.engagingParty,
      { id: "employer", header: "Engaging Party", enableGrouping: true },
    ),
    helper.accessor((r) => r.versions.at(-1)!.periodContext, {
      id: "period",
      header: "Source Pay Period",
    }),
    helper.accessor(
      (r) => {
        const event = r.events
          .filter((e) => e.inputVersion === r.versions.at(-1)!.version)
          .at(-1);
        return event
          ? accountLabel(event.kind)
          : "No Account For This Input Version";
      },
      {
        id: "activity",
        header: "Latest Input Source Account",
        enableGrouping: true,
      },
    ),
    helper.accessor(
      (r) =>
        r.versions.some((v) => payrollReview(r, v.version).length > 0)
          ? "Source Review Required"
          : "No Recorded Review Gaps",
      { id: "review", header: "Evidence Review", enableGrouping: true },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "people.payroll",
    ["title", "person", "employer", "period", "activity", "review"],
    ["employer", "activity", "person", "review"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("people.payroll").title}
        actions={
          pageRegistry.isVisible("people.payrollNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("people.payrollNew")}>
                <ActionIcon intent="create" />
                New Payroll Work
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Payroll Work" value={rows.length} labelRows={2} />
        <MetricCard
          label="With Source Accounts"
          value={rows.filter((r) => r.events.length > 0).length}
          labelRows={2}
        />
        <MetricCard
          label="With Any Input Review Gaps"
          value={
            rows.filter((r) =>
              r.versions.some((v) => payrollReview(r, v.version).length > 0),
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.versions.at(-1)!.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Payroll Work",
          person: "Person",
          employer: "Engaging Party",
          period: "Source Pay Period",
          activity: "Latest Input Source Account",
          review: "Evidence Review",
        }}
      />
    </PageLayout>
  );
}
export function PayrollEditor({
  publicId,
  engagementId,
}: {
  publicId?: string;
  engagementId?: string;
}) {
  const context = useLocalActionContext(),
    state = payrollStore.useValue();
  engagementStore.useValue();
  const row = publicId
    ? payrollFor(state, context).find((r) => r.publicId === publicId)
    : undefined;
  if (publicId && !row)
    return <UnavailablePage title="Restricted Payroll Work Is Unavailable" />;
  return (
    <PayrollForm
      key={publicId ?? engagementId ?? "new"}
      current={row}
      engagementId={engagementId}
    />
  );
}
function PayrollForm({
  current,
  engagementId,
}: {
  current?: PayrollView;
  engagementId?: string;
}) {
  const context = useLocalActionContext(),
    router = useRouter();
  engagementStore.useValue();
  const choices = payrollEngagementChoices(context),
    latest = current?.versions.at(-1),
    initial = choices.filter((c) => c.id === engagementId).at(-1);
  const [values, setValues] = useState<PayrollInput>(() =>
    latest
      ? {
          engagementId: latest.engagementId,
          engagementVersion: latest.engagementVersion,
          title: latest.title,
          periodContext: latest.periodContext,
          inputContext: latest.inputContext,
          scopeText: latest.scopeText,
          sourceReference: latest.sourceReference,
          referenceIssuer: latest.referenceIssuer,
          sourceName: latest.sourceName,
          sourceTimingText: latest.sourceTimingText,
          evidence: latest.evidence,
          changeReason: "",
        }
      : {
          engagementId: initial?.id ?? "",
          engagementVersion: initial?.version ?? 1,
          title: "",
          periodContext: "",
          inputContext: "",
          scopeText: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        },
  );
  const [version] = useState(latest?.version ?? 0),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    change = (next: PayrollInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(current ? "people.payrollEdit" : "people.payrollNew")
            .title
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = payrollRepository.save(
              values,
              context,
              key,
              current
                ? { id: current.publicId, expectedVersion: version }
                : undefined,
            );
            clear();
            router.push(target(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Payroll Input"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Exact Engagement And Input">
          <FormSelection
            name="engagement"
            label="Source Engagement Version"
            value={
              values.engagementId
                ? values.engagementId + ":" + values.engagementVersion
                : ""
            }
            options={choices
              .filter(
                (c) => !current || c.id === current.versions[0]!.engagementId,
              )
              .map((c) => ({
                value: c.id + ":" + c.version,
                label:
                  c.basis.personName +
                  " — " +
                  c.basis.designation +
                  " · Version " +
                  c.version,
              }))}
            onValueChange={(value) => {
              const [id, v] = value.split(":");
              change({
                ...values,
                engagementId: id ?? "",
                engagementVersion: Number(v),
              });
            }}
          />
          <ConfiguredFields
            fields={payrollFields.filter(
              (f) => current || f.key !== "changeReason",
            )}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Input Evidence">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Input Version</Button>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                current
                  ? target(current.publicId)
                  : engagementId
                    ? pageRegistry.build("people.engagement", {
                        engagement: engagementId,
                      })
                    : pageRegistry.build("people.payroll")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
function PayrollSnapshot({ value }: { value: PayrollVersion }) {
  const w = useWorkspace();
  return (
    <FormSection title={"Payroll Input Version " + value.version}>
      <RecordFieldList
        fields={[
          {
            key: "person",
            label: "Person At Capture",
            value: value.engagementSnapshot.personName,
          },
          {
            key: "engagement",
            label: "Exact Engagement Basis",
            value:
              value.engagementSnapshot.designation +
              " · Version " +
              value.engagementVersion,
          },
          {
            key: "employer",
            label: "Engaging Party",
            value: value.engagementSnapshot.engagingParty,
          },
          ...payrollFields
            .filter(
              (f) =>
                f.key !== "title" &&
                (f.key !== "changeReason" || value.changeReason),
            )
            .map((f) => ({
              key: f.key,
              label: f.label,
              value: value[f.key] ?? "Not Recorded",
            })),
          ...sourceEvidenceFieldDefinitions.map((f) => ({
            key: f.key,
            label: f.label,
            value: value[f.key],
          })),
          {
            key: "recorded",
            label: "Recorded",
            value:
              formatInstant(value.recordedAt, w.facility.timezone) +
              " · " +
              (profiles.find((p) => p.id === value.recordedBy)?.name ??
                "Recording Account Unavailable"),
          },
        ]}
      />
    </FormSection>
  );
}
function PayrollAccountCapture({ row }: { row: PayrollView }) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter();
  const [version, setVersion] = useState(row.versions.at(-1)!.version),
    events = row.events.filter((e) => e.inputVersion === version);
  const initial: PayrollAccountInput = {
    kind: "input_review",
    scopeText: "",
    payeeContext: "",
    remainingWork: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <FormSection title={"Record Source Account For Input " + version}>
      <FormSelection
        name="input-version"
        label="Exact Input Version"
        value={String(version)}
        options={row.versions.map((v) => ({
          value: String(v.version),
          label: "Input Version " + v.version,
        }))}
        onValueChange={(value) => {
          if (Number(value) !== version && w.canNavigate())
            setVersion(Number(value));
        }}
      />
      <SourceActivityForm
        key={version}
        initialValue={initial}
        eventCount={row.events.length}
        fieldDefinitions={payrollAccountFields}
        fieldsByActivity={Object.fromEntries(
          payrollMoneyKinds.map((kind) => [kind, payrollMoneyFields]),
        )}
        extraFields={sourceEvidenceFieldDefinitions}
        options={payrollAccountOptions}
        selections={[
          {
            key: "relatedActivityId",
            label: "Exact Source Result Or Instruction",
            options: [
              { value: "none", label: "Earlier Source Account Not Linked" },
              ...events.map((e) => ({
                value: e.publicId,
                label: formatRecordedLabel(
                  accountLabel(e.kind),
                  e.recordedAt,
                  w.facility.timezone,
                ),
              })),
            ],
          },
        ]}
        documents={[]}
        onSave={(input, expected, key) => {
          const saved = payrollRepository.activity(
            row.publicId,
            {
              ...input,
              relatedActivityId:
                input.relatedActivityId === "none"
                  ? undefined
                  : input.relatedActivityId,
            },
            version,
            expected,
            context,
            key,
          );
          router.replace(
            pageRegistry.build("people.payrollAccounts", {
              payroll: row.publicId,
            }),
          );
          return saved.events.length;
        }}
      />
    </FormSection>
  );
}
export function PayrollDetail({
  publicId,
  version,
  section = "inputs",
}: {
  publicId: string;
  version?: number;
  section?: "inputs" | "engagement" | "accounts" | "history" | "capture";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = payrollStore.useValue(),
    engagements = engagementStore.useValue();
  const row = payrollFor(state, context).find((r) => r.publicId === publicId),
    selected =
      version === undefined
        ? row?.versions.at(-1)
        : row?.versions.find((v) => v.version === version);
  const pageKey =
    version !== undefined
      ? section === "engagement"
        ? "people.payrollVersionEngagement"
        : section === "accounts"
          ? "people.payrollVersionAccounts"
          : "people.payrollVersion"
      : section === "engagement"
        ? "people.payrollEngagement"
        : section === "accounts"
          ? "people.payrollAccounts"
          : section === "history"
            ? "people.payrollHistory"
            : section === "capture"
              ? "people.payrollAccountNew"
              : "people.payrollDetail";
  if (!row || !selected || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Restricted Payroll Work Not Available In This Workspace" />
    );
  const visibleInputs = version === undefined ? row.versions : [selected],
    visibleEvents =
      version === undefined
        ? row.events
        : row.events.filter((e) => e.inputVersion === selected.version);
  const source = engagements.rows.find(
      (r) =>
        r.publicId === selected.engagementId &&
        r.organizationId === row.organizationId,
    ),
    basis = source
      ? engagementVersionFor(source, context, selected.engagementVersion)
      : undefined;
  const recorded = (v: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          version === undefined &&
          section !== "capture" &&
          pageRegistry.isVisible(
            "people.payrollAccountNew",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("people.payrollAccountNew", {
                  payroll: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Source Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {pageRegistry.isVisible("people.payrollEdit", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("people.payrollEdit", {
                    payroll: publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Latest Inputs
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("people.payrollHistory", {
                    payroll: publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Open Input History
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "inputs" && <PayrollSnapshot value={selected} />}
      {section === "engagement" && (
        <FormSection title="Captured Engagement Basis">
          <RecordFieldList
            fields={[
              {
                key: "person",
                label: "Person At Capture",
                value: selected.engagementSnapshot.personName,
              },
              {
                key: "designation",
                label: "Designation At Capture",
                value: selected.engagementSnapshot.designation,
              },
              {
                key: "party",
                label: "Engaging Party At Capture",
                value: selected.engagementSnapshot.engagingParty,
              },
              {
                key: "version",
                label: "Engagement Version",
                value: basis ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("people.engagementVersion", {
                      engagement: selected.engagementId,
                      version: String(selected.engagementVersion),
                    })}
                  >
                    Version {selected.engagementVersion}
                  </WorkspaceLink>
                ) : (
                  `Version ${selected.engagementVersion} · Source Unavailable In This Workspace`
                ),
              },
              {
                key: "context",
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
      {section === "accounts" && (
        <>
          {visibleInputs.map(
            (v) =>
              payrollReview(row, v.version).length > 0 && (
                <FormSection
                  key={v.version}
                  title={"Evidence Review For Input " + v.version}
                >
                  <ul className="grid gap-2 text-sm">
                    {payrollReview(row, v.version).map((flag) => (
                      <li key={flag}>{flag}</li>
                    ))}
                  </ul>
                </FormSection>
              ),
          )}
          {visibleEvents
            .slice()
            .reverse()
            .map((event) => (
              <FormSection
                key={event.publicId}
                title={accountLabel(event.kind)}
              >
                <RecordFieldList
                  fields={[
                    {
                      key: "version",
                      label: "Exact Input Version",
                      value: String(event.inputVersion),
                    },
                    ...(event.relatedActivityId
                      ? [
                          {
                            key: "related",
                            label: "Exact Source Result Or Instruction",
                            value: (() => {
                              const related = row.events.find(
                                (e) => e.publicId === event.relatedActivityId,
                              );
                              return related
                                ? formatRecordedLabel(
                                    accountLabel(related.kind),
                                    related.recordedAt,
                                    w.facility.timezone,
                                  )
                                : "Earlier Account Unavailable";
                            })(),
                          },
                        ]
                      : []),
                    ...payrollAccountFields.map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: event[f.key],
                    })),
                    ...((payrollMoneyKinds as readonly string[]).includes(
                      event.kind,
                    )
                      ? payrollMoneyFields.map((f) => ({
                          key: f.key,
                          label: f.label,
                          value: event[f.key] ?? "Not Supplied",
                        }))
                      : []),
                    ...sourceEvidenceFieldDefinitions.map((f) => ({
                      key: f.key,
                      label: f.label,
                      value: event[f.key],
                    })),
                    {
                      key: "recorded",
                      label: "Recorded",
                      value:
                        formatInstant(event.recordedAt, w.facility.timezone) +
                        " · " +
                        (profiles.find((p) => p.id === event.recordedBy)
                          ?.name ?? "Recording Account Unavailable"),
                    },
                  ]}
                />
              </FormSection>
            ))}

          {!visibleEvents.length && (
            <FormSection title="Source Accounts">
              <p className="text-sm">
                No Source Account Recorded For This Input Context
              </p>
            </FormSection>
          )}
        </>
      )}
      {section === "capture" && (
        <PayrollAccountCapture key={publicId} row={row} />
      )}
      {section === "history" && (
        <FormSection title="Payroll Input Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("people.payrollVersion", {
                    payroll: publicId,
                    version: String(v.version),
                  })}
                >
                  Input {v.version}
                </WorkspaceLink>
              ),
              description: v.title,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Inputs",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
