"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  equipmentFields,
  equipmentActivityFields,
  equipmentActivityOptions,
  equipmentAvailabilityOptions,
  equipmentAvailability,
  type EquipmentInput,
  type EquipmentActivityInput,
  type EquipmentView,
} from "@rikuj/care-contracts/equipment-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { MetricCard } from "@rikuj/ui/dashboard";
import { SourceAccountHistory } from "../local/source-account-history";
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
import { directoryStore } from "../directories/local-repository";
import {
  equipmentStore,
  equipmentFor,
  equipmentRepository,
} from "./equipment-repository";
const href = (id: string) =>
  pageRegistry.build("support.equipmentUnit", { unit: id });
const helper = createColumnHelper<DataTableFeatures, EquipmentView>();
export function EquipmentList() {
  const context = useLocalActionContext(),
    state = equipmentStore.useValue(),
    w = useWorkspace();
  const rows = equipmentFor(state, context);
  const columns = helper.columns([
    helper.accessor("name", {
      header: "Equipment",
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
    helper.accessor("assetReference", {
      header: "Source Asset Reference",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    helper.accessor("serialNumber", {
      header: "Manufacturer Serial",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    helper.accessor("locationContext", {
      header: "Recorded Location",
      enableGrouping: true,
    }),
    helper.accessor(equipmentAvailability, {
      id: "availability",
      header: "Source Availability",
      enableGrouping: true,
      cell: ({ getValue }) => (
        <StatusBadge
          tone={
            getValue() === "Later Activity Needs Review" ? "warning" : "neutral"
          }
        >
          {getValue()}
        </StatusBadge>
      ),
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.equipment",
    [
      "name",
      "assetReference",
      "serialNumber",
      "locationContext",
      "availability",
    ],
    ["locationContext", "availability"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.equipment").title}
        actions={
          pageRegistry.isVisible("support.equipmentNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink href={pageRegistry.build("support.equipmentNew")}>
                <ActionIcon intent="record" />
                Record Equipment
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Equipment Units" value={rows.length} labelRows={2} />
        <MetricCard
          label="Later Activity Needs Review"
          value={
            rows.filter(
              (r) => equipmentAvailability(r) === "Later Activity Needs Review",
            ).length
          }
          labelRows={2}
        />
        <MetricCard
          label="Availability Not Established"
          value={
            rows.filter(
              (r) =>
                equipmentAvailability(r) === "Availability Not Established",
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={rows}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Equipment",
          assetReference: "Source Asset Reference",
          serialNumber: "Manufacturer Serial",
          locationContext: "Recorded Location",
          availability: "Source Availability",
        }}
      />
    </PageLayout>
  );
}
export function EquipmentForm() {
  const context = useLocalActionContext(),
    router = useRouter(),
    directory = directoryStore.useValue();
  const [values, setValues] = useState<EquipmentInput>({
    name: "",
    identityContext: "",
    locationContext: "",
    custodianContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = <K extends keyof EquipmentInput>(
    name: K,
    value: EquipmentInput[K],
  ) => {
    setValues({ ...values, [name]: value });
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const products = directory.entries.filter(
    (row) =>
      row.kind === "products" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.equipmentNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.equipmentNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = equipmentRepository.record(values, context, key);
            clear();
            setDirty(false);
            router.replace(href(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Equipment"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Physical Unit">
          <FormSelection
            name="product"
            label="Related Product Catalogue Entry"
            value={values.productId ?? "none"}
            options={[
              { value: "none", label: "No Catalogue Link" },
              ...products.map((product) => ({
                value: product.publicId,
                label: product.name + " · Revision " + product.revision,
              })),
            ]}
            onValueChange={(value) => {
              const product = products.find((row) => row.publicId === value);
              setValues({
                ...values,
                productId: product?.publicId,
                productRevision: product?.revision,
              });
              setDirty(true);
              setError("");
              setKey(crypto.randomUUID());
            }}
          />
          <ConfiguredFields
            fields={equipmentFields}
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
            <WorkspaceLink href={pageRegistry.build("support.equipment")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Equipment</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function EquipmentDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "original" | "catalogue" | "history" | "activity";
}) {
  const context = useLocalActionContext(),
    state = equipmentStore.useValue(),
    directory = directoryStore.useValue(),
    w = useWorkspace(),
    router = useRouter();
  const row = equipmentFor(state, context).find((r) => r.publicId === publicId);
  const pageKey =
    section === "original"
      ? "support.equipmentOriginal"
      : section === "catalogue"
        ? "support.equipmentCatalogue"
        : section === "history"
          ? "support.equipmentHistory"
          : section === "activity"
            ? "support.equipmentActivity"
            : "support.equipmentUnit";
  if (!row || !pageRegistry.isVisible(pageKey, w.displayContext))
    return <UnavailablePage title="Equipment Not Found In This Workspace" />;
  const product = row.productId
    ? directory.entries.find(
        (e) =>
          e.kind === "products" &&
          e.publicId === row.productId &&
          e.organizationId === row.organizationId &&
          e.facilityIds.includes(context.facilityId),
      )
    : undefined;
  const initialActivity: EquipmentActivityInput = {
    kind: "fault_report",
    scopeText: "",
    sourceAvailability: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
    documentIds: [],
  };
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={publicId}
        actions={
          section !== "activity" &&
          pageRegistry.isVisible(
            "support.equipmentActivity",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("support.equipmentActivity", {
                  unit: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Equipment Activity
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {section === "overview" && (
        <FormSection title="Equipment Information">
          <RecordFieldList
            fields={[
              { key: "name", label: "Equipment Name", value: row.name },
              {
                key: "availability",
                label: "Source Availability",
                value: (
                  <StatusBadge
                    tone={
                      equipmentAvailability(row) ===
                      "Later Activity Needs Review"
                        ? "warning"
                        : "neutral"
                    }
                  >
                    {equipmentAvailability(row)}
                  </StatusBadge>
                ),
              },
              {
                key: "identity",
                label: "Unit Identity And Uncertainty",
                value: row.identityContext,
              },
              {
                key: "location",
                label: "Original Recorded Location",
                value: row.locationContext,
              },
              {
                key: "custody",
                label: "Original Custodian And Ownership Context",
                value: row.custodianContext,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "original" && (
        <FormSection title="Unit At Capture">
          <RecordFieldList
            fields={[
              ...equipmentFields.map((f) => ({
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
      {section === "catalogue" && (
        <FormSection title="Captured Catalogue Association">
          <RecordFieldList
            fields={[
              {
                key: "product",
                label: "Product At Capture",
                value: row.productName ?? "Not Linked",
              },
              {
                key: "revision",
                label: "Product Revision At Capture",
                value: row.productRevision ?? "Not Linked",
              },
              {
                key: "current",
                label: "Current Catalogue Record",
                value: product ? (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("directory.detail", {
                      kind: "products",
                      entry: product.publicId,
                    })}
                  >
                    {product.name} · Revision {product.revision}
                  </WorkspaceLink>
                ) : row.productId ? (
                  "Linked Product Unavailable In This Workspace"
                ) : (
                  "Not Linked"
                ),
              },
              {
                key: "review",
                label: "Catalogue Context",
                value: !row.productId
                  ? "Not Linked"
                  : !product
                    ? "Captured Association Retained; Current Product Unavailable"
                    : product.revision !== row.productRevision
                      ? "Product Catalogue Has A Newer Revision"
                      : "Selected Revision Is Current",
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <SourceAccountHistory
          entries={row.events}
          label={(kind) =>
            equipmentActivityOptions.find((o) => o.value === kind)?.label ??
            "Source Activity"
          }
          fields={(event) => [
            ...equipmentActivityFields.map((f) => ({
              key: f.key,
              label: f.label,
              value: event[f.key] ?? "Not Recorded",
            })),
            ...(event.sourceAvailability
              ? [
                  {
                    key: "availability",
                    label: "Reported Availability",
                    value:
                      equipmentAvailabilityOptions.find(
                        (o) => o.value === event.sourceAvailability,
                      )?.label ?? "Not Established",
                  },
                ]
              : []),
            ...sourceEvidenceFieldDefinitions.map((f) => ({
              key: f.key,
              label: f.label,
              value: event[f.key],
            })),
          ]}
        />
      )}
      {section === "activity" && (
        <FormSection title="Record Equipment Activity">
          <SourceActivityForm
            initialValue={initialActivity}
            eventCount={row.events.length}
            fieldDefinitions={equipmentActivityFields}
            extraFields={sourceEvidenceFieldDefinitions}
            selections={[
              {
                key: "sourceAvailability",
                label: "Reported Availability",
                options: equipmentAvailabilityOptions,
              },
            ]}
            options={equipmentActivityOptions}
            documents={[]}
            onSave={(input, expected, key) => {
              const saved = equipmentRepository.activity(
                publicId,
                input,
                expected,
                context,
                key,
              );
              router.replace(
                pageRegistry.build("support.equipmentHistory", {
                  unit: publicId,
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
