"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { clinicalStore } from "./local-repository";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { Checkbox } from "@rikuj/ui/checkbox";
import { SelectionChip, StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import {
  prescriptionLineFields,
  type PrescriptionView,
  type PrescriptionVersionView,
} from "@rikuj/care-contracts/prescription-view";
import { formatInstant } from "@rikuj/values/instant";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useLocalActionContext } from "../local/use-action-context";
import { patientStore } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import {
  prescriptionStore,
  prescriptionRepository,
} from "./prescription-repository";
export function PrescriptionDetail({
  publicId,
  versionNumber,
  section = "overview",
}: {
  publicId: string;
  versionNumber?: string;
  section?: "overview" | "versions";
}) {
  const w = useWorkspace();
  const state = prescriptionStore.useValue();
  const patients = patientStore.useValue();
  const catalogue = directoryStore.useValue();
  const clinical = clinicalStore.useValue();
  const router = useRouter();
  const record = state.prescriptions.find(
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
      <UnavailablePage title="Prescription Not Available In This Workspace" />
    );
  if (
    versionNumber &&
    (!/^[1-9]\d*$/.test(versionNumber) ||
      !record.versions.some((row) => String(row.version) === versionNumber))
  )
    return (
      <UnavailablePage title="Prescription Version Not Available In This Workspace" />
    );
  const version =
    record.versions.find((row) => String(row.version) === versionNumber) ??
    record.versions.at(-1)!;
  const linkedContact = clinical.consultations.find(
    (row) =>
      row.publicId === version.data.consultationId &&
      row.patientId === record.patientId &&
      row.organizationId === record.organizationId &&
      row.facilityId === record.facilityId,
  );
  const latest = record.versions.at(-1)!;
  const lastIssued = record.versions.filter((row) => row.issued).at(-1);
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={record.publicId}
        title={patientDisplayName(patient)}
        actions={
          record.authorId === w.profile.id ? (
            <Button asChild className="hidden lg:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("clinical.prescriptionEdit", {
                  prescription: record.publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Prescription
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
            {record.authorId === w.profile.id && (
              <DropdownMenuItem asChild className="lg:hidden">
                <WorkspaceLink
                  href={pageRegistry.build("clinical.prescriptionEdit", {
                    prescription: record.publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Prescription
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
              label="Prescription Version"
              value={String(version.version)}
              options={record.versions.map((row) => ({
                value: String(row.version),
                label: `Version ${row.version} · ${row.issued ? "Issued" : "Draft"}`,
              }))}
              onValueChange={(value) =>
                router.push(
                  pageRegistry.build("clinical.prescriptionVersion", {
                    prescription: record.publicId,
                    version: value,
                  }),
                )
              }
            />
          </div>
          {version.issued &&
            lastIssued &&
            lastIssued.version > version.version && (
              <p className="text-sm font-medium text-amber-800">
                A Newer Issued Version Exists: {lastIssued.version}
              </p>
            )}
          <FormSection title="Prescription Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">State</dt>
                <dd className="mt-1">
                  {" "}
                  <StatusBadge tone={version.issued ? "success" : "neutral"}>
                    {version.issued ? "Issued" : "Draft"}
                  </StatusBadge>
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Related Consultation</dt>
                <dd className="mt-1">
                  {linkedContact ? (
                    <WorkspaceLink
                      className="text-primary hover:underline"
                      href={pageRegistry.build("clinical.detail", {
                        consultation: linkedContact.publicId,
                      })}
                    >
                      Started{" "}
                      {formatInstant(
                        linkedContact.startedAt,
                        w.facility.timezone,
                      )}
                    </WorkspaceLink>
                  ) : version.data.consultationId ? (
                    "Consultation Unavailable"
                  ) : (
                    "Not Linked"
                  )}
                </dd>
              </div>
              {[
                ["Authoring Date", formatCivilDate(version.data.authoredOn)],
                [
                  "Prescriber",
                  profiles.find((profile) => profile.id === record.authorId)
                    ?.name ?? "Prescribing Account Unavailable",
                ],

                [
                  "Recorded At",
                  formatInstant(version.recordedAt, w.facility.timezone),
                ],
                [
                  "Revision Reason",
                  version.data.revisionReason ?? "Initial Draft",
                ],
                [
                  "Issued At",
                  version.issued
                    ? formatInstant(version.issued.at, w.facility.timezone)
                    : "Not Issued",
                ],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                </div>
              ))}
            </dl>
          </FormSection>
          {version.data.items.map((item) => (
            <FormSection key={item.lineId} title={item.medicationText}>
              <dl className="grid gap-4 text-sm sm:grid-cols-2">
                {prescriptionLineFields
                  .filter(
                    (field) =>
                      field.key !== "medicationText" &&
                      item[field.key] !== undefined,
                  )
                  .map((field) => (
                    <div
                      key={field.key}
                      className={
                        field.key === "directionsText"
                          ? "sm:col-span-2"
                          : undefined
                      }
                    >
                      <dt className="text-muted-foreground">{field.label}</dt>
                      <dd className="mt-1 whitespace-pre-wrap">
                        {item[field.key] ?? "Not Recorded"}
                      </dd>
                    </div>
                  ))}
                {item.productId && (
                  <div>
                    <dt className="text-muted-foreground">
                      Catalogue Reference
                    </dt>
                    <dd>
                      {catalogue.entries.find(
                        (row) =>
                          row.publicId === item.productId &&
                          row.kind === "products" &&
                          row.organizationId === record.organizationId &&
                          row.facilityIds.includes(record.facilityId),
                      )?.name ?? "Product Unavailable"}
                    </dd>
                  </div>
                )}
              </dl>
            </FormSection>
          ))}
          {!version.issued &&
            version.version === latest.version &&
            record.authorId === w.profile.id && (
              <PrescriptionIssue
                key={`${record.publicId}/${version.version}`}
                record={record}
                version={version}
              />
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
                  href={pageRegistry.build("clinical.prescriptionVersion", {
                    prescription: record.publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.issued ? "Issued" : "Draft"} · ${v.data.items.length} Items`,
              recorded: formatInstant(v.recordedAt, w.facility.timezone),
              reason: v.data.revisionReason ?? "Initial Draft",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
function PrescriptionIssue({
  record,
  version,
}: {
  record: PrescriptionView;
  version: PrescriptionVersionView;
}) {
  const context = useLocalActionContext();
  const [reviewed, setReviewed] = useState(false);
  const [error, setError] = useState("");
  const [key] = useState(() => crypto.randomUUID());
  return (
    <FormSection title="Review And Issue">
      {error && <ErrorState title={error} />}
      <label className="flex items-center gap-2 text-sm">
        <Checkbox
          checked={reviewed}
          onCheckedChange={(value) => setReviewed(value === true)}
        />
        I Reviewed This Exact Draft
      </label>
      <FormActions>
        <Button
          disabled={!reviewed}
          onClick={() => {
            try {
              prescriptionRepository.issue(
                record.publicId,
                version.version,
                reviewed,
                context,
                key,
              );
              setError("");
            } catch (e) {
              setError(
                e instanceof Error
                  ? e.message
                  : "Unable To Record Prescription Issue",
              );
            }
          }}
        >
          Issue Version {version.version}
        </Button>
      </FormActions>
    </FormSection>
  );
}
