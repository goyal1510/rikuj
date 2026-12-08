"use client";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useState } from "react";
import {
  appointmentInputSchema,
  type AppointmentInput,
} from "@rikuj/care-contracts/scheduling-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext as useScope } from "../local/use-action-context";
import { patientStore, operatingDate } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { calendarStore, availableSessions } from "../setup/calendar-repository";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { setupStore, offeredServices } from "../setup/local-repository";
import { offeringChoices } from "../setup/offering-choice-labels";
import { doctors } from "./local-repository";
export function AppointmentFields({
  initial,
  initialPatientId,
  lockedPatientId,
  onSave,
  submitLabel,
  onCancel,
}: {
  initial?: AppointmentInput;
  initialPatientId?: string;
  lockedPatientId?: string;
  onSave: (input: AppointmentInput) => void;
  submitLabel: string;
  onCancel?: () => void;
}) {
  const w = useWorkspace();
  const scope = useScope();
  const state = patientStore.useValue();
  directoryStore.useValue();
  setupStore.useValue();
  calendarStore.useValue();
  const initialOffering = offeredServices(scope, operatingDate)[0];
  const [values, setValuesState] = useState<AppointmentInput>(
    () =>
      initial ?? {
        patientId: lockedPatientId ?? initialPatientId ?? "",
        service: initialOffering?.serviceName ?? "",
        serviceOfferId: initialOffering?.publicId,
        serviceSessionId: initialOffering
          ? availableSessions(scope, initialOffering.publicId, operatingDate)[0]
              ?.publicId
          : undefined,
        clinicianId: initialOffering?.clinicianId ?? "",
        localDate: operatingDate,
        localTime: "10:00",
      },
  );
  const [error, setError] = useState("");
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const setValues = (next: AppointmentInput) => {
    setValuesState(next);
    setDirty(true);
    setError("");
  };
  const [serviceChoice, setServiceChoice] = useState(
    initial ? "retained" : (initialOffering?.publicId ?? ""),
  );
  const availableOffers = offeredServices(scope, values.localDate).filter(
    (offer) => offer.clinicianId === values.clinicianId,
  );
  const patientOptions = state.patients
    .filter(
      (item) =>
        item.organizationId === scope.organizationId &&
        item.facilityIds.includes(scope.facilityId),
    )
    .map((item) => ({
      value: item.publicId,
      label: (patientDisplayName(item) + " · ").replace(
        /^[ ·:—–]+|[ ·:—–]+$/g,
        "",
      ),
    }));
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const submitted = new FormData(event.currentTarget);
        const parsed = appointmentInputSchema.safeParse({
          ...values,
          localDate: submitted.get("localDate"),
          localTime: submitted.get("localTime"),
        });
        if (!parsed.success) {
          setError(parsed.error.issues[0]?.message ?? "Check The Appointment");
          return;
        }
        if (lockedPatientId && parsed.data.patientId !== lockedPatientId) {
          setError("Keep This Appointment Linked To The Open Patient");
          return;
        }
        if (!parsed.data.serviceOfferId || !parsed.data.serviceSessionId) {
          setError("Select A Configured Service Offering And Session");
          return;
        }
        try {
          onSave(parsed.data);
          setDirty(false);
          clearDirty();
        } catch (e) {
          setError(
            e instanceof Error ? e.message : "Unable To Save Appointment",
          );
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <div className="grid gap-2">
        <span className="text-sm font-medium">Patient</span>
        <SelectionChip
          label="Patient"
          value={values.patientId}
          options={patientOptions}
          onValueChange={(patientId) => setValues({ ...values, patientId })}
          disabled={Boolean(initial || lockedPatientId)}
        />
      </div>
      <div className="grid gap-2">
        <span className="text-sm font-medium">Service</span>
        <SelectionChip
          label="Service"
          value={serviceChoice}
          options={[
            ...(initial && initial.clinicianId === values.clinicianId
              ? [
                  {
                    value: "retained",
                    label: `${initial.service} · Booked Service`,
                  },
                ]
              : []),
            ...offeringChoices(availableOffers),
          ]}
          onValueChange={(choice) => {
            setServiceChoice(choice);
            const offer = availableOffers.find(
              (item) => item.publicId === choice,
            );
            if (choice === "retained" && initial)
              setValues({
                ...values,
                service: initial.service,
                serviceOfferId: initial.serviceOfferId,
                serviceSessionId: initial.serviceSessionId,
              });
            else
              setValues({
                ...values,
                service: offer?.serviceName ?? "",
                serviceOfferId: offer?.publicId,
                serviceSessionId: offer
                  ? availableSessions(
                      scope,
                      offer.publicId,
                      values.localDate,
                    )[0]?.publicId
                  : undefined,
              });
          }}
        />
      </div>
      <div className="grid gap-2">
        <span className="text-sm font-medium">Doctor</span>
        <SelectionChip
          label="Doctor"
          value={values.clinicianId}
          options={doctors
            .filter((item) =>
              (item.facilities as readonly string[]).includes(w.facility.id),
            )
            .map((item) => ({ value: item.id, label: item.name }))}
          onValueChange={(clinicianId) => {
            setValues({
              ...values,
              clinicianId,
              service: "",
              serviceOfferId: undefined,
              serviceSessionId: undefined,
            });
            setServiceChoice("");
          }}
        />
      </div>
      <div className="grid gap-2">
        <span className="text-sm font-medium">Session</span>
        <SelectionChip
          label="Session"
          value={values.serviceSessionId ?? ""}
          options={
            values.serviceOfferId
              ? availableSessions(
                  scope,
                  values.serviceOfferId,
                  values.localDate,
                ).map((session) => ({
                  value: session.publicId,
                  label: `${formatCivilDate(session.startsOn)} ${session.startsAt} – ${formatCivilDate(session.endsOn)} ${session.endsAt}`,
                }))
              : []
          }
          onValueChange={(serviceSessionId) =>
            setValues({ ...values, serviceSessionId })
          }
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField name="localDate" label="Date">
          {(props) => (
            <Input
              {...props}
              type="date"
              value={values.localDate}
              onInput={(event) =>
                setValues({
                  ...values,
                  localDate: event.currentTarget.value,
                  serviceSessionId: values.serviceOfferId
                    ? availableSessions(
                        scope,
                        values.serviceOfferId,
                        event.currentTarget.value,
                      )[0]?.publicId
                    : undefined,
                })
              }
            />
          )}
        </FormField>
        <FormField name="localTime" label={`Time · ${w.facility.timezone}`}>
          {(props) => (
            <Input
              {...props}
              type="time"
              value={values.localTime}
              onInput={(event) =>
                setValues({ ...values, localTime: event.currentTarget.value })
              }
            />
          )}
        </FormField>
      </div>
      <FormActions>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                setDirty(false);
                clearDirty();
                onCancel();
              }
            }}
          >
            Cancel
          </Button>
        )}
        <Button type="submit">{submitLabel}</Button>
      </FormActions>
    </form>
  );
}
