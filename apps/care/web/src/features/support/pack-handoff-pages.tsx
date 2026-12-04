"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  packHandoffFields,
  packHandoffOptions,
  packHandoffReview,
  type PackHandoffInput,
  type PackHandoffView,
} from "@rikuj/care-contracts/pack-handoff-view";
import {
  packCycleEvidence,
  packDispositionReview,
  packDispositionOptions,
} from "@rikuj/care-contracts/sterile-processing-view";
import {
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageLayout, PageHeader } from "@rikuj/ui/page-layout";
import { FormSection, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Button } from "@rikuj/ui/button";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { inLocalScope } from "../local/action-context";
import { performedWorkStore } from "../clinical/performed-work-repository";
import { sterilePackStore, sterilePacksFor } from "./sterile-supply-repository";
import {
  sterileCycleStore,
  sterileCyclesFor,
  packDispositionStore,
  packDispositionsFor,
} from "./sterile-processing-repository";
import {
  packHandoffStore,
  packHandoffsFor,
  packHandoffRepository,
} from "./pack-handoff-repository";
const handoffHref = (id: string) =>
  pageRegistry.build("support.packHandoff", { handoff: id });
const label = (kind: PackHandoffInput["kind"]) =>
  packHandoffOptions.find((option) => option.value === kind)!.label;
