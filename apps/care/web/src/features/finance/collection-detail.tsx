"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { RefundSourceLinks } from "./refund-source-links";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import {
  collectionFields,
  collectionEvidenceFields,
  collectionEvidenceSchema,
  collectionOutcomeLabels,
  type CollectionEvidenceInput,
  type CollectionView,
} from "@rikuj/care-contracts/collection-view";
import { patientDisplayName } from "@rikuj/care-contracts/patient-view";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { WorkspaceLink } from "../workspace/workspace-link";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { patientStore } from "../patients/local-repository";
import { profiles } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import {
  collectionStore,
  collectionRepository,
  collectionContext,
  collectionReview,
} from "./collection-repository";
export function CollectionDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?: "overview" | "source" | "history" | "refunds" | "evidence";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    state = collectionStore.useValue(),
    patients = patientStore.useValue(),
    router = useRouter();
  const row = state.collections.find(
    (r) =>
      r.publicId === publicId &&
      r.organizationId === context.organizationId &&
      r.facilityId === context.facilityId,
  );
  const patient = patients.patients.find(
    (p) =>
      p.publicId === row?.patientId &&
      p.organizationId === context.organizationId &&
      p.facilityIds.includes(context.facilityId),
  );
  const pageKey =
    section === "overview"
      ? "finance.collection"
      : section === "source"
        ? "finance.collectionOriginal"
        : section === "history"
          ? "finance.collectionHistory"
          : section === "refunds"
            ? "finance.collectionRefunds"
            : "finance.collectionEvidence";
  if (
    !row ||
    (row.patientId && !patient) ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Collection Not Available In This Workspace" />
    );
  const notes = collectionReview(row),
    latest = row.events.at(-1);
  const recording = (r: { recordedAt: string; recordedBy: string }) =>
    `${formatInstant(r.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === r.recordedBy)?.name ?? "Recording Account Unavailable"}`;
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={publicId}
        title={pageRegistry.get(pageKey).title}
        actions={
          section !== "evidence" &&
          pageRegistry.isVisible(
            "finance.collectionEvidence",
            w.displayContext,
          ) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("finance.collectionEvidence", {
                  collection: publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Receipt Evidence
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          patient &&
          pageRegistry.isVisible("patient.account", w.displayContext) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.account", {
                  patient: patient.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Patient Account
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      <FormSection title="Collection Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: patient ? patientDisplayName(patient) : "Not Matched",
            },
            {
              key: "amount",
              label: "Originally Reported Amount",
              value: `${row.reportedAmount} ${row.currency}`,
            },
            {
              key: "payer",
              label: "Reported Paying Party",
              value: row.payerContext,
            },
            {
              key: "receipt",
              label: "Latest Receipt Source Context",
              value: collectionContext(row),
            },
          ]}
        />
      </FormSection>
      {section === "overview" && (
        <>
          <FormSection title="Reported Purpose And Receipt">
            <RecordFieldList
              fields={[
                {
                  key: "purpose",
                  label: "Payment Or Advance Purpose",
                  value: row.purposeText,
                },
                {
                  key: "recipient",
                  label: "Intended Receiving Account Or Counter",
                  value: row.recipientContext,
                },
                {
                  key: "evidenced",
                  label: "Latest Evidenced Amount",
                  value:
                    latest?.amount === undefined
                      ? "Not Established"
                      : `${latest.amount} ${latest.currency ?? "Currency Not Supplied"}`,
                },
                {
                  key: "facts",
                  label: "Established Facts And Open Differences",
                  value:
                    latest?.reconciliationContext ??
                    "No Receipt Evidence Recorded",
                },
              ]}
            />
          </FormSection>
          {notes.length > 0 && (
            <FormSection title="Open Collection Review">
              <ul className="grid gap-2 text-sm">
                {notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </FormSection>
          )}
        </>
      )}
      {section === "source" && (
        <FormSection title="Original Collection Report">
          <RecordFieldList
            fields={[
              ...collectionFields
                .filter((field) => row[field.key] !== undefined)
                .map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: row[field.key],
                })),
              { key: "recorded", label: "Recorded", value: recording(row) },
            ]}
          />
        </FormSection>
      )}
      {section === "evidence" && (
        <CollectionEvidenceForm
          row={row}
          onSaved={() =>
            router.replace(
              pageRegistry.build("finance.collectionHistory", {
                collection: publicId,
              }),
            )
          }
        />
      )}
      {section === "refunds" && (
        <RefundSourceLinks
          collectionId={row.publicId}
          expectedPatientId={row.patientId}
          showEmpty
        />
      )}
      {section === "history" &&
        (row.events.length ? (
          [...row.events].reverse().map((event) => (
            <FormSection
              key={event.publicId}
              title={collectionOutcomeLabels[event.outcome]}
            >
              <RecordFieldList
                fields={[
                  ...collectionEvidenceFields
                    .filter((field) => event[field.key] !== undefined)
                    .map((field) => ({
                      key: field.key,
                      label: field.label,
                      value: event[field.key],
                    })),
                  {
                    key: "recorded",
                    label: "Recorded",
                    value: recording(event),
                  },
                ]}
              />
            </FormSection>
          ))
        ) : (
          <EmptyState title="No Receipt Evidence Recorded" />
        ))}
    </PageLayout>
  );
}
const emptyCollectionEvidence: Partial<CollectionEvidenceInput> = {
  recipientContext: "",
  sourceName: "",
  sourceTimingText: "",
  evidence: "",
  reconciliationContext: "",
};
function CollectionEvidenceForm({
  row,
  onSaved,
}: {
  row: CollectionView;
  onSaved: () => void;
}) {
  const context = useLocalActionContext();
  const [basis, setBasis] = useState(row.events.length);
  const [value, setValue] = useState<Partial<CollectionEvidenceInput>>(
    emptyCollectionEvidence,
  );
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [dirty, setDirty] = useState(false);
  const clear = useUnsavedChanges(dirty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const change = (patch: Partial<CollectionEvidenceInput>) => {
    setValue({ ...value, ...patch });
    setDirty(true);
    setErrors({});
    setKey(crypto.randomUUID());
  };
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        const parsed = collectionEvidenceSchema.safeParse(value);
        if (!parsed.success) {
          setErrors(
            Object.fromEntries(
              parsed.error.issues.map((issue) => [
                issue.path.join("."),
                issue.path[0] === "outcome"
                  ? "Choose What This Evidence Establishes"
                  : issue.message,
              ]),
            ),
          );
          return;
        }
        try {
          const saved = collectionRepository.evidence(
            row.publicId,
            basis,
            parsed.data,
            context,
            key,
          );
          clear();
          setDirty(false);
          setValue(emptyCollectionEvidence);
          setBasis(saved.events.length);
          setKey(crypto.randomUUID());
          setError("");
          onSaved();
        } catch (e) {
          setError(
            e instanceof Error
              ? e.message
              : "Unable To Record Receipt Evidence",
          );
        }
      }}
    >
      {error && <ErrorState title={error} />}
      <FormSection title="Receipt Or Exception Evidence">
        <FormSelection
          name="outcome"
          label="What The Evidence Establishes"
          value={value.outcome ?? ""}
          error={errors.outcome}
          options={Object.entries(collectionOutcomeLabels).map(
            ([value, label]) => ({ value, label }),
          )}
          onValueChange={(outcome) =>
            change({ outcome: outcome as CollectionEvidenceInput["outcome"] })
          }
        />
        <ConfiguredFields
          fields={collectionEvidenceFields}
          values={value}
          errors={errors}
          onValueChange={(key, text) => change({ [key]: text })}
        />
      </FormSection>
      <FormActions>
        <Button type="submit">Record Evidence</Button>
        {error && <ReloadRecordButton onDiscard={() => clear()} />}
      </FormActions>
    </form>
  );
}
