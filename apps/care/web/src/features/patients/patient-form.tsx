"use client";
import { useEffect, useId, useRef, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import {
  patientFields,
  patientRegistrationSchema,
  registrationFromPatient,
  type PatientView,
} from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { SelectionChip } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { pageRegistry } from "../../config/navigation";
import { useWorkspace } from "../workspace/workspace-provider";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { createBrowserStore } from "../local/browser-store";
import {
  patientRepository,
  patientStore,
  operatingDate,
} from "./local-repository";

type RelatedDraft = {
  recordedName: string;
  relationshipText: string;
  purpose: string;
  contactPhone: string;
};
type Draft = {
  values: Record<string, string>;
  relatedPeople: RelatedDraft[];
  commandId: string;
  expectedRevision: number;
};
const drafts = createBrowserStore<Record<string, Draft>>(
  "rikuj.patient-drafts.v1",
  {},
  (value) =>
    value && typeof value === "object" ? (value as Record<string, Draft>) : {},
);

function initialDraft(patient?: PatientView): Draft {
  const data = patient ? registrationFromPatient(patient) : {};
  const values = Object.fromEntries(
    Object.keys(patientRegistrationSchema.shape)
      .filter((key) => key !== "relatedPeople")
      .map((key) => [key, String(data[key as keyof typeof data] ?? "")]),
  );
  return {
    values: {
      ...values,
      contactPurpose: values.contactPurpose || "Patient Contact",
      ageAsOfDate: values.ageAsOfDate || operatingDate,
      reportedAgeUnit: values.reportedAgeUnit || "years",
    },
    relatedPeople:
      patient?.relatedPeople.map((person) => ({
        recordedName: person.recordedName,
        relationshipText: person.relationshipText ?? "",
        purpose: person.purpose,
        contactPhone: person.contactPhone ?? "",
      })) ?? [],
    commandId: crypto.randomUUID(),
    expectedRevision: patient?.revision ?? 0,
  };
}

export function PatientForm({ publicId }: { publicId?: string }) {
  const workspace = useWorkspace();
  const data = patientStore.useValue();
  const patient = publicId
    ? data.patients.find(
        (item) =>
          item.publicId === publicId &&
          item.organizationId === workspace.organization.id &&
          item.facilityIds.includes(workspace.facility.id),
      )
    : undefined;
  if (!workspace.displayContext.capabilities.has("care.registration.create"))
    return (
      <UnavailablePage title="Registration Is Not Available For This User" />
    );
  if (publicId && !patient)
    return <UnavailablePage title="Patient Not Found In This Workspace" />;
  return (
    <PatientFormBody
      key={`${workspace.scopeKey}/${publicId ?? "new"}`}
      patient={patient}
    />
  );
}

function PatientFormBody({ patient }: { patient?: PatientView }) {
  const workspace = useWorkspace();
  const router = useRouter();
  const formId = useId();
  const scope = {
    organizationId: workspace.organization.id,
    facilityId: workspace.facility.id,
    actorId: workspace.profile.id,
  };
  const draftKey = `${workspace.scopeKey}/${patient?.publicId ?? "new"}`;
  const [draft, setDraft] = useState<Draft>(
    () => drafts.read()[draftKey] ?? initialDraft(patient),
  );
  const [dirty, setDirty] = useState(Boolean(drafts.read()[draftKey]));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saveError, setSaveError] = useState("");
  const busy = useRef(false);
  const form = useRef<HTMLFormElement>(null);
  const { setDirty: setWorkspaceDirty } = workspace;
  const discard = useCallback(() => {
    drafts.update((current) => {
      const next = { ...current };
      delete next[draftKey];
      return next;
    });
    setWorkspaceDirty(formId, false);
    setDirty(false);
    setDraft(initialDraft(patient));
  }, [draftKey, formId, setWorkspaceDirty, patient]);
  useEffect(() => {
    setWorkspaceDirty(formId, dirty, discard);
    return () => setWorkspaceDirty(formId, false);
  }, [dirty, formId, setWorkspaceDirty, discard]);
  const change = (input: Draft) => {
    const next = { ...input, commandId: crypto.randomUUID() };
    setDraft(next);
    setErrors({});
    setDirty(true);
    drafts.update((current) => ({ ...current, [draftKey]: next }));
  };
  const field = (key: string, label: string, type = "text") => (
    <FormField key={key} name={key} label={label} error={errors[key]}>
      {(props) => (
        <Input
          {...props}
          type={type}
          value={draft.values[key] ?? ""}
          onInput={(event) =>
            change({
              ...draft,
              values: { ...draft.values, [key]: event.currentTarget.value },
            })
          }
        />
      )}
    </FormField>
  );
  const target = patient
    ? pageRegistry.build("patient.detail", { patient: patient.publicId })
    : pageRegistry.build("patient.list");
  const matches =
    !patient && (draft.values.recordedName?.trim().length ?? 0) >= 3
      ? patientRepository
          .list(scope)
          .filter(
            (item) =>
              item.recordedName?.toLocaleLowerCase() ===
              draft.values.recordedName!.trim().toLocaleLowerCase(),
          )
          .slice(0, 5)
      : [];
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(patient ? "patient.edit" : "patient.new").title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={patient ? "patient.edit" : "patient.new"}
            parameters={patient ? { patient: patient.publicId } : {}}
          />
        }
      />
      <form
        ref={form}
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          if (busy.current) return;
          setSaveError("");
          const values = {
            ...draft.values,
            ...Object.fromEntries(
              Array.from(new FormData(event.currentTarget).entries()).filter(
                ([key]) => !key.startsWith("relatedPeople."),
              ),
            ),
          } as Record<string, string>;
          const input = {
            ...values,
            contactPurpose: values.contactPhone?.trim()
              ? values.contactPurpose
              : undefined,
            reportedAge: values.reportedAge?.trim()
              ? Number(values.reportedAge)
              : undefined,
            reportedAgeUnit: values.reportedAge?.trim()
              ? values.reportedAgeUnit
              : undefined,
            ageAsOfDate: values.reportedAge?.trim()
              ? values.ageAsOfDate
              : undefined,
            ageSourceText: values.reportedAge?.trim()
              ? values.ageSourceText
              : undefined,
            relatedPeople: draft.relatedPeople,
          };
          const parsed = patientRegistrationSchema.safeParse(input);
          if (!parsed.success) {
            setErrors(
              Object.fromEntries(
                parsed.error.issues.map((issue) => [
                  issue.path.join("."),
                  issue.message,
                ]),
              ),
            );
            requestAnimationFrame(() =>
              form.current
                ?.querySelector<HTMLElement>('[aria-invalid="true"]')
                ?.focus(),
            );
            return;
          }
          if (
            parsed.data.dateOfBirth &&
            parsed.data.dateOfBirth > operatingDate
          ) {
            setErrors({
              dateOfBirth: "Date Of Birth Cannot Be After The Working Date",
            });
            return;
          }
          busy.current = true;
          setErrors({});
          try {
            const saved = patient
              ? patientRepository.update(
                  patient.publicId,
                  parsed.data,
                  scope,
                  draft.expectedRevision,
                  draft.commandId,
                )
              : patientRepository.create(parsed.data, scope, draft.commandId);
            discard();
            router.replace(
              pageRegistry.build("patient.detail", { patient: saved.publicId }),
            );
          } catch (error) {
            setSaveError(
              error instanceof Error
                ? error.message
                : "Unable To Save The Patient",
            );
          } finally {
            busy.current = false;
          }
        }}
      >
        {saveError && (
          <ErrorState
            title={saveError}
            action={
              patient && patient.revision !== draft.expectedRevision ? (
                <ReloadRecordButton onDiscard={discard} />
              ) : undefined
            }
          />
        )}
        {matches.length > 0 && (
          <div className="rounded-md border bg-muted/40 p-4 text-sm">
            <p className="font-medium">Possible Existing Records</p>
            {matches.map((item) => (
              <a
                key={item.publicId}
                href={pageRegistry.build("patient.detail", {
                  patient: item.publicId,
                })}
                target="_blank"
                rel="noreferrer"
                className="mt-2 block text-primary underline"
              >
                {item.recordedName}
              </a>
            ))}
          </div>
        )}
        <FormSection title="Personal Details">
          {field(
            patientFields.name.recorded.key,
            patientFields.name.recorded.label,
          )}
          {field(
            "identityDescription",
            "Identity Description If Name Is Unknown",
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            {field("dateOfBirth", patientFields.birth.date.label, "date")}
            {field("sourceGenderText", patientFields.gender.label)}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {field("sourceSexText", "Sex As Reported")}
            {field("preferredLanguageText", "Preferred Language")}
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {field("reportedAge", "Reported Age", "number")}
            <div className="grid content-start gap-2">
              <span className="text-sm font-medium">Age Unit</span>
              <SelectionChip
                label="Age Unit"
                value={draft.values.reportedAgeUnit ?? "years"}
                options={[
                  { value: "years", label: "Years" },
                  { value: "months", label: "Months" },
                  { value: "days", label: "Days" },
                ]}
                onValueChange={(value) =>
                  change({
                    ...draft,
                    values: { ...draft.values, reportedAgeUnit: value },
                  })
                }
              />
            </div>
          </div>
          {draft.values.reportedAge && (
            <div className="grid gap-5 sm:grid-cols-2">
              {field("ageAsOfDate", "Age As Of", "date")}
              {field("ageSourceText", "Age Source If Date Is Unknown")}
            </div>
          )}
        </FormSection>
        <FormSection title="Contacts">
          <div className="grid gap-5 sm:grid-cols-2">
            {field("contactPhone", patientFields.contact.phone.label, "tel")}
            {field("contactPurpose", "Contact Purpose")}
          </div>
          {field("email", patientFields.contact.email.label, "email")}
          <FormField
            name="addressText"
            label="Address"
            error={errors.addressText}
          >
            {(props) => (
              <Textarea
                {...props}
                value={draft.values.addressText ?? ""}
                onChange={(event) =>
                  change({
                    ...draft,
                    values: {
                      ...draft.values,
                      addressText: event.target.value,
                    },
                  })
                }
              />
            )}
          </FormField>
        </FormSection>
        <FormSection title="Related People">
          {draft.relatedPeople.map((person, index) => (
            <fieldset key={index} className="grid gap-4 rounded-md border p-4">
              <legend className="px-2 text-sm font-medium">
                Related Person {index + 1}
              </legend>
              {(
                [
                  ["recordedName", "Related Person Name"],
                  ["relationshipText", "Relationship"],
                  ["purpose", "Purpose"],
                  ["contactPhone", "Related Person Phone"],
                ] as const
              ).map(([key, label]) => (
                <FormField
                  key={key}
                  name={`relatedPeople.${index}.${key}`}
                  label={label}
                  error={errors[`relatedPeople.${index}.${key}`]}
                >
                  {(props) => (
                    <Input
                      {...props}
                      value={person[key]}
                      onChange={(event) =>
                        change({
                          ...draft,
                          relatedPeople: draft.relatedPeople.map(
                            (item, position) =>
                              position === index
                                ? { ...item, [key]: event.target.value }
                                : item,
                          ),
                        })
                      }
                    />
                  )}
                </FormField>
              ))}
              <Button
                type="button"
                variant="ghost"
                onClick={() =>
                  change({
                    ...draft,
                    relatedPeople: draft.relatedPeople.filter(
                      (_, position) => position !== index,
                    ),
                  })
                }
              >
                Remove Related Person {index + 1}
              </Button>
            </fieldset>
          ))}
          <Button
            type="button"
            variant="outline"
            className="w-fit"
            onClick={() =>
              change({
                ...draft,
                relatedPeople: [
                  ...draft.relatedPeople,
                  {
                    recordedName: "",
                    relationshipText: "",
                    purpose: "",
                    contactPhone: "",
                  },
                ],
              })
            }
          >
            Add Related Person
          </Button>
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (workspace.canNavigate()) {
                discard();
                router.push(target);
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">
            {patient ? "Save Changes" : "Register Patient"}
          </Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
