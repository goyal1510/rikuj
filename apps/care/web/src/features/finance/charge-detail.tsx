"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { billDraftStore } from "./bill-repository";
import { chargeBillVersions } from "./charge-bill-projection";
import { profiles } from "../../config/workspace";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { chargeFields } from "@rikuj/care-contracts/billing-preparation-view";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { workCompletionLabels } from "@rikuj/care-contracts/performed-work-view";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { pageRegistry } from "../../config/navigation";
import { chargeStore, chargeReviewContext } from "./charge-repository";
export function ChargeDetail({
  publicId,
  version,
  section = "overview",
}: {
  publicId: string;
  version?: number;
  section?: "overview" | "work" | "history" | "bills";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = chargeStore.useValue(),
    billState = billDraftStore.useValue(),
    patients = patientStore.useValue(),
    workState = performedWorkStore.useValue();
  const row = state.charges.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = patientInScope(patients.patients, row?.patientId, context);
  const current =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  const pageKey =
    version !== undefined
      ? section === "work"
        ? "finance.chargeVersionWork"
        : section === "bills"
          ? "finance.chargeVersionBills"
          : "finance.chargeVersion"
      : section === "work"
        ? "finance.chargeWork"
        : section === "bills"
          ? "finance.chargeBills"
          : section === "history"
            ? "finance.chargeHistory"
            : "finance.charge";
  if (
    !row ||
    !patient ||
    !current ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Charge Version Not Available In This Workspace" />
    );
  const work = workState.records.find(
    (r) =>
      r.publicId === current.data.workId &&
      r.patientId === row.patientId &&
      inLocalScope(r, context),
  );
  const source = work?.versions.find(
    (v) => v.version === current.data.workVersion,
  );
  const notes =
    current.version === row.versions.at(-1)!.version
      ? chargeReviewContext(row)
      : [];
  const bills = chargeBillVersions(row, current.version, billState.bills);
  const recording = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          version === undefined &&
          pageRegistry.isVisible("finance.chargeEdit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.chargeEdit", {
                  charge: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Charge
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {version !== undefined &&
              pageRegistry.isVisible(
                "finance.chargeEdit",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.chargeEdit", {
                      charge: publicId,
                    })}
                  >
                    <ActionIcon intent="edit" />
                    Revise Latest Charge
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("finance.chargeHistory", {
                    charge: publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Open Version History
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {version === undefined &&
              pageRegistry.isVisible(
                "finance.billForCharge",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.billForCharge", {
                      charge: publicId,
                    })}
                  >
                    <ActionIcon intent="prepare" />
                    Prepare Bill From Latest Charge
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
          </>
        }
      />
      <FormSection title="Charge Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            {
              key: "description",
              label: "Charge Description",
              value: current.data.description,
            },
            { key: "version", label: "Version", value: current.version },
            {
              key: "amount",
              label: "Stated Line Amount",
              value:
                current.data.lineAmount === undefined
                  ? `Not Established · ${current.data.currency}`
                  : `${current.data.lineAmount} ${current.data.currency}`,
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Charge Context">
            <RecordFieldList
              fields={[
                ...chargeFields
                  .filter(
                    (field) =>
                      !["description", "lineAmount", "currency"].includes(
                        field.key,
                      ) && current.data[field.key] !== undefined,
                  )
                  .map((field) => ({
                    key: field.key,
                    label: field.label,
                    value: current.data[field.key],
                  })),
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recording(current),
                },
              ]}
            />
          </FormSection>
          {notes.length > 0 && (
            <FormSection title="Current Charge Review">
              <ul className="grid gap-2 text-sm">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </FormSection>
          )}
        </>
      )}
      {section === "work" && (
        <FormSection title="Exact Recorded Work Source">
          <RecordFieldList
            fields={[
              {
                key: "source",
                label: "Recorded Work And Version",
                value:
                  source &&
                  pageRegistry.isVisible(
                    "clinical.workVersion",
                    w.displayContext,
                  ) ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.workVersion", {
                        work: current.data.workId,
                        version: String(current.data.workVersion),
                      })}
                    >
                      {source.data.name} · Version {source.version}
                    </WorkspaceLink>
                  ) : (
                    "Exact Work Version Not Currently Available"
                  ),
              },
              {
                key: "completion",
                label: "Source Completion",
                value: source
                  ? workCompletionLabels[source.data.completion]
                  : "Not Available",
              },
              {
                key: "scope",
                label: "Source Actual Scope",
                value:
                  source?.data.actualScopeText ?? "Not Currently Available",
              },
              {
                key: "basis",
                label: "Charge Association Basis",
                value: current.data.workAssociationBasis,
              },
            ]}
          />
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Charge Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((value) => ({
              key: String(value.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("finance.chargeVersion", {
                    charge: publicId,
                    version: String(value.version),
                  })}
                >
                  Version {value.version}
                </WorkspaceLink>
              ),
              description: value.data.description,
              reason: value.data.changeReason ?? "Initial Charge Draft",
              recorded: recording(value),
            }))}
          />
        </FormSection>
      )}
      {section === "bills" && (
        <FormSection
          title={`Bill Versions Using Charge Version ${current.version}`}
        >
          {bills.length ? (
            <RecordVersionList
              entries={bills.map((entry) => ({
                key: `${entry.billId}:${entry.version.version}`,
                link: (
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("finance.billVersion", {
                      bill: entry.billId,
                      version: String(entry.version.version),
                    })}
                  >
                    Version {entry.version.version}
                  </WorkspaceLink>
                ),
                description: entry.version.data.title,
                reason: entry.version.frozen ? "Frozen Draft" : "Draft",
                recorded: recording(entry.version),
              }))}
            />
          ) : (
            <EmptyState title="No Bill Version Uses This Charge Version" />
          )}
        </FormSection>
      )}
    </PageLayout>
  );
}
