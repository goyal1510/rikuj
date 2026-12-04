"use client";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection } from "@rikuj/ui/form-layout";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { MetricCard } from "@rikuj/ui/dashboard";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import {
  hospitalStore,
  hospitalRepository,
  occupiedBy,
} from "./local-repository";
export function HospitalBedBoard({
  ward,
  readinessOnly = false,
}: { ward?: string; readinessOnly?: boolean } = {}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = hospitalStore.useValue(),
    patients = patientStore.useValue(),
    [error, setError] = useState("");
  const cases = state.cases.filter((row) => inLocalScope(row, context)),
    beds = state.beds.filter(
      (bed) =>
        bed.facilityId === context.facilityId && (!ward || bed.ward === ward),
    );
  const key = ward
    ? "hospital.ward"
    : readinessOnly
      ? "hospital.readiness"
      : "hospital.wards";
  const occupant = (bedId: string) => occupiedBy(bedId, cases),
    allocation = (bedId: string) =>
      cases.find(
        (stay) =>
          !stay.departure && stay.bedAllocations.at(-1)?.bedId === bedId,
      );
  if (ward && !beds.length)
    return <UnavailablePage title="Ward Not Found In This Workspace" />;
  return (
    <PageLayout width="full">
      <PageHeader
        title={ward ?? pageRegistry.get(key).title}
        breadcrumbs={
          ward ? (
            <PageBreadcrumbs pageKey="hospital.ward" parameters={{ ward }} />
          ) : undefined
        }
      />
      {error && <ErrorState title={error} />}
      <div className="grid gap-4 sm:grid-cols-3">
        <MetricCard label="Recorded Beds" value={beds.length} />
        <MetricCard
          label="Occupied"
          value={beds.filter((bed) => occupant(bed.id)).length}
        />
        <MetricCard
          label="Ready And Unallocated"
          value={
            beds.filter(
              (bed) =>
                !occupant(bed.id) &&
                !allocation(bed.id) &&
                bed.readiness === "ready",
            ).length
          }
        />
      </div>
      {beds.length ? (
        <div className="grid gap-4 lg:grid-cols-2">
          {beds.map((bed) => {
            const occupied = occupant(bed.id),
              allocated = allocation(bed.id),
              stay = occupied ?? allocated,
              patient = patients.patients.find(
                (patient) =>
                  patient.publicId === stay?.patientId &&
                  patient.organizationId === context.organizationId,
              );
            const label = occupied
              ? "Occupied"
              : allocated
                ? "Allocated"
                : bed.readiness === "ready"
                  ? "Ready"
                  : bed.readiness === "cleaning_needed"
                    ? "Cleaning Needed"
                    : "Readiness Check Needed";
            return (
              <FormSection key={bed.id} title={bed.label}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <WorkspaceLink
                    className="text-primary hover:underline"
                    href={pageRegistry.build("hospital.ward", {
                      ward: bed.ward,
                    })}
                  >
                    {bed.ward}
                  </WorkspaceLink>
                  <StatusBadge
                    tone={
                      label === "Ready"
                        ? "success"
                        : label === "Occupied"
                          ? "neutral"
                          : "warning"
                    }
                  >
                    {label}
                  </StatusBadge>
                </div>
                {patient && stay && (
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("hospital.detail", {
                      stay: stay.publicId,
                    })}
                  >
                    {patientDisplayName(patient)}
                  </WorkspaceLink>
                )}
                {w.profile.capabilities.some((duty) => duty === "hospital") &&
                  !occupied &&
                  bed.readiness !== "ready" && (
                    <Button
                      variant="outline"
                      onClick={() => {
                        try {
                          hospitalRepository.bedReady(
                            bed.id,
                            bed.readiness === "cleaning_needed"
                              ? "cleaned"
                              : "ready",
                            context,
                          );
                          setError("");
                        } catch (e) {
                          setError(
                            validationMessage(e, "Unable To Update Readiness"),
                          );
                        }
                      }}
                    >
                      {bed.readiness === "cleaning_needed"
                        ? "Record Cleaning Complete"
                        : "Record Ready Check"}
                    </Button>
                  )}
                {readinessOnly &&
                  bed.events.map((event, index) => (
                    <p key={index} className="text-sm text-muted-foreground">
                      {event.kind === "cleaned"
                        ? "Cleaning Recorded"
                        : event.kind === "ready"
                          ? "Ready Check Recorded"
                          : event.kind === "vacated"
                            ? "Bed Vacated"
                            : event.kind}{" "}
                      · {formatInstant(event.at, w.facility.timezone)} ·{" "}
                      {profiles.find((profile) => profile.id === event.actorId)
                        ?.name ?? event.actorId}
                    </p>
                  ))}
              </FormSection>
            );
          })}
        </div>
      ) : (
        <EmptyState title="No Beds Recorded" />
      )}
    </PageLayout>
  );
}

/** Use the shared route matcher so URL-escaped labels are decoded exactly once. Local ward labels are not a production identifier policy. */
export function HospitalWardPage() {
  const match = pageRegistry.match(usePathname());
  const ward = match?.key === "hospital.ward" ? match.params.ward : undefined;
  return ward ? (
    <HospitalBedBoard ward={ward} />
  ) : (
    <UnavailablePage title="Ward Not Found In This Workspace" />
  );
}
