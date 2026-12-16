"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { clinicalStore } from "./local-repository";
import { useRouter } from "next/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { Button } from "@rikuj/ui/button";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { SelectionChip } from "@rikuj/ui/chips";
import { UnavailablePage } from "@rikuj/ui/page-state";
import {
  Table,
  TableHeader,
  TableHead,
  TableRow,
  TableBody,
  TableCell,
} from "@rikuj/ui/table";
import { formatInstant } from "@rikuj/values/instant";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { performedWorkStore } from "./performed-work-repository";
import { planStore } from "./plan-repository";
export function PlanDetail({
  publicId,
  versionNumber,
  section = "overview",
}: {
  publicId: string;
  versionNumber?: string;
  section?: "overview" | "versions" | "work";
}) {
  const w = useWorkspace();
  const state = planStore.useValue();
  const actual = performedWorkStore.useValue();
  const patients = patientStore.useValue();
  const catalogue = directoryStore.useValue();
  const clinical = clinicalStore.useValue();
  const router = useRouter();
  const plan = state.plans.find(
    (row) =>
      row.publicId === publicId &&
      row.organizationId === w.organization.id &&
      row.facilityId === w.facility.id,
  );
  const patient = patients.patients.find(
    (row) =>
      row.publicId === plan?.patientId &&
      row.organizationId === w.organization.id &&
      row.facilityIds.includes(w.facility.id),
  );
  if (!plan || !patient)
    return <UnavailablePage title="Plan Not Available In This Workspace" />;
  if (
    versionNumber &&
    (!/^[1-9]\d*$/.test(versionNumber) ||
      !plan.versions.some((row) => String(row.version) === versionNumber))
  )
    return (
      <UnavailablePage title="Plan Version Not Available In This Workspace" />
    );
  const version =
    plan.versions.find((row) => String(row.version) === versionNumber) ??
    plan.versions.at(-1)!;
  const contact = clinical.consultations.find(
    (row) =>
      row.publicId === version.consultationId &&
      row.patientId === plan.patientId &&
      row.organizationId === plan.organizationId &&
      row.facilityId === plan.facilityId,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={plan.publicId}
        title={version.title}
        actions={
          plan.authorId === w.profile.id ? (
            <Button asChild className="hidden lg:inline-flex">
              <WorkspaceLink
                href={pageRegistry.build("clinical.planedit", {
                  plan: plan.publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Plan
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.plans", {
                  patient: plan.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Patient Plans
              </WorkspaceLink>
            </DropdownMenuItem>
            {w.displayContext.capabilities.has("care.estimate.prepare") && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("finance.estimateForPlan", {
                    plan: plan.publicId,
                    version: String(version.version),
                  })}
                >
                  <ActionIcon intent="prepare" />
                  Prepare Estimate
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            {plan.authorId === w.profile.id && (
              <DropdownMenuItem asChild className="lg:hidden">
                <WorkspaceLink
                  href={pageRegistry.build("clinical.planedit", {
                    plan: plan.publicId,
                  })}
                >
                  <ActionIcon intent="edit" />
                  Revise Plan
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
              label="Plan Version"
              value={String(version.version)}
              options={plan.versions.map((row) => ({
                value: String(row.version),
                label: `Version ${row.version}`,
              }))}
              onValueChange={(value) =>
                router.push(
                  pageRegistry.build("clinical.planVersion", {
                    plan: plan.publicId,
                    version: value,
                  }),
                )
              }
            />
          </div>
          <FormSection title="Plan Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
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
                  ) : version.consultationId ? (
                    "Consultation Unavailable"
                  ) : (
                    "Not Linked"
                  )}
                </dd>
              </div>
              {[
                ["Patient", patientDisplayName(patient)],
                ["Plan", version.title],
                ["State", "Draft"],

                [
                  "Recorded By",
                  profiles.find((profile) => profile.id === version.recordedBy)
                    ?.name ?? "Recording Account Unavailable",
                ],
                [
                  "Recorded At",
                  formatInstant(version.recordedAt, w.facility.timezone),
                ],
                ["Revision Reason", version.revisionReason ?? "Initial Draft"],
              ].map(([label, value]) => (
                <div key={label}>
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                </div>
              ))}
            </dl>
          </FormSection>
          <FormSection title="Proposed Work">
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Planned Work</TableHead>
                    <TableHead>Catalogue Service</TableHead>
                    <TableHead>Target Or Scope</TableHead>
                    <TableHead>Instructions</TableHead>
                    <TableHead>Replaces Intent</TableHead>
                    <TableHead>Work</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {version.items.map((item) => (
                    <TableRow key={item.intentId}>
                      <TableCell>{item.name}</TableCell>
                      <TableCell>
                        {item.serviceId
                          ? (catalogue.entries.find(
                              (row) =>
                                row.publicId === item.serviceId &&
                                row.organizationId === plan.organizationId &&
                                row.kind === "services",
                            )?.name ?? "Service Unavailable")
                          : "Not Linked"}
                      </TableCell>
                      <TableCell>{item.targetText ?? "Not Recorded"}</TableCell>
                      <TableCell className="whitespace-pre-wrap">
                        {item.instructions ?? "Not Recorded"}
                      </TableCell>
                      <TableCell>
                        {item.replacesIntentId
                          ? (plan.versions
                              .filter(
                                (candidate) =>
                                  candidate.version < version.version,
                              )
                              .flatMap((candidate) => candidate.items)
                              .slice()
                              .reverse()
                              .find(
                                (candidate) =>
                                  candidate.intentId === item.replacesIntentId,
                              )?.name ?? "Earlier Planned Work")
                          : "—"}
                      </TableCell>
                      <TableCell>
                        {w.profile.id === "doctor" && (
                          <Button asChild variant="outline" size="sm">
                            <WorkspaceLink
                              href={pageRegistry.build(
                                "clinical.recordPlanWork",
                                {
                                  plan: plan.publicId,
                                  version: String(version.version),
                                  item: item.versionId,
                                },
                              )}
                            >
                              Record Work
                            </WorkspaceLink>
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </FormSection>
        </>
      )}
      {section === "versions" && (
        <FormSection title="Plan Versions">
          <RecordVersionList
            entries={[...plan.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("clinical.planVersion", {
                    plan: plan.publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: v.title + " · " + v.items.length + " Planned Items",
              recorded: formatInstant(v.recordedAt, w.facility.timezone),
              reason: v.revisionReason ?? "Initial Draft",
            }))}
          />
        </FormSection>
      )}
      {section === "work" && (
        <>
          {!actual.records.some(
            (r) =>
              r.organizationId === plan.organizationId &&
              r.facilityId === plan.facilityId &&
              r.patientId === plan.patientId &&
              r.versions
                .at(-1)!
                .data.planLinks.some((l) => l.planId === plan.publicId),
          ) && <EmptyState title="No Related Work Recorded" />}
          {actual.records.some(
            (row) =>
              row.patientId === plan.patientId &&
              row.organizationId === plan.organizationId &&
              row.facilityId === plan.facilityId &&
              row.versions
                .at(-1)!
                .data.planLinks.some((link) => link.planId === plan.publicId),
          ) && (
            <FormSection title="Related Actual Work">
              {actual.records
                .filter(
                  (row) =>
                    row.patientId === plan.patientId &&
                    row.organizationId === plan.organizationId &&
                    row.facilityId === plan.facilityId &&
                    row.versions
                      .at(-1)!
                      .data.planLinks.some(
                        (link) => link.planId === plan.publicId,
                      ),
                )
                .map((row) => (
                  <article
                    key={row.publicId}
                    className="grid gap-2 rounded-md border p-4 text-sm"
                  >
                    <WorkspaceLink
                      className="font-medium text-primary hover:underline"
                      href={pageRegistry.build("clinical.workrecord", {
                        work: row.publicId,
                      })}
                    >
                      {row.versions.at(-1)!.data.name}
                    </WorkspaceLink>
                    {row.versions
                      .at(-1)!
                      .data.planLinks.filter(
                        (link) => link.planId === plan.publicId,
                      )
                      .map((link, index) => (
                        <p key={index}>
                          Source Plan Version {link.planVersion}
                        </p>
                      ))}
                  </article>
                ))}
            </FormSection>
          )}
        </>
      )}
    </PageLayout>
  );
}
