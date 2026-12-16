"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { clinicalStore } from "./local-repository";
import { useRouter } from "next/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { workCompletionLabels } from "@rikuj/care-contracts/performed-work-view";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { documentStore } from "../documents/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { performedWorkStore } from "./performed-work-repository";
export function PerformedWorkDetail({
  publicId,
  versionNumber,
  section = "overview",
}: {
  publicId: string;
  versionNumber?: string;
  section?: "overview" | "versions";
}) {
  const w = useWorkspace();
  const state = performedWorkStore.useValue();
  const patients = patientStore.useValue();
  const documents = documentStore.useValue();
  const clinical = clinicalStore.useValue();
  const router = useRouter();
  const record = state.records.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id,
  );
  const patient = patients.patients.find(
    (row) =>
      row.publicId === record?.patientId &&
      row.organizationId === w.organization.id &&
      row.facilityIds.includes(w.facility.id),
  );
  if (!record || !patient)
    return (
      <UnavailablePage title="Work Record Not Available In This Workspace" />
    );
  if (
    versionNumber &&
    (!/^[1-9]\d*$/.test(versionNumber) ||
      !record.versions.some((row) => String(row.version) === versionNumber))
  )
    return (
      <UnavailablePage title="Work Version Not Available In This Workspace" />
    );
  const version =
    record.versions.find((row) => String(row.version) === versionNumber) ??
    record.versions.at(-1)!;
  const data = version.data;
  const contact = clinical.consultations.find(
    (row) =>
      row.publicId === data.consultationId &&
      row.patientId === record.patientId &&
      row.organizationId === record.organizationId &&
      row.facilityId === record.facilityId,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={record.publicId}
        title={data.name}
        actions={
          record.authorId === w.profile.id ? (
            <Button asChild className="hidden lg:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("clinical.workEdit", {
                  work: record.publicId,
                })}
              >
                <ActionIcon intent="correction" />
                Add Correction
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.care", {
                  patient: record.patientId,
                })}
              >
                <ActionIcon intent="history" />
                Clinical History
              </WorkspaceLink>
            </DropdownMenuItem>
            {w.displayContext.capabilities.has("care.charge.prepare") &&
              (data.completion === "complete" ||
                data.completion === "partial") && (
                <DropdownMenuItem asChild>
                  <WorkspaceLink
                    href={pageRegistry.build("finance.chargeForWork", {
                      work: record.publicId,
                    })}
                  >
                    <ActionIcon intent="prepare" />
                    Prepare Charge From Latest Work
                  </WorkspaceLink>
                </DropdownMenuItem>
              )}
            {record.authorId === w.profile.id && (
              <DropdownMenuItem asChild className="lg:hidden">
                <WorkspaceLink
                  href={pageRegistry.build("clinical.workEdit", {
                    work: record.publicId,
                  })}
                >
                  <ActionIcon intent="correction" />
                  Add Correction
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
          </>
        }
      />
      {section === "overview" && (
        <>
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <SelectionChip
              label="Work Record Version"
              value={String(version.version)}
              options={record.versions.map((row) => ({
                value: String(row.version),
                label: `Version ${row.version}`,
              }))}
              onValueChange={(value) =>
                router.push(
                  pageRegistry.build("clinical.workVersion", {
                    work: record.publicId,
                    version: value,
                  }),
                )
              }
            />
          </div>
          <FormSection title="Work Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Completion</dt>
                <dd className="mt-1">
                  {" "}
                  <StatusBadge
                    tone={
                      data.completion === "complete"
                        ? "success"
                        : data.completion === "partial"
                          ? "warning"
                          : "neutral"
                    }
                  >
                    {workCompletionLabels[data.completion]}
                  </StatusBadge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Related Consultation</dt>
                <dd className="mt-1">
                  {contact ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.detail", {
                        consultation: contact.publicId,
                      })}
                    >
                      Started{" "}
                      {formatInstant(contact.startedAt, w.facility.timezone)}
                    </WorkspaceLink>
                  ) : data.consultationId ? (
                    "Consultation Unavailable"
                  ) : (
                    "Not Linked"
                  )}
                </dd>
              </div>
              {[
                ["Patient", patientDisplayName(patient)],

                [
                  "Actual Performer",
                  data.performerId
                    ? (profiles.find(
                        (profile) => profile.id === data.performerId,
                      )?.name ?? "Performer Account Unavailable")
                    : (data.performerLabel ??
                      (data.performerUnknownReason
                        ? `Unknown: ${data.performerUnknownReason}`
                        : "Not Recorded")),
                ],
                [
                  "Source Date From",
                  data.occurredFrom
                    ? formatCivilDate(data.occurredFrom)
                    : "Not Recorded",
                ],
                [
                  "Source Date Through",
                  data.occurredThrough
                    ? formatCivilDate(data.occurredThrough)
                    : "Not Recorded",
                ],
                ["Timing Context", data.timingSourceText ?? "Not Recorded"],
                [
                  "Quantity",
                  data.quantity !== undefined
                    ? `${data.quantity} ${data.quantityUnit ?? ""}`
                    : "Not Recorded",
                ],
                [
                  "Recorded By",
                  profiles.find((profile) => profile.id === version.recordedBy)
                    ?.name ?? "Recording Account Unavailable",
                ],
                [
                  "Recorded At",
                  formatInstant(version.recordedAt, w.facility.timezone),
                ],
                [
                  "Correction Reason",
                  data.correctionReason ?? "Original Account",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap break-words">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </FormSection>
          <FormSection title="Actual Work And Known Limits">
            <p className="whitespace-pre-wrap text-sm">
              {data.actualScopeText}
            </p>
          </FormSection>
          <FormSection title="Source Account">
            <p className="whitespace-pre-wrap text-sm">{data.sourceContext}</p>
            {data.documentIds.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {data.documentIds.map((id) => (
                  <Button key={id} asChild variant="outline" size="sm">
                    <WorkspaceLink
                      href={pageRegistry.build("records.document", {
                        document: id,
                      })}
                    >
                      {documents.documents.find(
                        (row) =>
                          row.publicId === id &&
                          row.organizationId === record.organizationId &&
                          row.facilityId === record.facilityId &&
                          row.patientId === record.patientId,
                      )?.name ?? id}
                    </WorkspaceLink>
                  </Button>
                ))}
              </div>
            )}
          </FormSection>
          {data.planLinks.length > 0 && (
            <FormSection title="Exact Plan Associations">
              {data.planLinks.map((link, index) => (
                <article
                  key={index}
                  className="grid gap-3 rounded-md border p-4 text-sm"
                >
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("clinical.planVersion", {
                      plan: link.planId,
                      version: String(link.planVersion),
                    })}
                  >
                    Plan Version {link.planVersion}
                  </WorkspaceLink>
                  <p>
                    {" "}
                    {link.purpose === "instruction_used"
                      ? "Instruction Used At The Time"
                      : "Retrospective Reference"}
                  </p>
                  <p className="whitespace-pre-wrap">
                    {link.fulfilledScopeText}
                  </p>
                  <p className="whitespace-pre-wrap text-muted-foreground">
                    {link.associationBasis}
                  </p>
                </article>
              ))}
            </FormSection>
          )}
        </>
      )}
      {section === "versions" && (
        <FormSection title="Versions">
          <RecordVersionList
            entries={[...record.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("clinical.workVersion", {
                    work: record.publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description:
                v.data.name + " · " + workCompletionLabels[v.data.completion],
              recorded: formatInstant(v.recordedAt, w.facility.timezone),
              reason: v.data.correctionReason ?? "Original Account",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
