"use client";
import { useState } from "react";
import { formatRecordedLabel } from "@rikuj/values/instant";
import { useRouter } from "next/navigation";
import {
  conversationInputSchema,
  type ConversationInput,
} from "@rikuj/care-contracts/conversation-view";
import { FormField, FormActions } from "@rikuj/ui/form-layout";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { ErrorState } from "@rikuj/ui/page-state";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { patientStore } from "../patients/local-repository";
import { hospitalStore } from "../hospital/local-repository";
import { clinicalStore } from "../clinical/local-repository";
import { documentStore } from "../documents/local-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { conversationRepository } from "./local-repository";
export function ConversationFields({
  patientId,
  onCancel,
}: {
  patientId?: string;
  onCancel: () => void;
}) {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const router = useRouter();
  const patients = patientStore.useValue();
  const hospital = hospitalStore.useValue();
  const clinical = clinicalStore.useValue();
  const docs = documentStore.useValue();
  const [values, setValues] = useState<ConversationInput>({
    patientId: patientId ?? "",
    subject: "",
    ownerId: "",
    contextKind: "patient",
    body: "",
    documentIds: [],
  });
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clearDirty = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (next: ConversationInput) => {
    setValues(next);
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  const scopedDocs = docs.documents.filter(
    (row) => row.patientId === values.patientId && inLocalScope(row, context),
  );
  const references =
    values.contextKind === "hospital"
      ? hospital.cases
          .filter(
            (row) =>
              row.patientId === values.patientId && inLocalScope(row, context),
          )
          .map((row) => ({ value: row.publicId, label: row.admission ? formatRecordedLabel("Hospital Stay",row.admission.at,w.facility.timezone) : "Hospital Stay — Admission Not Recorded" }))
      : values.contextKind === "consultation"
        ? clinical.consultations
            .filter(
              (row) =>
                row.patientId === values.patientId &&
                row.clinicianId === context.actorId &&
                inLocalScope(row, context),
            )
            .map((row) => ({ value: row.publicId, label: formatRecordedLabel("Consultation",row.startedAt,w.facility.timezone) }))
        : scopedDocs.map((row) => ({
            value: row.publicId,
            label: (row.name + " · ").replace(/^[ ·:—–]+|[ ·:—–]+$/g, ""),
          }));
  return (
    <form
      noValidate
      className="grid gap-5 p-5"
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = conversationInputSchema.safeParse(values);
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
          const saved = conversationRepository.open(parsed.data, context, key);
          clearDirty();
          setDirty(false);
          router.push(
            pageRegistry.build("records.request", { request: saved.publicId }),
          );
        } catch (e) {
          setError(e instanceof Error ? e.message : "Unable To Record Request");
        }
      }}
    >
      {error && <ErrorState title={error} />}{" "}
      {!patientId && (
        <FormSelection
          name="patientId"
          error={errors.patientId}
          label="Patient"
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
              contextReference: undefined,
              documentIds: [],
            })
          }
        />
      )}{" "}
      <FormField name="subject" label="Subject" error={errors.subject}>
        {(props) => (
          <Input
            {...props}
            value={values.subject}
            onChange={(event) =>
              change({ ...values, subject: event.target.value })
            }
          />
        )}
      </FormField>
      <FormSelection
        name="ownerId"
        error={errors.ownerId}
        label="Recipient"
        value={values.ownerId}
        options={profiles
          .filter(
            (profile) =>
              profile.id !== w.profile.id &&
              (profile.facilities as readonly string[]).includes(w.facility.id),
          )
          .map((profile) => ({ value: profile.id, label: profile.name }))}
        onValueChange={(value) => change({ ...values, ownerId: value })}
      />
      <FormSelection
        name="contextKind"
        label="Request Context"
        value={values.contextKind}
        options={[
          { value: "patient", label: "Patient" },
          { value: "hospital", label: "Hospital Stay" },
          { value: "consultation", label: "My Consultation" },
          { value: "document", label: "Document" },
        ]}
        onValueChange={(value) =>
          change({
            ...values,
            contextKind: value as ConversationInput["contextKind"],
            contextReference: undefined,
          })
        }
      />
      {values.contextKind !== "patient" && (
        <FormSelection
          name="contextReference"
          error={errors.contextReference}
          label="Related Record"
          value={values.contextReference ?? ""}
          options={references}
          onValueChange={(value) =>
            change({ ...values, contextReference: value })
          }
        />
      )}{" "}
      <FormField name="body" label="Request" error={errors.body}>
        {(props) => (
          <Textarea
            {...props}
            value={values.body}
            onChange={(event) =>
              change({ ...values, body: event.target.value })
            }
          />
        )}
      </FormField>
      <FormMultiSelection
        name="documentIds"
        label="Attach Documents"
        values={values.documentIds}
        options={scopedDocs.map((row) => ({
          value: row.publicId,
          label: row.name,
        }))}
        onValuesChange={(value) => change({ ...values, documentIds: value })}
      />
      <FormActions>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            if (w.canNavigate()) {
              clearDirty();
              setDirty(false);
              onCancel();
            }
          }}
        >
          Cancel
        </Button>
        <Button type="submit">Create Request</Button>
      </FormActions>
    </form>
  );
}
