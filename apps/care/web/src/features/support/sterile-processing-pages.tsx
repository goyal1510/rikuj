"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  sterileCycleFields,
  sterileCycleResultOptions,
  packDispositionFields,
  packDispositionOptions,
  packDispositionReview,
  type SterileCycleInput,
  type SterileCycleView,
  type SterileCycleVersion,
  type PackDispositionInput,
} from "@rikuj/care-contracts/sterile-processing-view";
import {
  sourceEvidenceEntryLabel,
  sourceEvidenceFieldDefinitions,
} from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormField, FormSection } from "@rikuj/ui/form-layout";
import { FormSelection, FormMultiSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage } from "@rikuj/ui/page-state";
import {
  DataTable,
  createColumnHelper,
  type DataTableFeatures,
} from "@rikuj/ui/data-table";
import { formatInstant } from "@rikuj/values/instant";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { PageBreadcrumbs } from "../workspace/page-breadcrumbs";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { sterilePackStore, sterilePacksFor } from "./sterile-supply-repository";
import {
  sterileCycleStore,
  packDispositionStore,
  sterileCyclesFor,
  packDispositionsFor,
  sterileProcessingRepository,
} from "./sterile-processing-repository";
const cycleHref = (id: string) =>
    pageRegistry.build("support.sterileCycle", { cycle: id }),
  dispositionHref = (id: string) =>
    pageRegistry.build("support.packDisposition", { disposition: id });
const resultLabel = (value: SterileCycleInput["sourceResult"]) =>
  sterileCycleResultOptions.find((option) => option.value === value)!.label;
