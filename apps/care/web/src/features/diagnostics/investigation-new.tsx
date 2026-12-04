"use client";
import { clinicalCapturePreset } from "../clinical/capture-context";
import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { investigationCaptureSchema } from "@rikuj/care-contracts/investigation-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "../workspace/workspace-link";
import { useWorkspace } from "../workspace/workspace-provider";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { directoryStore } from "../directories/local-repository";
import { diagnosticsRepository } from "./local-repository";
type DraftItem = {
  key: string;
  label: string;
  catalogueEntryId?: string;
  catalogueRevision?: number;
  requestNote: string;
};
const blankItem = (): DraftItem => ({
  key: crypto.randomUUID(),
  label: "",
  requestNote: "",
});
export function InvestigationNew({
  preset = {},
}: {
  preset?: { patient?: string; consultation?: string };
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    router = useRouter();
  const patients = patientStore.useValue(),
    clinical = clinicalStore.useValue(),
    directory = directoryStore.useValue();
  const initial = clinicalCapturePreset(
    preset,
    context,
    patients.patients,
    clinical.consultations,
  );
  const [patientId, setPatientId] = useState(initial?.patientId ?? ""),
    [consultationId, setConsultationId] = useState(
      initial?.consultationId ?? "",
    ),
    [contextText, setContextText] = useState(""),
    [items, setItems] = useState<DraftItem[]>(() => [blankItem()]);
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clearDirty = useUnsavedChanges(dirty),
    busy = useRef(false);
  const changed = () => {
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const patientOptions = patients.patients
    .filter(
      (row) =>
        row.organizationId === context.organizationId &&
        row.facilityIds.includes(context.facilityId),
    )
    .map((row) => ({ value: row.publicId, label: patientDisplayName(row) }));
  const contacts = clinical.consultations.filter(
    (row) =>
      row.patientId === patientId &&
      row.clinicianId === context.actorId &&
      inLocalScope(row, context),
  );
  const tests = directory.entries.filter(
    (row) =>
      row.kind === "tests" &&
      row.status === "active" &&
      row.organizationId === context.organizationId &&
      row.facilityIds.includes(context.facilityId),
  );
  const changeItem = (index: number, patch: Partial<DraftItem>) => {
    setItems((current) =>
      current.map((item, i) => (i === index ? { ...item, ...patch } : item)),
    );
    changed();
  };
  if (!initial)
    return <UnavailablePage title="Request Context Is Unavailable" />;
  if (w.profile.id !== "doctor")
    return <UnavailablePage title="Request Capture Is Unavailable" />;
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get("clinical.investigationNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="clinical.investigationNew" />}
      />
      <form
        className="grid gap-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          if (busy.current) return;
          try {
            busy.current = true;
            const data = investigationCaptureSchema.parse({
              patientId,
              consultationId,
              contextText,
              items: items.map(
                ({
                  label,
                  catalogueEntryId,
                  catalogueRevision,
                  requestNote,
                }) => ({
                  label,
                  catalogueEntryId,
                  catalogueRevision,
                  requestNote,
                }),
              ),
            });
            const saved = diagnosticsRepository.capture(data, context, key);
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("clinical.request", {
                request: saved.publicId,
              }),
            );
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Request"));
          } finally {
            busy.current = false;
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Request Context">
          <FormSelection
            label="Patient"
            name="patient"
            value={patientId}
            options={patientOptions}
            onValueChange={(value) => {
              if (value === patientId) return;
              if (patientId && dirty && !w.canNavigate()) return;
              setPatientId(value);
              setConsultationId("");
              setContextText("");
              setItems([blankItem()]);
              changed();
            }}
          />
          <FormSelection
            label="Clinical Context"
            name="consultation"
            value={consultationId || "patient"}
            options={[
              { value: "patient", label: "Patient Record" },
              ...contacts.map((row) => ({
                value: row.publicId,
                label: `Consultation · Started ${formatInstant(row.startedAt, w.facility.timezone)}`,
              })),
            ]}
            onValueChange={(value) => {
              setConsultationId(value === "patient" ? "" : value);
              changed();
            }}
          />
          <FormField name="contextText" label="Clinical Context Note">
            {(props) => (
              <Textarea
                {...props}
                value={contextText}
                onChange={(event) => {
                  setContextText(event.target.value);
                  changed();
                }}
              />
            )}
          </FormField>
        </FormSection>
        {items.map((item, index) => (
          <FormSection key={item.key} title={`Investigation ${index + 1}`}>
            <FormSelection
              label="Investigation"
              name={`test-${item.key}`}
              value={item.catalogueEntryId || "manual"}
              options={[
                { value: "manual", label: "Enter Description" },
                ...tests.map((row) => ({
                  value: row.publicId,
                  label: row.name,
                })),
              ]}
              onValueChange={(value) => {
                const entry = tests.find((row) => row.publicId === value);
                changeItem(index, {
                  catalogueEntryId: entry?.publicId,
                  catalogueRevision: entry?.revision,
                  label: entry?.name ?? "",
                });
              }}
            />
            <FormField
              name={`description-${item.key}`}
              label="Investigation Description"
            >
              {(props) => (
                <Input
                  {...props}
                  value={item.label}
                  readOnly={Boolean(item.catalogueEntryId)}
                  onInput={(event) =>
                    changeItem(index, { label: event.currentTarget.value })
                  }
                />
              )}
            </FormField>
            <FormField name={`item-note-${item.key}`} label="Request Note">
              {(props) => (
                <Textarea
                  {...props}
                  value={item.requestNote}
                  onChange={(event) =>
                    changeItem(index, { requestNote: event.target.value })
                  }
                />
              )}
            </FormField>
            {items.length > 1 && (
              <Button
                variant="outline"
                type="button"
                className="w-fit"
                onClick={() => {
                  setItems((current) =>
                    current.filter((row) => row.key !== item.key),
                  );
                  changed();
                }}
              >
                Remove Investigation {index + 1}
              </Button>
            )}
          </FormSection>
        ))}
        <Button
          type="button"
          variant="outline"
          className="w-fit"
          onClick={() => {
            setItems((current) => [...current, blankItem()]);
            changed();
          }}
        >
          Add Investigation
        </Button>
        <FormActions>
          <Button variant="outline" asChild>
            <WorkspaceLink href={pageRegistry.build("clinical.investigations")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Record Request</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
