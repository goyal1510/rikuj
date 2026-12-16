"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  presentationConfigFields,
  templatePreviewFields,
  renderTemplatePreview,
  type TemplateToken,
  type PresentationConfigInput,
  type PresentationConfigView,
  type PresentationConfigVersion,
} from "@rikuj/care-contracts/presentation-config-view";
import {
  sourceEvidenceFieldDefinitions,
  type SourceEvidenceInput,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge } from "@rikuj/ui/chips";
import { Button } from "@rikuj/ui/button";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import {
  presentationStore,
  presentationFor,
  presentationRepository,
} from "./presentation-repository";
type Kind = PresentationConfigInput["kind"];
const target = (id: string) =>
  pageRegistry.build("admin.templateDetail", { configuration: id });
const kindLabel = (kind: Kind) =>
  kind === "message_template" ? "Message Template" : "Option Set";
const tones = [
  { value: "neutral", label: "Neutral" },
  { value: "success", label: "Positive" },
  { value: "warning", label: "Attention" },
  { value: "danger", label: "Critical" },
] as const;
const helper = createColumnHelper<DataTableFeatures, PresentationConfigView>();
export function PresentationList() {
  const context = useLocalActionContext(),
    state = presentationStore.useValue();
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.name, {
      id: "name",
      header: "Configuration",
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
    helper.accessor((row) => kindLabel(row.versions.at(-1)!.kind), {
      id: "kind",
      header: "Definition Type",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.targetContext, {
      id: "target",
      header: "Consuming Context",
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Version",
    }),
    helper.accessor(
      (row) =>
        row.versions.at(-1)!.approvalAccount
          ? "Source Approval Recorded"
          : "Approval Account Not Recorded",
      { id: "approval", header: "Approval Account", enableGrouping: true },
    ),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "admin.templates",
    ["name", "kind", "target", "version", "approval"],
    ["kind", "approval"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("admin.templates").title}
        actions={
          <>
            <Button asChild variant="outline">
              <WorkspaceLink href={pageRegistry.build("admin.optionNew")}>
                <ActionIcon intent="create" />
                New Option Set
              </WorkspaceLink>
            </Button>
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("admin.templateNew")}>
                <ActionIcon intent="create" />
                New Message Template
              </WorkspaceLink>
            </Button>
          </>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Presentation Definitions"
          value={presentationFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Without Source Approval Account"
          value={
            presentationFor(state, context).filter(
              (row) => !row.versions.at(-1)!.approvalAccount,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={presentationFor(state, context)}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Configuration",
          kind: "Definition Type",
          target: "Consuming Context",
          version: "Version",
          approval: "Approval Account",
        }}
      />
    </PageLayout>
  );
}
export function PresentationEditor({
  publicId,
  kind = "message_template",
}: {
  publicId?: string;
  kind?: Kind;
}) {
  const context = useLocalActionContext(),
    state = presentationStore.useValue(),
    row = publicId
      ? presentationFor(state, context).find((row) => row.publicId === publicId)
      : undefined;
  if (publicId && !row)
    return <UnavailablePage title="Configuration Is Unavailable" />;
  return (
    <DefinitionForm
      key={publicId ?? kind}
      kind={row?.versions.at(-1)!.kind ?? kind}
      current={row}
    />
  );
}
function DefinitionForm({
  kind,
  current,
}: {
  kind: Kind;
  current?: PresentationConfigView;
}) {
  const context = useLocalActionContext(),
    router = useRouter(),
    latest = current?.versions.at(-1);
  const [values, setValues] = useState<PresentationConfigInput>(() => {
    const common = latest
      ? {
          name: latest.name,
          code: latest.code,
          purpose: latest.purpose,
          targetContext: latest.targetContext,
          sourceName: latest.sourceName,
          sourceTimingText: latest.sourceTimingText,
          evidence: latest.evidence,
          changeReason: "",
        }
      : {
          name: "",
          code: "",
          purpose: "",
          targetContext: "",
          sourceName: "",
          sourceTimingText: "",
          evidence: "",
        };
    return latest?.kind === "option_set"
      ? {
          ...common,
          kind: "option_set",
          options: structuredClone(latest.options),
        }
      : latest?.kind === "message_template"
        ? {
            ...common,
            kind: "message_template",
            body: latest.body,
            channel: latest.channel,
          }
        : kind === "option_set"
          ? {
              ...common,
              kind,
              options: [{ code: "", label: "", tone: "neutral" }],
            }
          : { ...common, kind: "message_template", body: "", channel: "desk" };
  });
  const [version] = useState(latest?.version ?? 0),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (next: PresentationConfigInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          current
            ? pageRegistry.get("admin.templateEdit").title
            : kind === "option_set"
              ? pageRegistry.get("admin.optionNew").title
              : pageRegistry.get("admin.templateNew").title
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = presentationRepository.save(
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
            setError(validationMessage(e, "Unable To Save Configuration"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Definition">
          <ConfiguredFields
            fields={presentationConfigFields.filter(
              (field) => current || field.key !== "changeReason",
            )}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        {values.kind === "message_template" ? (
          <FormSection title="Message Text">
            <FormSelection
              name="channel"
              label="Intended Channel"
              value={values.channel}
              options={[
                { value: "desk", label: "Desk" },
                { value: "email", label: "Email" },
                { value: "sms", label: "SMS" },
              ]}
              onValueChange={(channel) =>
                change({ ...values, channel: channel as typeof values.channel })
              }
            />
            <FormField name="body" label="Message Text">
              {(props) => (
                <Textarea
                  {...props}
                  value={values.body}
                  onChange={(event) =>
                    change({ ...values, body: event.target.value })
                  }
                />
              )}
            </FormField>
            <div className="flex flex-wrap gap-2 text-sm">
              {templatePreviewFields.map((field) => (
                <code key={field.key}>{"{{" + field.key + "}}"}</code>
              ))}
            </div>
          </FormSection>
        ) : (
          <FormSection title="Options">
            {values.options.map((option, index) => (
              <div
                key={index}
                className="grid gap-3 rounded-md border p-4 sm:grid-cols-2"
              >
                <FormField
                  name={"option-code-" + index}
                  label={"Option " + (index + 1) + " Code"}
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={option.code}
                      onChange={(event) =>
                        change({
                          ...values,
                          options: values.options.map((row, i) =>
                            i === index
                              ? { ...row, code: event.target.value }
                              : row,
                          ),
                        })
                      }
                    />
                  )}
                </FormField>
                <FormField
                  name={"option-label-" + index}
                  label={"Option " + (index + 1) + " Label"}
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={option.label}
                      onChange={(event) =>
                        change({
                          ...values,
                          options: values.options.map((row, i) =>
                            i === index
                              ? { ...row, label: event.target.value }
                              : row,
                          ),
                        })
                      }
                    />
                  )}
                </FormField>
                <FormSelection
                  name={"tone-" + index}
                  label={"Option " + (index + 1) + " Colour"}
                  value={option.tone}
                  options={tones}
                  onValueChange={(tone) =>
                    change({
                      ...values,
                      options: values.options.map((row, i) =>
                        i === index
                          ? { ...row, tone: tone as typeof row.tone }
                          : row,
                      ),
                    })
                  }
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    change({
                      ...values,
                      options: values.options.filter((_row, i) => i !== index),
                    })
                  }
                >
                  Remove Option {index + 1}
                </Button>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              className="w-fit"
              onClick={() =>
                change({
                  ...values,
                  options: [
                    ...values.options,
                    { code: "", label: "", tone: "neutral" },
                  ],
                })
              }
            >
              Add Option
            </Button>
          </FormSection>
        )}
        <FormSection title="Source Definition">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Definition Version</Button>
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                current
                  ? target(current.publicId)
                  : pageRegistry.build("admin.templates")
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
function DefinitionPreview({ value }: { value: PresentationConfigVersion }) {
  const [examples, setExamples] = useState<Record<TemplateToken, string>>(
      () =>
        Object.fromEntries(
          templatePreviewFields.map((field) => [field.key, field.example]),
        ) as Record<TemplateToken, string>,
    ),
    [selected, setSelected] = useState("");
  if (value.kind === "option_set")
    return (
      <FormSection title="Option Preview">
        <FormSelection
          name="option-preview"
          label="Select An Option"
          value={selected}
          options={value.options.map((option) => ({
            value: option.code,
            label: option.label,
          }))}
          onValueChange={setSelected}
        />
        <div className="flex flex-wrap gap-2">
          {value.options
            .filter((option) => !selected || option.code === selected)
            .map((option) => (
              <StatusBadge key={option.code} tone={option.tone}>
                {option.label}
              </StatusBadge>
            ))}
        </div>
      </FormSection>
    );
  return (
    <FormSection title="Message Preview">
      <ConfiguredFields
        fields={templatePreviewFields}
        values={examples}
        onValueChange={(field, text) =>
          setExamples({ ...examples, [field]: text })
        }
      />
      <p className="whitespace-pre-wrap rounded-md border bg-muted/30 p-4 text-sm">
        {renderTemplatePreview(value.body, examples)}
      </p>
    </FormSection>
  );
}
function DefinitionSummary({ value }: { value: PresentationConfigVersion }) {
  const w = useWorkspace();
  return (
    <FormSection title={"Definition Version " + value.version}>
      <RecordFieldList
        fields={[
          {
            key: "kind",
            label: "Definition Type",
            value: kindLabel(value.kind),
          },
          ...presentationConfigFields
            .filter(
              (field) => field.key !== "changeReason" || value.changeReason,
            )
            .map((field) => ({
              key: field.key,
              label: field.label,
              value: value[field.key] ?? "Not Recorded",
            })),
          ...sourceEvidenceFieldDefinitions.map((field) => ({
            key: field.key,
            label: field.label,
            value: value[field.key],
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
          {
            key: "approval",
            label: "Source Approval Account",
            value: value.approvalAccount
              ? "Recorded For This Version"
              : "Not Recorded For This Version",
          },
        ]}
      />
      {value.kind === "message_template" ? (
        <p className="whitespace-pre-wrap text-sm">{value.body}</p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {value.options.map((option) => (
            <StatusBadge key={option.code} tone={option.tone}>
              {option.label}
            </StatusBadge>
          ))}
        </div>
      )}
      {value.approvalAccount && (
        <RecordFieldList
          fields={[
            ...sourceEvidenceFieldDefinitions.map((field) => ({
              key: "approval-" + field.key,
              label: field.label,
              value: value.approvalAccount![field.key],
            })),
            {
              key: "approval-recorded",
              label: "Approval Account Recorded",
              value:
                formatInstant(
                  value.approvalAccount.recordedAt,
                  w.facility.timezone,
                ) +
                " · " +
                (profiles.find(
                  (p) => p.id === value.approvalAccount!.recordedBy,
                )?.name ?? "Recording Account Unavailable"),
            },
          ]}
        />
      )}
    </FormSection>
  );
}
function ApprovalCapture({ row }: { row: PresentationConfigView }) {
  const context = useLocalActionContext();
  const [version] = useState(row.versions.at(-1)!.version),
    [values, setValues] = useState<SourceEvidenceInput>({
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const basis = row.versions.find((value) => value.version === version)!;
  if (basis.approvalAccount && !dirty)
    return <DefinitionSummary value={basis} />;
  return (
    <FormSection title={"Approval Account For Version " + version}>
      <form
        className="grid gap-5"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            presentationRepository.approval(
              row.publicId,
              version,
              values,
              context,
              key,
            );
            clear();
            setDirty(false);
            setValues({ sourceName: "", sourceTimingText: "", evidence: "" });
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Approval Account"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <ConfiguredFields
          fields={sourceEvidenceFieldDefinitions}
          values={values}
          onValueChange={(field, value) => {
            setValues({ ...values, [field]: value });
            setDirty(true);
            setError("");
            setKey(crypto.randomUUID());
          }}
        />
        <FormActions>
          <Button type="submit">Record Approval Account</Button>
          {error && <ReloadRecordButton onDiscard={() => clear()} />}
        </FormActions>
      </form>
    </FormSection>
  );
}
export function PresentationDetail({
  publicId,
  section = "definition",
  version,
}: {
  publicId: string;
  section?: "definition" | "preview" | "approval" | "history";
  version?: number;
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = presentationStore.useValue();
  const row = presentationFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  if (!row || !selected)
    return (
      <UnavailablePage title="Configuration Version Not Found In This Workspace" />
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={selected.name}
        reference={publicId}
        actions={
          version === undefined ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("admin.templateEdit", {
                  configuration: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Definition
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {version !== undefined && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={target(publicId)}>
              Current Definition
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {(section === "definition" || version !== undefined) && (
        <DefinitionSummary value={selected} />
      )}
      {section === "preview" && (
        <DefinitionPreview key={selected.version} value={selected} />
      )}
      {section === "approval" && (
        <ApprovalCapture key={row.publicId} row={row} />
      )}
      {section === "history" && (
        <FormSection title="Definition Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("admin.templateVersion", {
                    configuration: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.name} · ${kindLabel(v.kind)}`,
              recorded: `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`,
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
