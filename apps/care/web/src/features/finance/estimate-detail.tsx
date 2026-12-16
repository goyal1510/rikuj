"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { profiles } from "../../config/workspace";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  estimateFields,
  billingPriceFields,
} from "@rikuj/care-contracts/billing-preparation-view";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { planStore } from "../clinical/plan-repository";
import { pageRegistry } from "../../config/navigation";
import { estimateStore, estimateLineTotal } from "./estimate-repository";
export function EstimateDetail({
  publicId,
  version,
  section = "overview",
}: {
  publicId: string;
  version?: number;
  section?: "overview" | "items" | "history";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = estimateStore.useValue(),
    patients = patientStore.useValue(),
    plans = planStore.useValue();
  const row = state.estimates.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const patient = patientInScope(patients.patients, row?.patientId, context);
  const current =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  const pageKey =
    version !== undefined
      ? section === "items"
        ? "finance.estimateVersionItems"
        : "finance.estimateVersion"
      : section === "items"
        ? "finance.estimateItems"
        : section === "history"
          ? "finance.estimateHistory"
          : "finance.estimate";
  if (
    !row ||
    !patient ||
    !current ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Estimate Version Not Available In This Workspace" />
    );
  const total = estimateLineTotal(current);
  const recording = (v: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          version === undefined &&
          pageRegistry.isVisible("finance.estimateEdit", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.estimateEdit", {
                  estimate: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Estimate
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {version !== undefined &&
              pageRegistry.isVisible(
                "finance.estimateEdit",
                w.displayContext,
              ) && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.estimateEdit", {
                      estimate: publicId,
                    })}
                  >
                    <ActionIcon intent="edit" />
                    Revise Latest Estimate
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("finance.estimateHistory", {
                    estimate: publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Open Version History
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {pageRegistry.isVisible("patient.account", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("patient.account", {
                    patient: row.patientId,
                  })}
                >
                  <ActionIcon intent="open" />
                  Patient Account
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      <FormSection title="Estimate Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            { key: "title", label: "Estimate", value: current.data.title },
            { key: "version", label: "Version", value: current.version },
            {
              key: "context",
              label: "Record Context",
              value: "Draft Estimate",
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <FormSection title="Estimate Scope">
          <RecordFieldList
            fields={[
              ...estimateFields
                .filter(
                  (field) =>
                    field.key !== "title" &&
                    current.data[field.key] !== undefined,
                )
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value:
                    field.key === "validThrough"
                      ? formatCivilDate(current.data.validThrough!)
                      : current.data[field.key],
                })),
              {
                key: "sum",
                label: "Sum Of Stated Line Amounts",
                value:
                  total === undefined
                    ? "Not Established For All Items"
                    : `${total} ${current.data.currency}`,
              },
              { key: "recorded", label: "Recorded", value: recording(current) },
            ]}
          />
        </FormSection>
      )}
      {section === "items" &&
        current.data.items.map((item) => (
          <FormSection key={item.lineId} title={item.description}>
            {item.lineAmount === undefined && (
              <StatusBadge tone="warning">Amount Not Established</StatusBadge>
            )}
            <RecordFieldList
              fields={billingPriceFields
                .filter(
                  (field) =>
                    field.key !== "description" &&
                    item[field.key] !== undefined,
                )
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: item[field.key],
                }))}
            />
            {item.planLinks.map((link) => {
              const plan = plans.plans.find(
                (r) =>
                  r.publicId === link.planId &&
                  r.patientId === row.patientId &&
                  inLocalScope(r, context),
              );
              const original = plan?.versions
                .find((v) => v.version === link.planVersion)
                ?.items.find((i) => i.versionId === link.itemVersionId);
              return (
                <div
                  key={`${link.planId}:${link.planVersion}:${link.itemVersionId}`}
                  className="mt-4 grid gap-2 text-sm"
                >
                  {original &&
                  pageRegistry.isVisible(
                    "clinical.planVersion",
                    w.displayContext,
                  ) ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.planVersion", {
                        plan: link.planId,
                        version: String(link.planVersion),
                      })}
                    >
                      {original.name} · Plan Version {link.planVersion}
                    </WorkspaceLink>
                  ) : (
                    <p>Linked Planned Item Not Currently Available</p>
                  )}
                  <p className="whitespace-pre-wrap break-words">
                    {link.associationBasis}
                  </p>
                </div>
              );
            })}
          </FormSection>
        ))}
      {section === "history" && (
        <FormSection title="Estimate Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((value) => ({
              key: String(value.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("finance.estimateVersion", {
                    estimate: publicId,
                    version: String(value.version),
                  })}
                >
                  Version {value.version}
                </WorkspaceLink>
              ),
              description: value.data.title,
              reason: value.data.changeReason ?? "Initial Estimate Draft",
              recorded: recording(value),
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
