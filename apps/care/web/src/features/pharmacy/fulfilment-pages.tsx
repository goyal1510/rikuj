"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  fulfilmentFields,
  fulfilmentActivityFields,
  fulfilmentActivityOptions,
  fulfilmentMovementKinds,
  fulfilmentQuantityFields,
  fulfilmentReview,
  currentFulfilmentAccounts,
  type FulfilmentInput,
  type FulfilmentActivityInput,
  type FulfilmentView,
} from "@rikuj/care-contracts/fulfilment-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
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
import { patientRepository, patientStore } from "../patients/local-repository";
import { supplyStore, supplyInScope } from "./supply-repository";
import { prescriptionStore } from "../clinical/prescription-repository";
import {
  fulfilmentStore,
  fulfilmentsFor,
  fulfilmentSupply,
  fulfilmentRepository,
} from "./fulfilment-repository";
const target = (id: string) =>
  pageRegistry.build("pharmacy.fulfilmentDetail", { fulfilment: id });
const label = (kind: FulfilmentActivityInput["kind"]) =>
  fulfilmentActivityOptions.find((o) => o.value === kind)!.label;
const helper = createColumnHelper<DataTableFeatures, FulfilmentView>();
export function FulfilmentList() {
  const context = useLocalActionContext(),
    state = fulfilmentStore.useValue(),
    w = useWorkspace();
  patientStore.useValue();
  const columns = helper.columns([
    helper.accessor("title", {
      header: "Fulfilment Work",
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
    helper.accessor(
      (r) =>
        patientDisplayName(
          patientRepository.get(context, r.supplySnapshot.patientId) ?? {},
        ),
      { id: "patientName", header: "Patient", enableGrouping: true },
    ),
    helper.accessor((r) => r.supplySnapshot.suppliedDescription, {
      id: "supply",
      header: "Prepared Supply",
    }),
    helper.accessor(
      (r) => (r.mode === "delivery" ? "Delivery" : "Collection"),
      { id: "mode", header: "Requested Route", enableGrouping: true },
    ),
    helper.accessor("locationContext", { header: "Intended Place" }),
    helper.accessor(
      (r) =>
        r.events.at(-1) ? label(r.events.at(-1)!.kind) : "Request Recorded",
      { id: "activity", header: "Latest Account", enableGrouping: true },
    ),
    helper.accessor((r) => fulfilmentReview(r).length, {
      id: "review",
      header: "Evidence Review Items",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "pharmacy.fulfilment",
    [
      "title",
      "patientName",
      "supply",
      "mode",
      "locationContext",
      "activity",
      "review",
    ],
    ["patientName", "mode", "activity"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("pharmacy.fulfilment").title}
        actions={
          pageRegistry.isVisible("pharmacy.fulfilmentNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.fulfilmentNew")}
              >
                <ActionIcon intent="request" />
                New Fulfilment Request
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <DataTable
        columns={columns}
        data={fulfilmentsFor(state, context)}
        getRowId={(r) => r.publicId}
        rowLabel={(r) => r.title}
        view={view}
        onViewChange={onViewChange}
        labels={{
          title: "Fulfilment Work",
          patientName: "Patient",
          supply: "Prepared Supply",
          mode: "Requested Route",
          locationContext: "Intended Place",
          activity: "Latest Account",
          review: "Evidence Review Items",
        }}
      />
    </PageLayout>
  );
}
export function FulfilmentForm({ supplyId }: { supplyId?: string }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    state = supplyStore.useValue();
  patientStore.useValue();
  prescriptionStore.useValue();
  const [basis, setBasis] = useState(() => {
    try {
      return supplyId ? fulfilmentSupply(supplyId, context) : undefined;
    } catch {
      return undefined;
    }
  });
  const [values, setValues] = useState<FulfilmentInput>({
    supplyId: supplyId ?? "",
    expectedSupplyStamp: basis?.stamp ?? "",
    title: "",
    mode: "collection",
    recipientContext: "",
    locationContext: "",
    timingContext: "",
    scopeText: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const change = (next: FulfilmentInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  if (supplyId && !basis)
    return <UnavailablePage title="Prepared Supply Is Unavailable" />;
  const choices = state.supplies.filter((r) => supplyInScope(r, context));
  return (
    <PageLayout width="standard">
      <PageHeader title={pageRegistry.get("pharmacy.fulfilmentNew").title} />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = fulfilmentRepository.record(values, context, key);
            clear();
            router.push(target(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Fulfilment Request"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Prepared Supply">
          <FormSelection
            name="supplyId"
            disabled={Boolean(supplyId)}
            label="Source Supply"
            value={values.supplyId}
            options={choices.map((r) => ({
              value: r.publicId,
              label:
                patientDisplayName(
                  patientRepository.get(context, r.patientId) ?? {},
                ) +
                " — " +
                r.suppliedDescription +
                " · " +
                r.quantity +
                " " +
                r.unitText,
            }))}
            onValueChange={(id) => {
              try {
                const next = fulfilmentSupply(id, context);
                setBasis(next);
                change({
                  ...values,
                  supplyId: id,
                  expectedSupplyStamp: next.stamp,
                });
              } catch (e) {
                setError(validationMessage(e, "Supply Source Unavailable"));
              }
            }}
          />
          {basis && (
            <RecordFieldList
              fields={[
                {
                  key: "quantity",
                  label: "Prepared Source Quantity",
                  value: basis.supply.quantity + " " + basis.supply.unitText,
                },
                {
                  key: "handover",
                  label: "Source Handover At Selection",
                  value: basis.supply.handover
                    ? "Recorded Separately"
                    : "Not Recorded",
                },
              ]}
            />
          )}
        </FormSection>
        <FormSection title="Collection Or Delivery">
          <FormSelection
            name="mode"
            label="Requested Route"
            value={values.mode}
            options={[
              { value: "collection", label: "Collection" },
              { value: "delivery", label: "Delivery" },
            ]}
            onValueChange={(mode) =>
              change({ ...values, mode: mode as FulfilmentInput["mode"] })
            }
          />
          <ConfiguredFields
            fields={fulfilmentFields}
            values={Object.fromEntries(
              fulfilmentFields.map((f) => [f.key, values[f.key] ?? ""]),
            )}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Request">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              change({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          <Button type="submit">Save Fulfilment Request</Button>
          <Button asChild variant="outline">
            <WorkspaceLink href={pageRegistry.build("pharmacy.fulfilment")}>
              Cancel
            </WorkspaceLink>
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function FulfilmentDetail({
  publicId,
  section = "request",
}: {
  publicId: string;
  section?: "request" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    router = useRouter(),
    state = fulfilmentStore.useValue();
  supplyStore.useValue();
  prescriptionStore.useValue();
  patientStore.useValue();
  const row = fulfilmentsFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const pageKey =
    section === "request"
      ? "pharmacy.fulfilmentDetail"
      : section === "history"
        ? "pharmacy.fulfilmentHistory"
        : "pharmacy.fulfilmentActivity";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return (
      <UnavailablePage title="Fulfilment Work Not Found In This Workspace" />
    );
  let changed = false;
  try {
    changed =
      fulfilmentSupply(row.supplyId, context).stamp !== row.expectedSupplyStamp;
  } catch {
    changed = true;
  }
  const activityName = (id: string) => {
    const event = row.events.find((e) => e.publicId === id);
    return event
      ? formatRecordedLabel(
          label(event.kind),
          event.recordedAt,
          w.facility.timezone,
        )
      : "Earlier Account Unavailable";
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
  const initial: FulfilmentActivityInput = {
    kind: "acceptance",
    scopeText: "",
    recipientContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  const fields = (
    item: FulfilmentView | FulfilmentView["events"][number],
    definitions: readonly { key: string; label: string }[],
  ) =>
    definitions.map((f) => ({
      key: f.key,
      label: f.label,
      value:
        (item as unknown as Record<string, string>)[f.key] ?? "Not Recorded",
    }));
  const current = new Set(
    currentFulfilmentAccounts(row).map((e) => e.publicId),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={row.publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "pharmacy.fulfilmentActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.fulfilmentActivity", {
                  fulfilment: row.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Account
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          supplyStore
            .read()
            .supplies.some(
              (r) => r.publicId === row.supplyId && supplyInScope(r, context),
            ) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("pharmacy.detail", {
                  supply: row.supplyId,
                })}
              >
                <ActionIcon intent="prepare" />
                Prepared Supply
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Fulfilment Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(
                patientRepository.get(context, row.supplySnapshot.patientId) ??
                  {},
              ),
            },
            { key: "title", label: "Requested Work", value: row.title },
            {
              key: "route",
              label: "Requested Route",
              value: row.mode === "delivery" ? "Delivery" : "Collection",
            },
            {
              key: "account",
              label: "Latest Recorded Account",
              value: row.events.at(-1)
                ? label(row.events.at(-1)!.kind)
                : "Request Recorded",
            },
          ]}
        />
      </FormSection>
      {(changed || fulfilmentReview(row).length > 0) && (
        <FormSection title="Evidence Review">
          <ul className="grid gap-2 text-sm">
            {changed && <li>Supply Source Changed Since Selection</li>}
            {fulfilmentReview(row).map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      {section === "request" && (
        <div>
          <FormSection title="Original Fulfilment Request">
            <RecordFieldList
              fields={[
                {
                  key: "supply",
                  label: "Prepared Supply At Capture",
                  value:
                    row.supplySnapshot.suppliedDescription +
                    " · " +
                    row.supplySnapshot.quantity +
                    " " +
                    row.supplySnapshot.unitText,
                },
                {
                  key: "handover",
                  label: "Supply Handover At Capture",
                  value: row.supplySnapshot.handover
                    ? "Recorded Separately"
                    : "Not Recorded",
                },
                ...fields(
                  row,
                  fulfilmentFields.filter((f) => f.key !== "title"),
                ),
                ...fields(row, sourceEvidenceFieldDefinitions),
                recorded(row),
              ]}
            />
          </FormSection>
        </div>
      )}
      {section === "history" && (
        <div className="grid gap-5">
          {row.events.length ? (
            [...row.events].reverse().map((event) => (
              <FormSection key={event.publicId} title={label(event.kind)}>
                {!current.has(event.publicId) && (
                  <p className="text-sm text-muted-foreground">
                    Earlier Account — Correction Retained
                  </p>
                )}
                {event.relatedActivityId && (
                  <p className="text-sm">
                    Linked Movement: {activityName(event.relatedActivityId)}
                  </p>
                )}
                {event.correctionOf && (
                  <p className="text-sm">
                    Corrects: {activityName(event.correctionOf)}
                  </p>
                )}
                <RecordFieldList
                  fields={[
                    ...fields(
                      event,
                      fulfilmentActivityFields.filter(
                        (f) =>
                          f.key !== "correctionReason" || event.correctionOf,
                      ),
                    ),
                    ...((fulfilmentMovementKinds as readonly string[]).includes(
                      event.kind,
                    )
                      ? fields(event, fulfilmentQuantityFields)
                      : []),
                    ...fields(event, sourceEvidenceFieldDefinitions),
                    recorded(event),
                  ]}
                />
              </FormSection>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">
              No Handoff Account Recorded
            </p>
          )}
        </div>
      )}
      {section === "activity" && (
        <div>
          <FormSection title="Record Fulfilment Account">
            <SourceActivityForm
              initialValue={initial}
              eventCount={row.events.length}
              fieldDefinitions={fulfilmentActivityFields}
              fieldsByActivity={Object.fromEntries(
                fulfilmentMovementKinds.map((kind) => [
                  kind,
                  fulfilmentQuantityFields,
                ]),
              )}
              extraFields={sourceEvidenceFieldDefinitions}
              options={fulfilmentActivityOptions}
              selections={[
                {
                  key: "relatedActivityId",
                  kinds: ["receipt", "return_receipt", "exception"],
                  label: "Linked Movement",
                  options: [
                    { value: "none", label: "Movement Not Linked" },
                    ...row.events
                      .filter((e) =>
                        ["dispatch", "handover", "return"].includes(e.kind),
                      )
                      .map((e) => ({
                        value: e.publicId,
                        label: activityName(e.publicId),
                      })),
                  ],
                },
                {
                  key: "correctionOf",
                  label: "Earlier Account To Correct",
                  options: [
                    { value: "none", label: "New Independent Account" },
                    ...row.events
                      .filter((e) => current.has(e.publicId))
                      .map((e) => ({
                        value: e.publicId,
                        label: activityName(e.publicId),
                      })),
                  ],
                },
              ]}
              documents={[]}
              onSave={(input, expected, key) => {
                const saved = fulfilmentRepository.activity(
                  row.publicId,
                  {
                    ...input,
                    relatedActivityId:
                      input.relatedActivityId === "none"
                        ? undefined
                        : input.relatedActivityId,
                    correctionOf:
                      input.correctionOf === "none"
                        ? undefined
                        : input.correctionOf,
                  },
                  expected,
                  context,
                  key,
                );
                router.replace(
                  pageRegistry.build("pharmacy.fulfilmentHistory", {
                    fulfilment: row.publicId,
                  }),
                );
                return saved.events.length;
              }}
            />
          </FormSection>
        </div>
      )}
    </PageLayout>
  );
}