export function PackProcessingPanel({
  packId,
  section,
}: {
  packId: string;
  section?: "cycles" | "dispositions";
}) {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    cyclesState = sterileCycleStore.useValue(),
    dispositionsState = packDispositionStore.useValue();
  const cycles = sterileCyclesFor(cyclesState, context),
    evidence = cycles.flatMap((cycle) =>
      cycle.versions
        .filter((version) => version.packIds.includes(packId))
        .map((version) => ({ cycleId: cycle.publicId, version })),
    ),
    statements = packDispositionsFor(dispositionsState, context).filter(
      (row) => row.packId === packId,
    ),
    latest = statements.at(-1),
    flags = latest ? packDispositionReview(latest, cycles) : [];
  return (
    <>
      {section !== "dispositions" && (
        <FormSection title="Recorded Processing Evidence">
          {evidence.length ? (
            <ul className="grid gap-3">
              {evidence.map((item) => (
                <li key={item.cycleId + "@" + item.version.version}>
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("support.sterileCycleVersion", {
                      cycle: item.cycleId,
                      version: String(item.version.version),
                    })}
                  >
                    {item.version.sourceCycleReference ??
                      item.version.processingOrganisation}{" "}
                    · Version {item.version.version} ·{" "}
                    {resultLabel(item.version.sourceResult)}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Processing Cycle Evidence Recorded
            </p>
          )}
          <div>
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("support.sterileCycleNew")}
              >
                Record Cycle Evidence
              </WorkspaceLink>
            </Button>
          </div>
        </FormSection>
      )}
      {section !== "cycles" && (
        <FormSection title="Recorded Pack Dispositions">
          {latest && (
            <StatusBadge tone={flags.length ? "warning" : "neutral"}>
              {
                packDispositionOptions.find(
                  (option) => option.value === latest.disposition,
                )!.label
              }
            </StatusBadge>
          )}
          {flags.length > 0 && (
            <ul className="grid gap-2 text-sm">
              {flags.map((flag) => (
                <li key={flag}>{flag}</li>
              ))}
            </ul>
          )}
          {statements.length ? (
            <ul className="grid gap-3">
              {[...statements].reverse().map((row) => (
                <li key={row.publicId}>
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={dispositionHref(row.publicId)}
                  >
                    {sourceEvidenceEntryLabel(
                      statements,
                      row.publicId,
                      (item) =>
                        packDispositionOptions.find(
                          (option) => option.value === item.disposition,
                        )!.label,
                      w.facility.timezone,
                    )}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Disposition Statement Recorded
            </p>
          )}
          <div>
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("support.packDispositionNew", {
                  pack: packId,
                })}
              >
                Record Source Disposition
              </WorkspaceLink>
            </Button>
          </div>
        </FormSection>
      )}
    </>
  );
}
const helper = createColumnHelper<DataTableFeatures, SterileCycleView>();
export function SterileCycleList() {
  const context = useLocalActionContext(),
    state = sterileCycleStore.useValue();
  const columns = helper.columns([
    helper.accessor((row) => row.versions.at(-1)!.processingOrganisation, {
      id: "organisation",
      header: "Processing Organisation",
      enableGrouping: true,
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={cycleHref(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    helper.accessor(
      (row) => row.versions.at(-1)!.sourceCycleReference ?? "Not Recorded",
      { id: "reference", header: "Source Cycle Reference" },
    ),
    helper.accessor((row) => resultLabel(row.versions.at(-1)!.sourceResult), {
      id: "result",
      header: "Source Result",
      enableGrouping: true,
    }),
    helper.accessor((row) => row.versions.at(-1)!.packIds.length, {
      id: "packs",
      header: "Referenced Packs",
    }),
    helper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Evidence Version",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.sterileCycles",
    ["organisation", "reference", "result", "packs", "version"],
    ["organisation", "result"],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.sterileCycles").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.sterileCycles" />}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("support.sterileCycleNew")}>
              <ActionIcon intent="record" />
              Record Cycle Evidence
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Cycle Evidence Records"
          value={sterileCyclesFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Result Not Established"
          value={
            sterileCyclesFor(state, context).filter(
              (row) => row.versions.at(-1)!.sourceResult === "unknown",
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={sterileCyclesFor(state, context)}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          row.versions.at(-1)!.sourceCycleReference ??
          row.versions.at(-1)!.processingOrganisation
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          organisation: "Processing Organisation",
          reference: "Source Cycle Reference",
          result: "Source Result",
          packs: "Referenced Packs",
          version: "Evidence Version",
        }}
      />
    </PageLayout>
  );
}
export function SterileCycleForm({
  existing,
}: {
  existing?: SterileCycleView;
}) {
  const context = useLocalActionContext(),
    packsState = sterilePackStore.useValue(),
    router = useRouter(),
    latest = existing?.versions.at(-1);
  const [expectedVersion] = useState(latest?.version ?? 0),
    [values, setValues] = useState<SterileCycleInput>(() =>
      latest
        ? {
            packIds: [...latest.packIds],
            processingOrganisation: latest.processingOrganisation,
            sourceCycleReference: latest.sourceCycleReference,
            referenceIssuer: latest.referenceIssuer,
            machineContext: latest.machineContext,
            processingContext: latest.processingContext,
            sourceResult: latest.sourceResult,
            sourceName: latest.sourceName,
            sourceTimingText: latest.sourceTimingText,
            evidence: latest.evidence,
          }
        : {
            packIds: [],
            processingOrganisation: "",
            processingContext: "",
            sourceResult: "unknown",
            sourceName: "",
            sourceTimingText: "",
            evidence: "",
          },
    );
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: SterileCycleInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  const pageKey = existing
    ? "support.sterileCycleEdit"
    : "support.sterileCycleNew";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{ cycle: existing?.publicId ?? "" }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = sterileProcessingRepository.saveCycle(
              values,
              context,
              key,
              existing
                ? { id: existing.publicId, expectedVersion, reason }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(cycleHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Cycle Evidence"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Pack Membership And Source Result">
          <FormMultiSelection
            name="packs"
            label="Physical Packs"
            values={values.packIds}
            options={sterilePacksFor(packsState, context).map((pack) => ({
              value: pack.publicId,
              label:
                (pack.sourcePackReference ?? pack.setName) +
                " · Contents V" +
                pack.setVersion,
            }))}
            onValuesChange={(packIds) => changed({ ...values, packIds })}
          />
          <FormSelection
            name="result"
            label="Source-Reported Cycle Result"
            value={values.sourceResult}
            options={sterileCycleResultOptions}
            onValueChange={(value) =>
              changed({
                ...values,
                sourceResult: value as SterileCycleInput["sourceResult"],
              })
            }
          />
          <ConfiguredFields
            fields={sterileCycleFields}
            values={values}
            onValueChange={(name, value) =>
              changed({ ...values, [name]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(name, value) =>
              changed({ ...values, [name]: value })
            }
          />
          {existing && (
            <FormField name="reason" label="Change Reason">
              {(props) => (
                <Textarea
                  {...props}
                  value={reason}
                  onChange={(event) => {
                    setReason(event.target.value);
                    setDirty(true);
                    setKey(crypto.randomUUID());
                  }}
                />
              )}
            </FormField>
          )}
        </FormSection>
        <FormActions>
          {error && <ReloadRecordButton onDiscard={clear} />}
          <Button asChild variant="outline">
            <WorkspaceLink
              href={
                existing
                  ? cycleHref(existing.publicId)
                  : pageRegistry.build("support.sterileCycles")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Cycle Evidence</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function SterileCycleDetail({
  publicId,
  edit = false,
  section = "overview",
  version,
}: {
  publicId: string;
  edit?: boolean;
  section?: "overview" | "packs" | "history";
  version?: number;
}) {
  const context = useLocalActionContext(),
    state = sterileCycleStore.useValue(),
    w = useWorkspace();
  const row = sterileCyclesFor(state, context).find(
    (r) => r.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  if (!row || !selected)
    return (
      <UnavailablePage title="Cycle Version Not Found In This Workspace" />
    );
  if (edit) return <SterileCycleForm key={publicId} existing={row} />;
  const recorded = (v: SterileCycleVersion) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Account Reference Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={publicId}
        title={selected.sourceCycleReference ?? selected.processingOrganisation}
        actions={
          version === undefined ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("support.sterileCycleEdit", {
                  cycle: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Cycle Evidence
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {version !== undefined && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={cycleHref(publicId)}>
              Current Evidence
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {(section === "overview" || version !== undefined) && (
        <>
          <FormSection title="Cycle Evidence Information">
            <RecordFieldList
              fields={[
                {
                  key: "result",
                  label: "Source-Reported Cycle Result",
                  value: (
                    <StatusBadge tone="neutral">
                      {resultLabel(selected.sourceResult)}
                    </StatusBadge>
                  ),
                },
                ...sterileCycleFields.map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: selected[field.key] ?? "Not Recorded",
                })),
                {
                  key: "version",
                  label: "Evidence Version",
                  value: selected.version,
                },
                {
                  key: "recorded",
                  label: "Recorded",
                  value: recorded(selected),
                },
                {
                  key: "reason",
                  label: "Change Reason",
                  value: selected.changeReason ?? "Initial Capture",
                },
              ]}
            />
          </FormSection>
          <FormSection title="Source Evidence">
            <RecordFieldList
              fields={sourceEvidenceFieldDefinitions.map((field) => ({
                key: field.key,
                label: field.label,
                value: selected[field.key],
              }))}
            />
          </FormSection>
        </>
      )}
      {(section === "packs" || version !== undefined) && (
        <FormSection title="Packs At Evidence Capture">
          <ul className="grid gap-5">
            {selected.packSnapshots.map((pack) => (
              <li
                key={pack.publicId}
                className="grid gap-3 border-b pb-4 last:border-0"
              >
                <WorkspaceLink
                  className="font-medium text-primary hover:underline"
                  href={pageRegistry.build("support.sterilePack", {
                    pack: pack.publicId,
                  })}
                >
                  {pack.sourcePackReference ??
                    "Source Pack Reference Not Recorded"}{" "}
                  · {pack.setName} · Contents Version {pack.setVersion}
                </WorkspaceLink>
                <RecordFieldList
                  fields={pack.contentsSnapshot.map((item, index) => ({
                    key: String(index),
                    label: item.itemDescription,
                    value:
                      (item.quantity ?? "Quantity Not Recorded") +
                      " · " +
                      (item.unitText ?? "Unit Not Recorded"),
                  }))}
                />
              </li>
            ))}
          </ul>
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Evidence Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={pageRegistry.build("support.sterileCycleVersion", {
                    cycle: publicId,
                    version: String(v.version),
                  })}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.sourceCycleReference ?? v.processingOrganisation} · ${resultLabel(v.sourceResult)}`,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
export function PackDispositionForm({ packId }: { packId: string }) {
  const context = useLocalActionContext(),
    packsState = sterilePackStore.useValue(),
    cyclesState = sterileCycleStore.useValue(),
    statementsState = packDispositionStore.useValue(),
    router = useRouter();
  const pack = sterilePacksFor(packsState, context).find(
    (row) => row.publicId === packId,
  );
  const [expectedCount] = useState(
      () =>
        packDispositionsFor(statementsState, context).filter(
          (row) => row.packId === packId,
        ).length,
    ),
    [values, setValues] = useState<PackDispositionInput>({
      packId,
      sourceCycleContext: "",
      decisionContext: "",
      disposition: "unknown",
      sourceName: "",
      sourceTimingText: "",
      evidence: "",
    });
  const [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: PackDispositionInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  if (!pack)
    return <UnavailablePage title="Pack Not Found In This Workspace" />;
  const options = sterileCyclesFor(cyclesState, context).flatMap((cycle) =>
    cycle.versions
      .filter((version) => version.packIds.includes(packId))
      .map((version) => ({
        value: cycle.publicId + "@" + version.version,
        label: `${version.sourceCycleReference ?? version.processingOrganisation} · Version ${version.version} · ${resultLabel(version.sourceResult)}`,
      })),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.packDispositionNew").title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="support.packDispositionNew"
            parameters={{ pack: packId }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = sterileProcessingRepository.recordDisposition(
              values,
              expectedCount,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(dispositionHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Disposition"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Pack And Exact Evidence Basis">
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("support.sterilePack", { pack: packId })}
          >
            {pack.sourcePackReference ?? pack.setName}
          </WorkspaceLink>
          <FormSelection
            name="cycle"
            label="Linked Cycle Evidence Version"
            value={
              values.cycleId
                ? values.cycleId + "@" + values.cycleVersion
                : "none"
            }
            options={[
              { value: "none", label: "Processing Evidence Not Linked" },
              ...options,
            ]}
            onValueChange={(value) => {
              const [id, version] = value.split("@");
              changed({
                ...values,
                cycleId: value === "none" ? undefined : id,
                cycleVersion: value === "none" ? undefined : Number(version),
              });
            }}
          />
          <FormSelection
            name="disposition"
            label="Source-Reported Disposition"
            value={values.disposition}
            options={packDispositionOptions}
            onValueChange={(value) =>
              changed({
                ...values,
                disposition: value as PackDispositionInput["disposition"],
              })
            }
          />
          <ConfiguredFields
            fields={packDispositionFields}
            values={values}
            onValueChange={(name, value) =>
              changed({ ...values, [name]: value })
            }
          />
        </FormSection>
        <FormSection title="Source Context">
          <ConfiguredFields
            fields={sourceEvidenceFieldDefinitions}
            values={values}
            onValueChange={(name, value) =>
              changed({ ...values, [name]: value })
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
          <Button type="submit">Save Source Disposition</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function PackDispositionDetail({ publicId }: { publicId: string }) {
  const context = useLocalActionContext(),
    state = packDispositionStore.useValue(),
    packState = sterilePackStore.useValue(),
    cyclesState = sterileCycleStore.useValue(),
    w = useWorkspace();
  const row = packDispositionsFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (
    !row ||
    !sterilePacksFor(packState, context).some(
      (pack) => pack.publicId === row.packId,
    )
  )
    return <UnavailablePage title="Disposition Not Found In This Workspace" />;
  const cycles = sterileCyclesFor(cyclesState, context),
    flags = packDispositionReview(row, cycles);
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={"Source Pack Disposition"}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="support.packDisposition"
            parameters={{ pack: row.packId, disposition: publicId }}
          />
        }
      />
      <div>
        <StatusBadge tone={flags.length ? "warning" : "neutral"}>
          {
            packDispositionOptions.find(
              (option) => option.value === row.disposition,
            )!.label
          }
        </StatusBadge>
      </div>
      {flags.length > 0 && (
        <FormSection title="Source Evidence Review">
          <ul className="grid gap-2 text-sm">
            {flags.map((flag) => (
              <li key={flag}>{flag}</li>
            ))}
          </ul>
        </FormSection>
      )}
      <WorkspaceLink
        className="font-medium text-primary hover:underline"
        href={pageRegistry.build("support.sterilePack", { pack: row.packId })}
      >
        {" "}
        {row.packReference ?? "Source Pack Reference Not Recorded"}
      </WorkspaceLink>
      {row.cycleId && (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={pageRegistry.build("support.sterileCycleVersion", {
            cycle: row.cycleId,
            version: String(row.cycleVersion),
          })}
        >
          {pageRegistry.recordLabel("support.sterileCycle")} ·{" "}
          {`Version ${row.cycleVersion}`} ·{" "}
          {row.cycleResultAtCapture
            ? resultLabel(row.cycleResultAtCapture)
            : "Result Not Established"}
        </WorkspaceLink>
      )}
      <FormSection title="Recorded Source Statement">
        <RecordFieldList
          fields={[
            ...packDispositionFields.map((field) => ({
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
              value: `${formatInstant(row.recordedAt, w.facility.timezone)} · ${profiles.find((profile) => profile.id === row.recordedBy)?.name ?? "Account Reference Unavailable"}`,
            },
          ]}
        />
      </FormSection>
    </PageLayout>
  );
}
