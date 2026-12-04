"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { EmptyState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { useState } from "react";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { SelectionChip } from "@rikuj/ui/chips";
import { FormSection } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { stayBedLabel } from "./hospital-history";
import {
  hospitalStore,
  hospitalRepository,
  currentBed,
  occupiedBy,
} from "./local-repository";
import { hospitalLabel } from "./presentation";
import { formatInstant } from "@rikuj/values/instant";
import { profiles } from "../../config/workspace";
export function HospitalDetail({ publicId }: { publicId: string }) {
  const w = useWorkspace();
  const context = {
    organizationId: w.organization.id,
    facilityId: w.facility.id,
    actorId: w.profile.id,
  };
  const state = hospitalStore.useValue();
  const patients = patientStore.useValue();
  const record = state.cases.find(
    (row) => row.publicId === publicId && inLocalScope(row, context),
  );
  const patient = patients.patients.find(
    (row) =>
      row.publicId === record?.patientId &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const [bedId, setBedId] = useState("");
  const [error, setError] = useState("");
  if (!record || !patient)
    return (
      <UnavailablePage title="Hospital Record Not Found In This Workspace" />
    );
  const admin = w.profile.id === "administrator";
  const nurse = w.profile.id === "nurse";
  const bed = currentBed(record);
  const allocation = record.bedAllocations.at(-1);
  const active = Boolean(record.admission && !record.departure);
  const run = (action: () => void) => {
    try {
      action();
      setError("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable To Update Stay");
    }
  };
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={record.publicId}
        title={patientDisplayName(patient)}
        secondaryActions={
          <DropdownMenuItem asChild>
            <WorkspaceLink
              href={pageRegistry.build("patient.detail", {
                patient: patient.publicId,
              })}
            >
              Open Patient
            </WorkspaceLink>
          </DropdownMenuItem>
        }
      />
      <FormSection title="Stay Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patientDisplayName(patient),
            },
            {
              key: "state",
              label: "State",
              value: (
                <StatusBadge
                  tone={
                    record.departure
                      ? "neutral"
                      : record.admission
                        ? "success"
                        : "warning"
                  }
                >
                  {hospitalLabel(record)}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {error && <ErrorState title={error} />}
      <div className="grid gap-5">
        <FormSection title="Admission">
          <p className="text-sm">{record.recommendation.source}</p>
          {record.recommendation.sourceName && (
            <dl className="grid gap-3 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-muted-foreground">Supplied By</dt>
                <dd>{record.recommendation.sourceName}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Source Timing</dt>
                <dd>{record.recommendation.sourceTimingText}</dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Supporting Evidence</dt>
                <dd className="whitespace-pre-wrap break-words">
                  {record.recommendation.evidence}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="text-muted-foreground">Recorded</dt>
                <dd>
                  {formatInstant(
                    record.recommendation.recordedAt,
                    w.facility.timezone,
                  )}{" "}
                  ·{" "}
                  {profiles.find(
                    (profile) =>
                      profile.id === record.recommendation.recordedBy,
                  )?.name ?? "Recorder Not Supplied"}
                </dd>
              </div>
            </dl>
          )}

          {record.admission ? (
            <p className="text-sm">
              Admission Recorded ·{" "}
              {formatInstant(record.admission.at, w.facility.timezone)}
            </p>
          ) : admin ? (
            <Button
              className="w-fit"
              onClick={() =>
                run(() => {
                  hospitalRepository.admit(publicId, context);
                })
              }
            >
              Record Actual Admission
            </Button>
          ) : (
            <StatusBadge tone="warning">Admission Not Recorded</StatusBadge>
          )}
        </FormSection>
        <FormSection title="Bed And Movement">
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-muted-foreground">Latest Allocation</dt>
              <dd>
                {allocation
                  ? stayBedLabel(
                      allocation.bedId,
                      state.beds,
                      context.facilityId,
                    )
                  : "Not Allocated"}
              </dd>
            </div>
            <div>
              <dt className="text-muted-foreground">Actual Bed Occupancy</dt>
              <dd>
                {bed
                  ? stayBedLabel(bed.bedId, state.beds, context.facilityId)
                  : record.departure && record.movements.length
                    ? "Vacated"
                    : "Not Recorded"}
              </dd>
            </div>
          </dl>
          {admin && active && (
            <div className="flex flex-wrap items-center gap-3">
              <SelectionChip
                label="Available Bed"
                value={bedId}
                options={state.beds
                  .filter(
                    (item) =>
                      item.facilityId === context.facilityId &&
                      item.readiness === "ready" &&
                      !occupiedBy(item.id, state.cases) &&
                      !state.cases.some(
                        (other) =>
                          other.publicId !== record.publicId &&
                          !other.departure &&
                          other.bedAllocations.at(-1)?.bedId === item.id,
                      ),
                  )
                  .map((item) => ({
                    value: item.id,
                    label: `${item.ward} · ${item.label}`,
                  }))}
                onValueChange={setBedId}
              />
              <Button
                variant="outline"
                disabled={!bedId}
                onClick={() =>
                  run(() => {
                    hospitalRepository.allocate(publicId, bedId, context);
                    setBedId("");
                  })
                }
              >
                {bed ? "Allocate Move Destination" : "Allocate Bed"}
              </Button>
              {allocation && allocation.bedId !== bed?.bedId && (
                <Button
                  onClick={() =>
                    run(() => {
                      hospitalRepository.arriveBed(publicId, context);
                    })
                  }
                >
                  Record Bed Arrival
                </Button>
              )}
            </div>
          )}
          <ol className="grid gap-2 text-sm">
            {record.movements.map((movement, index) => (
              <li key={index}>
                {stayBedLabel(movement.bedId, state.beds, context.facilityId)} ·{" "}
                {movement.toAt ? "Previous Occupancy" : "Current Occupancy"}
              </li>
            ))}
          </ol>
        </FormSection>
        <FormSection title="Nursing Receipt">
          {record.nursingReceipts.length ? (
            <ol className="grid gap-2 text-sm">
              {record.nursingReceipts.map((item, index) => (
                <li key={index}>
                  {stayBedLabel(item.bedId, state.beds, context.facilityId)} ·
                  Receipt Recorded By{" "}
                  {profiles.find((profile) => profile.id === item.actorId)
                    ?.name ?? "Recording Account Unavailable"}
                </li>
              ))}
            </ol>
          ) : (
            <EmptyState title="No Nursing Receipt Recorded" />
          )}
          {nurse && active && bed && (
            <Button
              className="w-fit"
              variant="outline"
              onClick={() =>
                run(() => {
                  hospitalRepository.receiveNursing(publicId, context);
                })
              }
            >
              Record Nursing Receipt
            </Button>
          )}
        </FormSection>
        <Button asChild variant="outline" className="w-fit">
          <WorkspaceLink href={pageRegistry.build("hospital.readiness")}>
            Open Bed Turnover And Readiness
          </WorkspaceLink>
        </Button>
      </div>
    </PageLayout>
  );
}
