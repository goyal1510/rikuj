"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  followUpInputSchema,
  type FollowUpInput,
} from "@rikuj/care-contracts/follow-up-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { useFollowUpSources, followUpSourceKey } from "./follow-up-sources";
import { followUpRepository } from "./follow-up-repository";
export function FollowUpNew() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const [values, setValues] = useState<FollowUpInput>({
    patientId: "",
    actionText: "",
    reasonText: "",
    maintainingFunction: "",
    ownerId: "",
    source: { kind: "patient", id: "" },
  });
  const sources = useFollowUpSources(values.patientId, context);
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (next: FollowUpInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  if (context.actorId !== "doctor")
    return (
      <UnavailablePage title="Clinical Follow-Up Proposals Require The Authoring Doctor" />
    );
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("clinical.followUpNew").title} />
      <form
        noValidate
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          const parsed = followUpInputSchema.safeParse(values);
          if (!parsed.success) {
            setErrors(
              Object.fromEntries(
                parsed.error.issues.map((issue) => [
                  issue.path.join("."),
                  issue.message,
                ]),
              ),
            );
            return;
          }
          try {
            const saved = followUpRepository.open(parsed.data, context, key);
            clearDirty();
            setDirty(false);
            router.replace(
              pageRegistry.build("clinical.followUpDetail", {
                followup: saved.publicId,
              }),
            );
          } catch (e) {
            setError(
              e instanceof Error ? e.message : "Unable To Record Follow-Up",
            );
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Remaining Work">
          <FormSelection
            name="patientId"
            label="Patient"
            error={errors.patientId}
            value={values.patientId}
            options={patients.patients
              .filter(
                (row) =>
                  row.organizationId === context.organizationId &&
                  row.facilityIds.includes(context.facilityId),
              )
              .map((row) => ({
                value: row.publicId,
                label: (patientDisplayName(row) + " · ").replace(
                  /^[ ·:—–]+|[ ·:—–]+$/g,
                  "",
                ),
              }))}
            onValueChange={(value) =>
              change({
                ...values,
                patientId: value,
                source: { kind: "patient", id: value },
              })
            }
          />
          <FormSelection
            name="source"
            label="Source Record Or Version"
            error={errors["source.id"]}
            value={values.source.id ? followUpSourceKey(values.source) : ""}
            options={sources.map((row) => ({
              value: row.value,
              label: row.label,
            }))}
            onValueChange={(value) => {
              const chosen = sources.find((row) => row.value === value);
              if (chosen) change({ ...values, source: chosen.source });
            }}
          />
          {(
            [
              ["actionText", "Remaining Action"],
              ["reasonText", "Reason For Follow-Up"],
            ] as const
          ).map(([name, label]) => (
            <FormField
              key={name}
              name={name}
              label={label}
              error={errors[name]}
            >
              {(props) => (
                <Textarea
                  {...props}
                  value={values[name]}
                  onChange={(event) =>
                    change({ ...values, [name]: event.target.value })
                  }
                />
              )}
            </FormField>
          ))}
        </FormSection>
        <FormSection title="Proposed Handoff">
          <FormField
            name="maintainingFunction"
            label="Responsible Function"
            error={errors.maintainingFunction}
          >
            {(props) => (
              <Input
                {...props}
                value={values.maintainingFunction}
                onChange={(event) =>
                  change({ ...values, maintainingFunction: event.target.value })
                }
              />
            )}
          </FormField>
          <FormSelection
            name="ownerId"
            label="Intended Receiver"
            error={errors.ownerId}
            value={values.ownerId}
            options={profiles
              .filter((profile) =>
                (profile.facilities as readonly string[]).includes(
                  context.facilityId,
                ),
              )
              .map((profile) => ({ value: profile.id, label: profile.name }))}
            onValueChange={(value) => change({ ...values, ownerId: value })}
          />
          <FormField
            name="intendedOn"
            label="Stated Review Date"
            error={errors.intendedOn}
          >
            {(props) => (
              <Input
                {...props}
                type="date"
                value={values.intendedOn ?? ""}
                onInput={(event) =>
                  change({ ...values, intendedOn: event.currentTarget.value })
                }
              />
            )}
          </FormField>
        </FormSection>
        <FormActions>
          <Button
            type="button"
            variant="outline"
            onClick={() => {
              if (w.canNavigate()) {
                clearDirty();
                setDirty(false);
                router.push(pageRegistry.build("clinical.followup"));
              }
            }}
          >
            Cancel
          </Button>
          <Button type="submit">Propose Follow-Up</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
