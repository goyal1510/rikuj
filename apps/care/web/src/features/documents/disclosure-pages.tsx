"use client";
import { MetricCard } from "@rikuj/ui/dashboard";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  disclosureFields,
  disclosurePacketFields,
  disclosureActivityFields,
  disclosureActivityOptions,
  disclosureStatus,
  disclosureChecks,
  disclosureCheckKinds,
  type DisclosureInput,
  type DisclosurePacketInput,
  type DisclosureActivityInput,
  type DisclosureView,
} from "@rikuj/care-contracts/disclosure-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { formatInstant, formatRecordedLabel } from "@rikuj/values/instant";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions, FormField } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { Textarea } from "@rikuj/ui/textarea";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useWorkspace } from "../workspace/workspace-provider";
import { useScopedTableView } from "../workspace/use-table-view";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { SourceActivityForm } from "../local/source-activity-form";
import { patientStore, patientRepository } from "../patients/local-repository";
import { documentStore } from "./local-repository";
import { selectLocalSourceDocuments } from "./source-selection";
import {
  disclosureStore,
  disclosuresFor,
  disclosureRepository,
  disclosureReviewers,
} from "./disclosure-repository";
const href = (request: string) =>
  pageRegistry.build("records.releasedetail", { request });
const helper = createColumnHelper<DataTableFeatures, DisclosureView>();
export function DisclosureList() {
  const context = useLocalActionContext(),
    state = disclosureStore.useValue();
  patientStore.useValue();
  const [responseFilter, setResponseFilter] = useState("all");
  const allRows = disclosuresFor(state, context);
  const responses = [...new Set(allRows.map(disclosureStatus))].sort();
  const rows = allRows.filter(
    (row) =>
      responseFilter === "all" ||
      `response:${disclosureStatus(row)}` === responseFilter,
  );
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Sharing Request",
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
    helper.accessor("patientName", { header: "Patient" }),
    helper.accessor("reviewerName", {
      header: "Reviewer",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) => row.packets.at(-1)?.recipientContext ?? row.recipientContext,
      { id: "recipient", header: "Recipient Context" },
    ),
    helper.accessor(disclosureStatus, {
      id: "response",
      header: "Current Selection Account",
      enableGrouping: true,
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "records.release",
    ["title", "patientName", "reviewerName", "recipient", "response"],
    ["reviewerName", "response"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("records.release").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("records.releaseNew")}>
              New Sharing Request
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-3 sm:grid-cols-3">
        <MetricCard label="Requests" value={allRows.length} />
        <MetricCard
          label="Selections Recorded"
          value={allRows.filter((row) => row.packets.length > 0).length}
        />
        <MetricCard
          label="Receipt Accounts"
          value={
            allRows.filter(
              (row) => disclosureStatus(row) === "Receipt Account Recorded",
            ).length
          }
        />
      </div>
      <div className="max-w-sm">
        <SelectionChip
          label="Selection Account"
          value={responseFilter}
          options={[
            { value: "all", label: "All Selection Accounts" },
            ...responses.map((label) => ({
              value: `response:${label}`,
              label,
            })),
          ]}
          onValueChange={setResponseFilter}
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
          title: "Sharing Request",
          patientName: "Patient",
          reviewerName: "Reviewer",
          recipient: "Recipient Context",
          response: "Current Selection Account",
        }}
      />
    </PageLayout>
  );
}
export function DisclosureNew() {
  const context = useLocalActionContext(),
    router = useRouter();
  patientStore.useValue();
  const [values, setValues] = useState<DisclosureInput>({
      patientId: "",
      reviewerId: "",
      title: "",
      requesterContext: "",
      purposeText: "",
      recipientContext: "",
      recordsContext: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof DisclosureInput>(
    field: K,
    value: DisclosureInput[K],
  ) => {
    setValues({ ...values, [field]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("records.releaseNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="records.releaseNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = disclosureRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Sharing Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Requested Sharing">
          <FormSelection
            name="patientId"
            label="Patient"
            value={values.patientId}
            options={patientRepository.list(context).map((patient) => ({
              value: patient.publicId,
              label: patientDisplayName(patient),
            }))}
            onValueChange={(value) => changed("patientId", value)}
          />
          <FormSelection
            name="reviewerId"
            label="Named Sharing Reviewer"
            value={values.reviewerId}
            options={disclosureReviewers(context).map((profile) => ({
              value: profile.id,
              label: profile.name,
            }))}
            onValueChange={(value) => changed("reviewerId", value)}
          />
          <ConfiguredFields
            fields={disclosureFields}
            values={values}
            onValueChange={(field, value) => changed(field, value)}
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) => changed(field, value)}
          />
        </FormSection>
        <FormActions>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("records.release")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Sharing Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function DisclosureSelection({ publicId }: { publicId: string }) {
  const context = useLocalActionContext(),
    state = disclosureStore.useValue(),
    router = useRouter(),
    row = disclosuresFor(state, context).find(
      (row) => row.publicId === publicId,
    );
  if (!row || row.reviewerId !== context.actorId)
    return (
      <UnavailablePage title="Selection Review Is Not Available In This Workspace" />
    );
  return (
    <SelectionForm
      key={row.publicId}
      row={row}
      onSaved={() => router.replace(href(publicId))}
    />
  );
}
function SelectionForm({
  row,
  onSaved,
}: {
  row: DisclosureView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext(),
    documents = documentStore.useValue(),
    latest = row.packets.at(-1),
    [expectedVersion] = useState(latest?.version ?? 0);
  const [values, setValues] = useState<DisclosurePacketInput>({
      purposeText: latest?.purposeText ?? row.purposeText,
      recipientContext: latest?.recipientContext ?? row.recipientContext,
      scopeText: latest?.scopeText ?? row.recordsContext,
      restrictionContext: latest?.restrictionContext ?? "",
      documents: latest?.documents ?? [],
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [reason, setReason] = useState(""),
    [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID()),
    clear = useUnsavedChanges(dirty);
  const changed = (next: DisclosurePacketInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("records.releaseSelection").title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="records.releaseSelection"
            parameters={{ request: row.publicId }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            disclosureRepository.propose(
              row.publicId,
              values,
              expectedVersion,
              reason,
              context,
              key,
            );
            clear();
            setDirty(false);
            onSaved();
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Selection"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Exact Selection">
          <FormMultiSelection
            name="documents"
            label="Selected Documents"
            values={values.documents.map((doc) => doc.publicId)}
            options={documents.documents
              .filter(
                (doc) =>
                  doc.patientId === row.patientId &&
                  doc.organizationId === context.organizationId &&
                  doc.facilityId === context.facilityId,
              )
              .map((doc) => ({ value: doc.publicId, label: doc.name }))}
            onValuesChange={(ids) => {
              try {
                const selected = selectLocalSourceDocuments(
                  ids,
                  row.patientId,
                  context,
                );
                changed({
                  ...values,
                  documents: selected.map(
                    (doc) =>
                      values.documents.find(
                        (old) => old.publicId === doc.publicId,
                      ) ?? doc,
                  ),
                });
              } catch (e) {
                setError(
                  validationMessage(e, "Selected Source Is Unavailable"),
                );
              }
            }}
          />
          <ConfiguredFields
            fields={disclosurePacketFields}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
          {expectedVersion > 0 && (
            <FormField name="reason" label="Selection Change Reason">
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
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink href={href(row.publicId)}>Cancel</WorkspaceLink>
          </Button>
          <Button type="submit">Save Selection Version</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function DisclosureDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "selection" | "history" | "activity" | "versions";
}) {
  const context = useLocalActionContext(),
    state = disclosureStore.useValue(),
    w = useWorkspace(),
    [error, setError] = useState("");
  const row = disclosuresFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row)
    return (
      <UnavailablePage title="Sharing Request Not Found In This Workspace" />
    );
  const packet = row.packets.at(-1),
    isReviewer = row.reviewerId === context.actorId,
    options = disclosureActivityOptions.filter(
      (option) => isReviewer || option.value === "exception",
    );
  const recorded = (at: string, actor: string) =>
    formatInstant(at, w.facility.timezone) +
    " · " +
    (profiles.find((profile) => profile.id === actor)?.name ??
      "Recording Account Unavailable");
  const accountLabel = (id: string) => {
    const account = row.events.find((event) => event.publicId === id);
    return account
      ? formatRecordedLabel(
          `${disclosureActivityOptions.find((option) => option.value === account.kind)!.label} · Selection ${account.packetVersion}`,
          account.recordedAt,
          w.facility.timezone,
        )
      : "Source Account Not Found";
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={row.title}
        reference={row.publicId}
        actions={
          section !== "activity" ? (
            <Button className="hidden lg:inline-flex" asChild>
              <WorkspaceLink
                href={pageRegistry.build("records.releaseActivity", {
                  request: publicId,
                })}
              >
                Record Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {section !== "activity" && (
              <DropdownMenuItem className="lg:hidden" asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.releaseActivity", {
                    request: publicId,
                  })}
                >
                  Record Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {isReviewer && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("records.releaseSelection", {
                    request: publicId,
                  })}
                >
                  {packet ? "Revise Selection" : "Propose Selection"}
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {isReviewer && packet && !packet.frozenAt && (
              <DropdownMenuItem
                onSelect={() => {
                  try {
                    disclosureRepository.freeze(
                      publicId,
                      packet.version,
                      context,
                      crypto.randomUUID(),
                    );
                    setError("");
                  } catch (e) {
                    setError(
                      validationMessage(e, "Unable To Freeze Selection"),
                    );
                  }
                }}
              >
                Freeze Selection
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible("patient.documents", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("patient.documents", {
                    patient: row.patientId,
                  })}
                >
                  Patient Documents
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <FormSection title="Sharing Request Information">
          <RecordFieldList
            fields={[
              {
                key: "title",
                label: "Record-Sharing Request",
                value: row.title,
              },
              {
                key: "state",
                label: "State",
                value: (
                  <StatusBadge tone="neutral">
                    {disclosureStatus(row)}
                  </StatusBadge>
                ),
              },
              {
                key: "patient",
                label: "Patient At Capture",
                value: row.patientName,
              },
              {
                key: "reviewer",
                label: "Named Reviewer",
                value: row.reviewerName,
              },
            ]}
          />
        </FormSection>
      )}
      {error && <ErrorState title={error} />}
      {row.events
        .filter(
          (event) =>
            event.kind === "receipt_account" &&
            event.recipientContext !==
              row.packets.find(
                (packet) => packet.version === event.packetVersion,
              )?.recipientContext,
        )
        .map((event) => (
          <ErrorState
            key={event.publicId}
            title="Receipt Names A Different Recipient Context — Review Required"
          />
        ))}
      {section === "selection" && (
        <div className="grid gap-5">
          {packet ? (
            <>
              <PacketSummary packet={packet} />
              <FormSection title="Review Accounts">
                <RecordFieldList
                  fields={disclosureChecks(row, packet.version).map(
                    (check, index) => ({
                      key: disclosureCheckKinds[index]!,
                      label: disclosureActivityOptions.find(
                        (option) =>
                          option.value === disclosureCheckKinds[index],
                      )!.label,
                      value: check
                        ? check.result === "satisfied"
                          ? "Source Reports Satisfied"
                          : check.result === "concern"
                            ? "Concern Recorded"
                            : "Not Established"
                        : "Not Recorded",
                    }),
                  )}
                />
              </FormSection>
            </>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Selection Recorded
            </p>
          )}
        </div>
      )}
      {section === "overview" && (
        <FormSection title="Original Request">
          <RecordFieldList
            fields={[
              ...disclosureFields
                .filter((field) => field.key !== "title")
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
              ...sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: row[field.key],
              })),
              {
                key: "recorded",
                label: "Recorded",
                value: recorded(row.recordedAt, row.recordedBy),
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No Review Account Recorded
            </p>
          ) : (
            row.events
              .slice()
              .reverse()
              .map((event) => (
                <FormSection
                  key={event.publicId}
                  title={
                    disclosureActivityOptions.find(
                      (option) => option.value === event.kind,
                    )!.label
                  }
                >
                  <RecordFieldList
                    fields={[
                      {
                        key: "version",
                        label: "Selection Version",
                        value: event.packetVersion || "Request Context",
                      },
                      ...(event.verificationIds
                        ? [
                            {
                              key: "checks",
                              label: "Verification Basis At Approval",
                              value: event.verificationIds
                                .map(accountLabel)
                                .join("\n"),
                            },
                          ]
                        : []),
                      ...(event.decisionId
                        ? [
                            {
                              key: "approval",
                              label: "Approval Basis",
                              value: accountLabel(event.decisionId),
                            },
                          ]
                        : []),
                      ...(event.relatedReleaseId
                        ? [
                            {
                              key: "release",
                              label: "Exact Release Basis",
                              value: accountLabel(event.relatedReleaseId),
                            },
                          ]
                        : []),
                      ...disclosureActivityFields.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      ...(event.result !== "not_applicable"
                        ? [
                            {
                              key: "result",
                              label: "Source Check Result",
                              value: event.result,
                            },
                          ]
                        : []),
                      ...sourceEvidenceFieldDefinitions.map((field) => ({
                        key: field.key,
                        label: field.label,
                        value: event[field.key],
                      })),
                      {
                        key: "recorded",
                        label: "Recorded",
                        value: recorded(event.recordedAt, event.recordedBy),
                      },
                    ]}
                  />
                </FormSection>
              ))
          )}
        </div>
      )}
      {section === "activity" && (
        <FormSection title="Sharing Review Account">
          <SourceActivityForm<
            DisclosureActivityInput & { targetVersion: string }
          >
            initialValue={{
              kind: packet ? options[0]!.value : "exception",
              targetVersion: String(packet?.version ?? 0),
              result: "not_applicable",
              scopeText: "",
              recipientContext:
                packet?.recipientContext ?? row.recipientContext,
              sourceName: "",
              sourceTimingText: "",
              evidence: "",
              documentIds: [],
            }}
            eventCount={row.events.length}
            options={options}
            fieldDefinitions={disclosureActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            documents={[]}
            selections={[
              {
                key: "targetVersion",
                label: "Selection Account Applies To",
                options: [
                  { value: "0", label: "Request Context — No Selection" },
                  ...row.packets.map((packet) => ({
                    value: String(packet.version),
                    label: `Selection Version ${packet.version}`,
                  })),
                ],
              },
              {
                key: "result",
                label: "Verification Result",
                options: [
                  {
                    value: "not_applicable",
                    label: "Not A Verification Account",
                  },
                  { value: "satisfied", label: "Source Reports Satisfied" },
                  { value: "concern", label: "Concern Recorded" },
                  { value: "unestablished", label: "Not Established" },
                ],
              },
              {
                key: "relatedReleaseId",
                label: "Receipt Release Basis",
                options: [
                  { value: "", label: "Release Not Linked" },
                  ...row.events
                    .filter((event) => event.kind === "release_account")
                    .map((event) => ({
                      value: event.publicId,
                      label: formatRecordedLabel(
                        `Release · Selection ${event.packetVersion}`,
                        event.recordedAt,
                        w.facility.timezone,
                      ),
                    })),
                ],
              },
            ]}
            onSave={(input, count, key) => {
              const { targetVersion, ...data } = input;
              return disclosureRepository.activity(
                row.publicId,
                data,
                Number(targetVersion),
                count,
                context,
                key,
              ).events.length;
            }}
          />
        </FormSection>
      )}
      {section === "versions" && (
        <div className="grid gap-5">
          {row.packets.length === 0 && (
            <FormSection title="Selection History">
              <p className="text-sm text-muted-foreground">
                No Selection Recorded
              </p>
            </FormSection>
          )}
          {row.packets
            .slice()
            .reverse()
            .map((packet) => (
              <PacketSummary key={packet.version} packet={packet} />
            ))}
        </div>
      )}
    </PageLayout>
  );
}
function PacketSummary({
  packet,
}: {
  packet: DisclosureView["packets"][number];
}) {
  const w = useWorkspace();
  return (
    <FormSection title={`Selection Version ${packet.version}`}>
      <RecordFieldList
        fields={[
          {
            key: "state",
            label: "Selection State",
            value: packet.frozenAt
              ? "Frozen Selection Metadata"
              : "Draft Selection",
          },
          ...disclosurePacketFields.map((field) => ({
            key: field.key,
            label:
              field.key === "restrictionContext"
                ? "Restrictions At Selection"
                : field.label,
            value: packet[field.key],
          })),
          ...sourceEvidenceFieldDefinitions.map((field) => ({
            key: field.key,
            label: field.label,
            value: packet[field.key],
          })),
          {
            key: "recorded",
            label: "Selection Recorded",
            value:
              formatInstant(packet.recordedAt, w.facility.timezone) +
              " · " +
              (profiles.find((profile) => profile.id === packet.recordedBy)
                ?.name ?? "Recording Account Unavailable"),
          },
          ...(packet.frozenAt
            ? [
                {
                  key: "frozen",
                  label: "Selection Metadata Frozen",
                  value:
                    formatInstant(packet.frozenAt, w.facility.timezone) +
                    " · " +
                    (profiles.find((profile) => profile.id === packet.frozenBy)
                      ?.name ?? "Recording Account Unavailable"),
                },
              ]
            : []),
          {
            key: "reason",
            label: "Change Reason",
            value: packet.changeReason ?? "Initial Selection",
          },
        ]}
      />
      <ul className="grid gap-3">
        {packet.documents.map((doc) => (
          <li key={doc.publicId} className="rounded-md border p-3">
            <div className="font-medium">{doc.name}</div>
            <div className="text-sm text-muted-foreground">{doc.purpose}</div>
          </li>
        ))}
      </ul>
    </FormSection>
  );
}
