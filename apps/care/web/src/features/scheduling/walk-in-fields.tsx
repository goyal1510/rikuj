"use client";
import { useState } from "react";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { Button } from "@rikuj/ui/button";
import { FormSelection } from "@rikuj/ui/form-selection";
import { FormActions } from "@rikuj/ui/form-layout";
import { ErrorState } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { directoryStore } from "../directories/local-repository";
import { doctors } from "./local-repository";
export function WalkInFields({
  patientId,
  onSave,
  onCancel,
}: {
  patientId?: string;
  onSave: (
    input: { patientId: string; clinicianId: string; destination: string },
    key: string,
  ) => void;
  onCancel?: () => void;
}) {
  const w = useWorkspace(),
    context = useLocalActionContext();
  const patients = patientStore
    .useValue()
    .patients.filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    );
  const directory = directoryStore.useValue();
  const destinations = directory.entries
    .filter(
      (row) =>
        row.kind === "services" &&
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId) &&
        row.status === "active",
    )
    .map((row) => ({ value: row.name, label: row.name }));
  const clinicians = doctors.filter((row) =>
    (row.facilities as readonly string[]).includes(context.facilityId),
  );
  const [selectedPatient, setPatient] = useState(patientId ?? "");
  const [clinicianId, setClinician] = useState<string>(clinicians[0]?.id ?? "");
  const [destination, setDestination] = useState(destinations[0]?.value ?? "");
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  function change(action: () => void) {
    action();
    setDirty(true);
    setKey(crypto.randomUUID());
    setError("");
  }
  return (
    <form
      className="grid gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        if (patientId && selectedPatient !== patientId) {
          setError("Keep This Arrival Linked To The Open Patient");
          return;
        }
        if (!selectedPatient) {
          setError("Select The Patient");
          return;
        }
        if (!clinicians.some((row) => row.id === clinicianId)) {
          setError("Select A Doctor Available In This Clinic");
          return;
        }
        if (!destinations.some((row) => row.value === destination)) {
          setError("Select An Available Destination");
          return;
        }
        try {
          onSave({ patientId: selectedPatient, clinicianId, destination }, key);
          clear();
          setDirty(false);
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable To Record Arrival");
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSelection
        name="walkInPatient"
        label="Patient"
        value={selectedPatient}
        disabled={Boolean(patientId)}
        options={patients.map((row) => ({
          value: row.publicId,
          label: patientDisplayName(row),
        }))}
        onValueChange={(id) => change(() => setPatient(id))}
      />
      <FormSelection
        name="walkInDoctor"
        label="Doctor"
        value={clinicianId}
        options={clinicians.map((row) => ({ value: row.id, label: row.name }))}
        onValueChange={(id) => change(() => setClinician(id))}
      />
      {!clinicians.length && (
        <p role="status" className="text-sm">
          No Doctor Account Is Configured For This Clinic
        </p>
      )}
      <FormSelection
        name="walkInDestination"
        label="Destination"
        value={destination}
        options={destinations}
        onValueChange={(value) => change(() => setDestination(value))}
      />
      <p className="text-sm text-muted-foreground">
        Check-In Time Is Recorded Now · {w.facility.timezone}
      </p>
      <FormActions>
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clear();
                setDirty(false);
                onCancel();
              }
            }}
          >
            Cancel
          </Button>
        )}
        <Button
          type="submit"
          disabled={!clinicians.length || !destinations.length}
        >
          Record Check-In Now
        </Button>
      </FormActions>
    </form>
  );
}