export function PackHandoffPanel({ packId }: { packId: string }) {
  const context = useLocalActionContext(),
    state = packHandoffStore.useValue(),
    w = useWorkspace();
  const rows = packHandoffsFor(state, context).filter(
    (row) => row.packId === packId,
  );
  return (
    <FormSection title="Handoffs And Reported Use">
      {rows.length ? (
        <ul className="grid gap-3">
          {[...rows].reverse().map((row) => (
            <li key={row.publicId}>
              <WorkspaceLink
                className="font-medium text-primary hover:underline"
                href={handoffHref(row.publicId)}
              >
                {sourceEvidenceEntryLabel(
                  rows,
                  row.publicId,
                  (item) => label(item.kind),
                  w.facility.timezone,
                )}
              </WorkspaceLink>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-muted-foreground">
          No Handoff Or Use Account Recorded
        </p>
      )}
      <div>
        <Button asChild variant="outline">
          <WorkspaceLink
            href={pageRegistry.build("support.packHandoffNew", {
              pack: packId,
            })}
          >
            Record Handoff Or Use
          </WorkspaceLink>
        </Button>
      </div>
    </FormSection>
  );
}
export function PackHandoffForm({ packId }: { packId: string }) {
  const timezone = useWorkspace().facility.timezone;
  const context = useLocalActionContext(),
    router = useRouter(),
    packState = sterilePackStore.useValue(),
    handoffState = packHandoffStore.useValue(),
    dispositionState = packDispositionStore.useValue(),
    workState = performedWorkStore.useValue();
  const pack = sterilePacksFor(packState, context).find(
      (row) => row.publicId === packId,
    ),
    previous = packHandoffsFor(handoffState, context).filter(
      (row) => row.packId === packId,
    ),
    dispositions = packDispositionsFor(dispositionState, context).filter(
      (row) => row.packId === packId,
    );
  const [expectedCount] = useState(previous.length),
    [values, setValues] = useState<PackHandoffInput>({
      packId,
      kind: "dispatch",
      routeContext: "",
      conditionContext: "",
      activityContext: "",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    }),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: PackHandoffInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  if (!pack)
    return <UnavailablePage title="Pack Not Found In This Workspace" />;
  const workOptions = workState.records
    .filter((row) => inLocalScope(row, context))
    .flatMap((row) =>
      row.versions.map((version) => ({
        value: row.publicId + "@" + version.version,
        label: "V" + version.version + " · " + version.data.name,
      })),
    );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.packHandoffNew").title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="support.packHandoffNew"
            parameters={{ pack: packId }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = packHandoffRepository.record(
              values,
              expectedCount,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(handoffHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Pack Account"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Pack And Reported Activity">
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("support.sterilePack", { pack: packId })}
          >
            {pack.sourcePackReference ?? pack.setName}
          </WorkspaceLink>
          <FormSelection
            name="kind"
            label="Reported Activity"
            value={values.kind}
            options={packHandoffOptions}
            onValueChange={(kind) =>
              changed({
                ...values,
                kind: kind as PackHandoffInput["kind"],
                ...(kind !== "use"
                  ? { workId: undefined, workVersion: undefined }
                  : {}),
              })
            }
          />
          <FormSelection
            name="earlier"
            label="Related Earlier Pack Account"
            value={values.relatedHandoffId ?? "none"}
            options={[
              { value: "none", label: "Earlier Account Not Linked" },
              ...previous.map((row) => ({
                value: row.publicId,
                label: sourceEvidenceEntryLabel(
                  previous,
                  row.publicId,
                  (item) => label(item.kind),
                  timezone,
                )!,
              })),
            ]}
            onValueChange={(id) =>
              changed({
                ...values,
                relatedHandoffId: id === "none" ? undefined : id,
              })
            }
          />
          <ConfiguredFields
            fields={packHandoffFields}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Evidence Associations">
          <FormSelection
            name="disposition"
            label="Disposition Statement Basis"
            value={values.dispositionId ?? "none"}
            options={[
              { value: "none", label: "Disposition Basis Not Linked" },
              ...dispositions.map((row) => ({
                value: row.publicId,
                label: packDispositionOptions.find(
                  (option) => option.value === row.disposition,
                )!.label,
              })),
            ]}
            onValueChange={(id) =>
              changed({
                ...values,
                dispositionId: id === "none" ? undefined : id,
              })
            }
          />
          {values.kind === "use" && (
            <FormSelection
              name="work"
              label="Exact Clinical Work Version"
              value={
                values.workId
                  ? values.workId + "@" + values.workVersion
                  : "none"
              }
              options={[
                { value: "none", label: "Clinical Work Not Linked" },
                ...workOptions,
              ]}
              onValueChange={(value) => {
                const [id, version] = value.split("@");
                changed({
                  ...values,
                  workId: value === "none" ? undefined : id,
                  workVersion: value === "none" ? undefined : Number(version),
                });
              }}
            />
          )}
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(field, value) =>
              changed({ ...values, [field]: value })
            }
          />
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink
              href={pageRegistry.build("support.sterilePack", { pack: packId })}
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Pack Account</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function PackHandoffDetail({ publicId }: { publicId: string }) {
  const context = useLocalActionContext(),
    state = packHandoffStore.useValue(),
    packState = sterilePackStore.useValue(),
    cycleState = sterileCycleStore.useValue(),
    dispositionState = packDispositionStore.useValue(),
    w = useWorkspace();
  const row = packHandoffsFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (
    !row ||
    !sterilePacksFor(packState, context).some(
      (pack) => pack.publicId === row.packId,
    )
  )
    return <UnavailablePage title="Pack Account Not Found In This Workspace" />;
  return (
    <PackAccount
      row={row}
      cycles={sterileCyclesFor(cycleState, context)}
      dispositions={packDispositionsFor(dispositionState, context)}
      timezone={w.facility.timezone}
    />
  );
}
function PackAccount({
  row,
  cycles,
  dispositions,
  timezone,
}: {
  row: PackHandoffView;
  cycles: ReturnType<typeof sterileCyclesFor>;
  dispositions: ReturnType<typeof packDispositionsFor>;
  timezone: string;
}) {
  const related = dispositions.find(
      (item) => item.publicId === row.dispositionId,
    ),
    flags = [
      ...packHandoffReview(row, {
        cycleEvidence: packCycleEvidence(row.packId, cycles),
        dispositionIds: dispositions
          .filter((item) => item.packId === row.packId)
          .map((item) => item.publicId),
      }),
      ...(related ? packDispositionReview(related, cycles) : []),
    ];
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={label(row.kind)}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="support.packHandoff"
            parameters={{ pack: row.packId, handoff: row.publicId }}
          />
        }
      />
      {flags.length > 0 && (
        <FormSection title="Source Evidence Review">
          <ul className="grid gap-2 text-sm">
            {[...new Set(flags)].map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      <FormSection title="Related Records">
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("support.sterilePack", { pack: row.packId })}
        >
          {" "}
          {row.packReference ?? "Source Pack Reference Not Recorded"}
        </WorkspaceLink>
        {row.relatedHandoffId && (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={handoffHref(row.relatedHandoffId)}
          >
            Earlier Pack Account
          </WorkspaceLink>
        )}
        {row.dispositionId && (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("support.packDisposition", {
              disposition: row.dispositionId,
            })}
          >
            Disposition Basis
          </WorkspaceLink>
        )}
        {row.workId && row.workVersion && (
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("clinical.workVersion", {
              work: row.workId,
              version: String(row.workVersion),
            })}
          >
            {pageRegistry.recordLabel("clinical.workVersion")} · V
            {row.workVersion} ·{" "}
            {row.workSnapshot?.patientName ?? row.workSnapshot?.patientId} ·{" "}
            {row.workSnapshot?.name}
          </WorkspaceLink>
        )}
      </FormSection>
      <FormSection title="Recorded Pack Account">
        <RecordFieldList
          fields={[
            ...packHandoffFields.map((field) => ({
              key: field.key,
              label: field.label,
              value: row[field.key],
            })),
            ...sourceEvidenceFieldDefinitions.map((field) => ({
              key: field.key,
              label: field.label,
              value: row[field.key],
            })),
            {
              key: "recorded",
              label: "Recorded",
              value:
                formatInstant(row.recordedAt, timezone) +
                " · " +
                (profiles.find((profile) => profile.id === row.recordedBy)
                  ?.name ?? "Account Reference Unavailable"),
            },
          ]}
        />
      </FormSection>
    </PageLayout>
  );
}
