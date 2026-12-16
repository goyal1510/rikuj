"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  labReferralFields,
  labReferralActivityFields,
  labReferralActivityOptions,
  labReferralReview,
  type LabReferralInput,
  type LabReferralActivityInput,
  type LabReferralView,
} from "@rikuj/care-contracts/lab-referral-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { patientStore } from "../patients/local-repository";
import { inLocalScope } from "../local/action-context";
import { Button } from "@rikuj/ui/button";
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
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
import {
  labReferralSource,
  labReferralStore,
  labReferralsFor,
  labReferralRepository,
} from "./referral-repository";
const href = (id: string) =>
  pageRegistry.build("lab.referralDetail", { referral: id });
const activityLabel = (kind: LabReferralActivityInput["kind"]) =>
  labReferralActivityOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, LabReferralView>();
export function LabReferralList() {
  patientStore.useValue();
  const context = useLocalActionContext(),
    state = labReferralStore.useValue();
  laboratoryStore.useValue();
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Referral Work",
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
    helper.accessor("subjectLabel", { header: "Patient Context" }),
    helper.accessor("itemName", {
      header: "Requested Test",
      enableGrouping: true,
    }),
    helper.accessor("destination", {
      header: "Outside Laboratory",
      enableGrouping: true,
    }),
    helper.accessor(
      (row) =>
        row.events.at(-1)
          ? activityLabel(row.events.at(-1)!.kind)
          : "Request Recorded",
      { id: "activity", header: "Latest Account", enableGrouping: true },
    ),
    helper.accessor((row) => labReferralReview(row).length, {
      id: "review",
      header: "Evidence Review Items",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "lab.referral",
    ["title", "subjectLabel", "itemName", "destination", "activity", "review"],
    ["itemName", "destination", "activity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("lab.referral").title}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("lab.referralNew")}>
              <ActionIcon intent="create" />
              New Referral Work
            </WorkspaceLink>
          </Button>
        }
      />
      <DataTable
        columns={columns}
        data={labReferralsFor(state, context)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Referral Work",
          subjectLabel: "Patient Context",
          itemName: "Requested Test",
          destination: "Outside Laboratory",
          activity: "Latest Account",
          review: "Evidence Review Items",
        }}
      />
    </PageLayout>
  );
}
export function LabReferralForm({
  requestId,
  itemId,
}: {
  requestId?: string;
  itemId?: string;
}) {
  const context = useLocalActionContext(),
    router = useRouter(),
    state = laboratoryStore.useValue();
  const [source, setSource] = useState(() => {
    try {
      return requestId && itemId
        ? labReferralSource(requestId, itemId, [], context)
        : undefined;
    } catch {
      return undefined;
    }
  });
  const [values, setValues] = useState<LabReferralInput>({
    title: "",
    requestId: requestId ?? "",
    itemId: itemId ?? "",
    destination: "",
    scopeText: "",
    materialContext: "",
    specimenIds: [],
    expectedSourceStamp: source?.stamp ?? "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (next: LabReferralInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const choose = (request: string, item: string, ids: string[]) => {
    try {
      const next = item
        ? labReferralSource(request, item, ids, context)
        : undefined;
      setSource(next);
      change({
        ...values,
        requestId: request,
        itemId: item,
        specimenIds: ids,
        expectedSourceStamp: next?.stamp ?? "",
      });
    } catch (e) {
      setError(validationMessage(e, "Unable To Select Test Item"));
    }
  };
  const requests = state.requests.filter(
    (r) =>
      labRequestInScope(r, context) &&
      r.items.some((i) => i.decision?.disposition === "accepted"),
  );
  const request = requests.find((r) => r.publicId === values.requestId);
  if (
    requestId &&
    (!request ||
      !request.items.some(
        (i) => i.publicId === itemId && i.decision?.disposition === "accepted",
      ))
  )
    return <UnavailablePage title="Accepted Laboratory Item Is Unavailable" />;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          pageRegistry.get(
            requestId ? "lab.referralForItem" : "lab.referralNew",
          ).title
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = labReferralRepository.record(values, context, key);
            clear();
            router.push(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Referral Work"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Requested Test">
          <FormSelection
            name="requestId"
            label="Laboratory Request"
            value={values.requestId}
            options={requests.map((r) => ({
              value: r.publicId,
              label:
                labSubjectLabel(r, context) +
                " — " +
                r.items.map((i) => i.name).join(", "),
            }))}
            onValueChange={(id) => choose(id, "", [])}
          />
          <FormSelection
            name="itemId"
            label="Accepted Test Item"
            value={values.itemId}
            options={(request?.items ?? [])
              .filter((i) => i.decision?.disposition === "accepted")
              .map((i) => ({ value: i.publicId, label: i.name }))}
            onValueChange={(id) => choose(values.requestId, id, [])}
          />
          <FormMultiSelection
            name="specimens"
            label="Known Linked Material"
            values={values.specimenIds}
            options={state.specimens
              .filter(
                (s) =>
                  s.requestId === values.requestId &&
                  s.itemIds.includes(values.itemId),
              )
              .map((s) => ({
                value: s.publicId,
                label: s.labelText + " — " + s.materialText,
              }))}
            onValuesChange={(ids) =>
              choose(values.requestId, values.itemId, ids)
            }
          />
        </FormSection>
        <FormSection title="Outside Work">
          <ConfiguredFields
            fields={labReferralFields}
            values={Object.fromEntries(
              labReferralFields.map((f) => [f.key, values[f.key] ?? ""]),
            )}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Account">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Referral Work</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("lab.referral")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function LabReferralDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "history" | "activity";
}) {
  patientStore.useValue();
  const context = useLocalActionContext(),
    state = labReferralStore.useValue(),
    w = useWorkspace();
  const sources = laboratoryStore.useValue();
  const row = labReferralsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const pageKey =
    section === "activity"
      ? "lab.referralActivity"
      : section === "history"
        ? "lab.referralHistory"
        : "lab.referralDetail";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Referral Laboratory Work Not Found In This Workspace" />
    );
  let changed = false;
  try {
    changed =
      labReferralSource(row.requestId, row.itemId, row.specimenIds, context)
        .stamp !== row.expectedSourceStamp;
  } catch {
    changed = true;
  }
  const initial: LabReferralActivityInput = {
    kind: "acceptance",
    scopeText: "",
    responsibleContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const recorded = (item: { recordedAt: string; recordedBy: string }) => ({
    key: "recorded",
    label: "Recorded",
    value:
      formatInstant(item.recordedAt, w.facility.timezone) +
      " · " +
      (profiles.find((p) => p.id === item.recordedBy)?.name ??
        "Recording Account Unavailable"),
  });
  const fields = (
    item: LabReferralView | LabReferralView["events"][number],
    definitions: readonly { key: string; label: string }[],
  ) =>
    definitions.map((f) => ({
      key: f.key,
      label: f.label,
      value:
        (item as unknown as Record<string, string>)[f.key] ?? "Not Recorded",
    }));
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={row.publicId}
        actions={
          section !== "activity" ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.referralActivity", {
                  referral: row.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build("lab.requestItems", {
                request: row.requestId,
              })}
            >
              <ActionIcon intent="open" />
              Requested Test
            </WorkspaceLink>
          </DropdownMenuItem>
        }
      />
      <FormSection title="Referral Information">
        <RecordFieldList
          fields={[
            { key: "title", label: "Referral Work", value: row.title },
            {
              key: "patient",
              label: "Patient Context At Capture",
              value: row.subjectLabel,
            },
            {
              key: "destination",
              label: "Outside Laboratory",
              value: row.destination,
            },
            {
              key: "activity",
              label: "Latest Account",
              value: row.events.at(-1)
                ? activityLabel(row.events.at(-1)!.kind)
                : "Request Recorded",
            },
          ]}
        />
      </FormSection>
      {(changed || labReferralReview(row).length > 0) && (
        <FormSection title="Evidence Review">
          <ul className="grid gap-2 text-sm">
            {changed && (
              <li>Request Or Material Source Changed Since Capture</li>
            )}
            {labReferralReview(row).map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}

      {section === "overview" && (
        <>
          <FormSection title="Original Referral Request">
            <RecordFieldList
              fields={[
                {
                  key: "test",
                  label: "Requested Test At Capture",
                  value: row.itemName,
                },
                {
                  key: "request-source",
                  label: "Request Source At Capture",
                  value: row.requestSource,
                },
                ...fields(
                  row,
                  labReferralFields.filter(
                    (f) => f.key !== "title" && f.key !== "destination",
                  ),
                ),
                ...fields(row, sourceEvidenceFieldDefinitions),
                recorded(row),
              ]}
            />
            {row.specimenSnapshots.length > 0 ? (
              <ul className="grid gap-3">
                {row.specimenSnapshots.map((s) => (
                  <li key={s.publicId}>
                    {sources.specimens.some(
                      (material) =>
                        material.publicId === s.publicId &&
                        material.requestId === row.requestId &&
                        inLocalScope(material, context),
                    ) &&
                    pageRegistry.isVisible("lab.specimen", w.displayContext) ? (
                      <WorkspaceLink
                        className="text-sm text-primary hover:underline"
                        href={pageRegistry.build("lab.specimen", {
                          specimen: s.publicId,
                        })}
                      >
                        {s.labelText} — {s.materialText}
                      </WorkspaceLink>
                    ) : (
                      <span>
                        {s.labelText} — {s.materialText}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No Local Specimen Linked
              </p>
            )}
          </FormSection>
        </>
      )}
      {section === "history" && (
        <>
          {row.events.length ? (
            [...row.events].reverse().map((event) => (
              <FormSection
                key={event.publicId}
                title={activityLabel(event.kind)}
              >
                {event.relatedActivityId && (
                  <p className="text-sm">
                    {event.kind === "report"
                      ? "Amends Earlier Report: "
                      : "Related Account: "}
                    {(() => {
                      const related = row.events.find(
                        (e) => e.publicId === event.relatedActivityId,
                      );
                      return related
                        ? formatRecordedLabel(
                            related.reportTitle ?? activityLabel(related.kind),
                            related.recordedAt,
                            w.facility.timezone,
                          )
                        : "Earlier Account Unavailable";
                    })()}
                  </p>
                )}
                <RecordFieldList
                  fields={[
                    ...fields(
                      event,
                      labReferralActivityFields.filter(
                        (f) =>
                          event.kind === "report" ||
                          ![
                            "reportTitle",
                            "reportAuthor",
                            "reportReference",
                            "reportIssuer",
                            "reportVersionContext",
                          ].includes(f.key),
                      ),
                    ),
                    ...fields(event, sourceEvidenceFieldDefinitions),
                    recorded(event),
                  ]}
                />
              </FormSection>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Outside Work Account Recorded
            </p>
          )}
        </>
      )}
      {section === "activity" && (
        <>
          <FormSection title="Record Outside Work Account">
            <SourceActivityForm
              initialValue={initial}
              eventCount={row.events.length}
              fieldDefinitions={labReferralActivityFields.filter(
                (field) => !field.key.startsWith("report"),
              )}
              fieldsByActivity={{
                report: labReferralActivityFields.filter((field) =>
                  field.key.startsWith("report"),
                ),
              }}
              extraFields={sourceEvidenceFieldDefinitions}
              options={labReferralActivityOptions}
              selections={[
                {
                  key: "relatedActivityId",
                  label: "Linked Dispatch, Query Or Earlier Report",
                  options: [
                    { value: "none", label: "Earlier Account Not Linked" },
                    ...row.events.map((e) => ({
                      value: e.publicId,
                      label: formatRecordedLabel(
                        e.reportTitle ?? activityLabel(e.kind),
                        e.recordedAt,
                        w.facility.timezone,
                      ),
                    })),
                  ],
                },
              ]}
              documents={[]}
              onSave={(input, expected, key) =>
                labReferralRepository.activity(
                  row.publicId,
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
                ).events.length
              }
            />
          </FormSection>
        </>
      )}
    </PageLayout>
  );
}
