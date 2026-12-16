"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  patientDisplayName,
  patientInScope,
} from "@rikuj/care-contracts/patient-view";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { chargeStore } from "./charge-repository";
import {
  billDraftStore,
  billDraftRepository,
  billDraftTotal,
  billDraftReview,
  billReviewLabels,
} from "./bill-repository";
export function BillDetail({
  publicId,
  version,
  section = "overview",
}: {
  publicId: string;
  version?: number;
  section?: "overview" | "items" | "review" | "history";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = billDraftStore.useValue(),
    patients = patientStore.useValue();
  chargeStore.useValue();
  performedWorkStore.useValue();
  const [key] = useState(() => crypto.randomUUID()),
    [error, setError] = useState("");
  const row = state.bills.find(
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
        ? "finance.billVersionItems"
        : "finance.billVersion"
      : section === "items"
        ? "finance.billItems"
        : section === "review"
          ? "finance.billReview"
          : section === "history"
            ? "finance.billHistory"
            : "finance.bill";
  if (
    !row ||
    !patient ||
    !current ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Bill Draft Version Not Available In This Workspace" />
    );
  const latest = current.version === row.versions.at(-1)!.version;
  const notes = latest ? billDraftReview(row, context) : [];
  const total = billDraftTotal(current);
  const canPrepare = pageRegistry.isVisible(
    "finance.billEdit",
    w.displayContext,
  );
  const recorded = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          version === undefined && canPrepare ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.billEdit", {
                  bill: publicId,
                })}
              >
                <ActionIcon intent="create" />
                New Draft Version
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {version !== undefined && canPrepare && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("finance.billEdit", {
                    bill: publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Latest Draft
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {version !== undefined && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("finance.billHistory", {
                    bill: publicId,
                  })}
                >
                  <ActionIcon intent="history" />
                  Open Version History
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {version === undefined &&
              latest &&
              !current.frozen &&
              canPrepare && (
                <DropdownMenuItem
                  disabled={notes.length > 0}
                  onSelect={() => {
                    try {
                      billDraftRepository.freeze(
                        publicId,
                        current.version,
                        context,
                        `${key}:${current.version}`,
                      );
                      setError("");
                    } catch (e) {
                      setError(
                        e instanceof Error
                          ? e.message
                          : "Unable To Freeze Draft",
                      );
                    }
                  }}
                >
                  <ActionIcon intent="freeze" />
                  Freeze For Review
                </DropdownMenuItem>
              )}
          </>
        }
      />
      {error && <ErrorState title={error} />}
      {section === "overview" && (
        <>
          <FormSection title="Bill Draft Information">
            <RecordFieldList
              fields={[
                {
                  key: "patient",
                  label: "Patient",
                  value: (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("patient.detail", {
                        patient: row.patientId,
                      })}
                    >
                      {patientDisplayName(patient)}
                    </WorkspaceLink>
                  ),
                },
                {
                  key: "title",
                  label: "Draft Title",
                  value: current.data.title,
                },
                { key: "version", label: "Version", value: current.version },
                {
                  key: "state",
                  label: "Review State",
                  value: (
                    <StatusBadge tone={current.frozen ? "success" : "neutral"}>
                      {current.frozen ? "Frozen For Review" : "Draft"}
                    </StatusBadge>
                  ),
                },
                {
                  key: "total",
                  label: "Selected Charge Total",
                  value:
                    total !== undefined
                      ? `${total} ${current.data.currency}`
                      : `Not Established · ${current.data.currency}`,
                },
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recorded(current),
                },
                ...(current.frozen
                  ? [
                      {
                        key: "frozen",
                        label: "Frozen",
                        value: recorded(current.frozen),
                      },
                    ]
                  : []),
              ]}
            />
          </FormSection>
          <FormSection title="Draft Scope">
            <p className="whitespace-pre-wrap text-sm">
              {current.data.scopeContext}
            </p>
          </FormSection>
        </>
      )}
      {section === "items" && (
        <FormSection title="Captured Bill Items">
          {current.lines.map((line) => (
            <article
              key={line.chargeId}
              className="grid gap-4 rounded-md border p-4 text-sm"
            >
              <h3 className="font-medium">{line.description}</h3>
              <RecordFieldList
                fields={[
                  {
                    key: "amount",
                    label: "Stated Line Amount",
                    value:
                      line.lineAmount !== undefined
                        ? `${line.lineAmount} ${line.currency}`
                        : `Not Established · ${line.currency}`,
                  },
                  {
                    key: "charge",
                    label: "Charge Source",
                    value: (
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("finance.chargeVersion", {
                          charge: line.chargeId,
                          version: String(line.chargeVersion),
                        })}
                      >
                        {line.description} · Version {line.chargeVersion}
                      </WorkspaceLink>
                    ),
                  },
                  {
                    key: "work",
                    label: "Recorded Work Source",
                    value: (
                      <WorkspaceLink
                        className="text-primary hover:underline"
                        href={pageRegistry.build("clinical.workVersion", {
                          work: line.workId,
                          version: String(line.workVersion),
                        })}
                      >
                        Recorded Work · Version {line.workVersion}
                      </WorkspaceLink>
                    ),
                  },
                  {
                    key: "amountBasis",
                    label: "Amount Basis",
                    value: line.amountBasis ?? "Not Established",
                  },
                  {
                    key: "association",
                    label: "Work And Charge Association Basis",
                    value: line.workAssociationBasis,
                  },
                ]}
              />
            </article>
          ))}
        </FormSection>
      )}
      {section === "review" && (
        <FormSection title="Current Source Review">
          {latest ? (
            notes.length ? (
              notes.map((note) => (
                <p
                  key={note}
                  className="rounded-md border border-warning/30 bg-warning/10 p-3 text-sm"
                >
                  {billReviewLabels(row, [note])[0]}
                </p>
              ))
            ) : (
              <p className="text-sm">No Open Source Review Items</p>
            )
          ) : (
            <p className="text-sm">
              Open The Current Draft To Review Current Sources
            </p>
          )}
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Bill Draft Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("finance.billVersion", {
                    bill: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: (
                <>
                  <span>{v.data.title}</span>
                  <div className="mt-2">
                    <StatusBadge tone={v.frozen ? "success" : "neutral"}>
                      {v.frozen ? "Frozen For Review" : "Draft"}
                    </StatusBadge>
                  </div>
                </>
              ),
              recorded: recorded(v),
              reason: v.data.changeReason ?? "Initial Draft",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
