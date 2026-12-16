"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  sterileSetFields,
  sterileContentFields,
  sterilePackFields,
  type SterileSetInput,
  type SterileSetView,
  type SterilePackInput,
  type SterilePackView,
  type SterileSetVersion,
} from "@rikuj/care-contracts/sterile-supply-view";
import { sourceEvidenceFieldDefinitions } from "@rikuj/care-contracts/source-evidence-view";
import { validationMessage } from "@rikuj/care-contracts/validation-message";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormActions, FormField, FormSection } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { ConfiguredFields } from "@rikuj/ui/configured-fields";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { MetricCard } from "@rikuj/ui/dashboard";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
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
import { useScopedTableView } from "../workspace/use-table-view";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { ReloadRecordButton } from "../workspace/reload-record-button";
import {
  sterileSetStore,
  sterilePackStore,
  sterileSetsFor,
  sterilePacksFor,
  sterileSupplyRepository,
} from "./sterile-supply-repository";
import { PackProcessingPanel } from "./sterile-processing-pages";
import {
  sterileCycleStore,
  sterileCyclesFor,
} from "./sterile-processing-repository";
import { PackHandoffPanel } from "./pack-handoff-pages";
const setHref = (id: string) =>
    pageRegistry.build("support.sterileSet", { set: id }),
  packHref = (id: string) =>
    pageRegistry.build("support.sterilePack", { pack: id });
function Contents({ items }: { items: SterileSetVersion["contents"] }) {
  return (
    <ul className="grid gap-5">
      {items.map((item, index) => (
        <li key={index} className="border-b pb-4 last:border-0">
          <RecordFieldList
            fields={sterileContentFields.map((field) => ({
              key: field.key,
              label: field.label,
              value: item[field.key] ?? "Not Recorded",
            }))}
          />
        </li>
      ))}
    </ul>
  );
}
export function SterileSupplyHome() {
  const context = useLocalActionContext(),
    w = useWorkspace(),
    sets = sterileSetStore.useValue(),
    packs = sterilePackStore.useValue(),
    cycles = sterileCycleStore.useValue();
  const sections = [
    {
      key: "support.sterileSets",
      label: "Set Definitions",
      count: sterileSetsFor(sets, context).length,
    },
    {
      key: "support.sterileCycles",
      label: "Cycle Evidence Records",
      count: sterileCyclesFor(cycles, context).length,
    },
    {
      key: "support.sterilePacks",
      label: "Physical Packs",
      count: sterilePacksFor(packs, context).length,
    },
  ] as const;
  return (
    <PageLayout width="wide">
      <PageHeader title={pageRegistry.get("support.sterile").title} />
      <div className="grid gap-4 sm:grid-cols-3">
        {sections
          .filter((section) =>
            pageRegistry.isVisible(section.key, w.displayContext),
          )
          .map((section) => (
            <MetricCard
              key={section.key}
              label={section.label}
              value={section.count}
              labelRows={2}
              detail={
                <Button asChild variant="outline" size="sm">
                  <WorkspaceLink href={pageRegistry.build(section.key)}>
                    Open {section.label}
                  </WorkspaceLink>
                </Button>
              }
            />
          ))}
      </div>
    </PageLayout>
  );
}
const setHelper = createColumnHelper<DataTableFeatures, SterileSetView>(),
  packHelper = createColumnHelper<DataTableFeatures, SterilePackView>();
export function SterileSetList() {
  const context = useLocalActionContext(),
    state = sterileSetStore.useValue();
  const columns = setHelper.columns([
    setHelper.accessor((row) => row.versions.at(-1)!.name, {
      id: "name",
      header: "Set Name",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={setHref(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    setHelper.accessor(
      (row) => row.versions.at(-1)!.sourceSetReference ?? "Not Recorded",
      { id: "reference", header: "Source Set Reference" },
    ),
    setHelper.accessor((row) => row.versions.at(-1)!.version, {
      id: "version",
      header: "Contents Version",
    }),
    setHelper.accessor((row) => row.versions.at(-1)!.contents.length, {
      id: "items",
      header: "Described Item Types",
    }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.sterileSets",
    ["name", "reference", "version", "items"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.sterileSets").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.sterileSets" />}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("support.sterileSetNew")}>
              <ActionIcon intent="record" />
              Record Set Definition
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Set Definitions"
          value={sterileSetsFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Revised Definitions"
          value={
            sterileSetsFor(state, context).filter(
              (row) => row.versions.length > 1,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={sterileSetsFor(state, context)}
        getRowId={(row) => row.publicId}
        rowLabel={(row) => row.versions.at(-1)!.name}
        view={view}
        onViewChange={onViewChange}
        labels={{
          name: "Set Name",
          reference: "Source Set Reference",
          version: "Contents Version",
          items: "Described Item Types",
        }}
      />
    </PageLayout>
  );
}
export function SterileSetForm({ existing }: { existing?: SterileSetView }) {
  const context = useLocalActionContext(),
    router = useRouter(),
    latest = existing?.versions.at(-1);
  const [expectedVersion] = useState(latest?.version ?? 0),
    [values, setValues] = useState<SterileSetInput>(() =>
      latest
        ? {
            name: latest.name,
            sourceSetReference: latest.sourceSetReference,
            referenceIssuer: latest.referenceIssuer,
            contentsContext: latest.contentsContext,
            sourceName: latest.sourceName,
            sourceTimingText: latest.sourceTimingText,
            evidence: latest.evidence,
            contents: structuredClone(latest.contents),
          }
        : {
            name: "",
            contentsContext: "",
            sourceName: "",
            sourceTimingText: "",
            evidence: "",
            contents: [{ itemDescription: "", quantityContext: "" }],
          },
    );
  const [reason, setReason] = useState(""),
    [error, setError] = useState(""),
    [dirty, setDirty] = useState(false),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty);
  const changed = (next: SterileSetInput) => {
    setValues(next);
    setDirty(true);
    setError("");
    setKey(crypto.randomUUID());
  };
  const pageKey = existing ? "support.sterileSetEdit" : "support.sterileSetNew";
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey={pageKey}
            parameters={{ set: existing?.publicId ?? "" }}
          />
        }
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = sterileSupplyRepository.saveSet(
              values,
              context,
              key,
              existing
                ? { id: existing.publicId, expectedVersion, reason }
                : undefined,
            );
            clear();
            setDirty(false);
            router.replace(setHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Save Set Definition"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Set And Contents Basis">
          <ConfiguredFields
            fields={sterileSetFields}
            values={values}
            onValueChange={(name, value) =>
              changed({ ...values, [name]: value })
            }
          />
        </FormSection>
        {values.contents.map((item, index) => (
          <FormSection
            key={index}
            title={item.itemDescription || "Content Item"}
          >
            <ConfiguredFields
              fields={sterileContentFields}
              values={item}
              onValueChange={(name, value) =>
                changed({
                  ...values,
                  contents: values.contents.map((row, position) =>
                    position === index ? { ...row, [name]: value } : row,
                  ),
                })
              }
            />
            <div>
              <Button
                type="button"
                variant="outline"
                disabled={values.contents.length === 1}
                onClick={() =>
                  changed({
                    ...values,
                    contents: values.contents.filter(
                      (_, position) => position !== index,
                    ),
                  })
                }
              >
                Remove Item
              </Button>
            </div>
          </FormSection>
        ))}
        <div>
          <Button
            type="button"
            variant="outline"
            onClick={() =>
              changed({
                ...values,
                contents: [
                  ...values.contents,
                  { itemDescription: "", quantityContext: "" },
                ],
              })
            }
          >
            Add Content Item
          </Button>
        </div>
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
                  ? setHref(existing.publicId)
                  : pageRegistry.build("support.sterileSets")
              }
            >
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Set Definition</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function SterileSetDetail({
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
    state = sterileSetStore.useValue(),
    packs = sterilePackStore.useValue(),
    w = useWorkspace();
  const row = sterileSetsFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  const selected =
    version === undefined
      ? row?.versions.at(-1)
      : row?.versions.find((v) => v.version === version);
  if (!row || !selected)
    return <UnavailablePage title="Set Version Not Found In This Workspace" />;
  if (edit) return <SterileSetForm key={row.publicId} existing={row} />;
  const linked = sterilePacksFor(packs, context).filter(
    (pack) =>
      pack.setId === publicId &&
      (version === undefined || pack.setVersion === version),
  );
  const versionHref = (n: number) =>
    pageRegistry.build("support.sterileSetVersion", {
      set: publicId,
      version: String(n),
    });
  const recorded = (v: SterileSetVersion) =>
    `${formatInstant(v.recordedAt, w.facility.timezone)} · ${profiles.find((p) => p.id === v.recordedBy)?.name ?? "Account Reference Unavailable"}`;
  return (
    <PageLayout width="standard">
      <PageHeader
        title={
          version === undefined
            ? selected.name
            : `${selected.name} · Version ${version}`
        }
        reference={publicId}
        actions={
          version === undefined ? (
            <Button asChild variant="outline">
              <WorkspaceLink
                href={pageRegistry.build("support.sterileSetEdit", {
                  set: publicId,
                })}
              >
                <ActionIcon intent="edit" />
                Revise Contents
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
      />
      {version !== undefined && (
        <div>
          <Button asChild variant="outline">
            <WorkspaceLink href={setHref(publicId)}>
              Current Definition
            </WorkspaceLink>
          </Button>
        </div>
      )}
      {(section === "overview" || version !== undefined) && (
        <>
          <FormSection title="Set Definition Information">
            <RecordFieldList
              fields={[
                ...sterileSetFields.map((field) => ({
                  key: field.key,
                  label: field.label,
                  value: selected[field.key] ?? "Not Recorded",
                })),
                {
                  key: "version",
                  label: "Contents Version",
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
          <FormSection title="Described Contents">
            <Contents items={selected.contents} />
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
        <FormSection title="Related Physical Packs">
          {linked.length ? (
            <ul className="grid gap-3">
              {linked.map((pack, index) => (
                <li key={pack.publicId}>
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={packHref(pack.publicId)}
                  >
                    {pack.sourcePackReference ?? `Physical Pack ${index + 1}`} ·{" "}
                    {pack.setName} · Contents Version {pack.setVersion}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-muted-foreground">
              No Physical Pack Recorded
            </p>
          )}
          {version === undefined && (
            <div>
              <Button asChild variant="outline">
                <WorkspaceLink
                  href={pageRegistry.build("support.sterilePackNew")}
                >
                  Record Physical Pack
                </WorkspaceLink>
              </Button>
            </div>
          )}
        </FormSection>
      )}
      {section === "history" && (
        <FormSection title="Contents Versions">
          <RecordVersionList
            entries={[...row.versions].reverse().map((v) => ({
              key: String(v.version),
              link: (
                <WorkspaceLink
                  className="text-primary hover:underline"
                  href={versionHref(v.version)}
                >
                  Version {v.version}
                </WorkspaceLink>
              ),
              description: `${v.name} · ${v.contents.length} Described Item Types`,
              recorded: recorded(v),
              reason: v.changeReason ?? "Initial Capture",
            }))}
          />
        </FormSection>
      )}
    </PageLayout>
  );
}
export function SterilePackList() {
  const context = useLocalActionContext(),
    state = sterilePackStore.useValue();
  const columns = packHelper.columns([
    packHelper.accessor("sourcePackReference", {
      header: "Source Pack Reference",
      cell: ({ getValue }) => getValue() ?? "Not Recorded",
    }),
    packHelper.accessor("setName", {
      header: "Set At Capture",
      enableHiding: false,
      cell: ({ row, getValue }) => (
        <WorkspaceLink
          className="font-medium text-primary hover:underline"
          href={packHref(row.original.publicId)}
        >
          {getValue()}
        </WorkspaceLink>
      ),
    }),
    packHelper.accessor("setVersion", { header: "Contents Version" }),
    packHelper.accessor("custodyContext", { header: "Reported Custody" }),
  ]);
  const { view, onViewChange } = useScopedTableView(
    "support.sterilePacks",
    ["sourcePackReference", "setName", "setVersion", "custodyContext"],
    [],
  );
  return (
    <PageLayout width="full">
      <PageHeader
        title={pageRegistry.get("support.sterilePacks").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.sterilePacks" />}
        actions={
          <Button asChild>
            <WorkspaceLink href={pageRegistry.build("support.sterilePackNew")}>
              <ActionIcon intent="record" />
              Record Physical Pack
            </WorkspaceLink>
          </Button>
        }
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <MetricCard
          label="Physical Packs"
          value={sterilePacksFor(state, context).length}
          labelRows={2}
        />
        <MetricCard
          label="Source Reference Not Recorded"
          value={
            sterilePacksFor(state, context).filter(
              (row) => !row.sourcePackReference,
            ).length
          }
          labelRows={2}
        />
      </div>
      <DataTable
        columns={columns}
        data={sterilePacksFor(state, context)}
        getRowId={(row) => row.publicId}
        rowLabel={(row) =>
          row.sourcePackReference ?? `${row.setName} · Physical Pack`
        }
        view={view}
        onViewChange={onViewChange}
        labels={{
          sourcePackReference: "Source Pack Reference",
          setName: "Set At Capture",
          setVersion: "Contents Version",
          custodyContext: "Reported Custody",
        }}
      />
    </PageLayout>
  );
}
export function SterilePackForm() {
  const context = useLocalActionContext(),
    sets = sterileSetStore.useValue(),
    router = useRouter();
  const [values, setValues] = useState<SterilePackInput>({
    setId: "",
    setVersion: 0,
    packIdentityContext: "",
    contentsVerificationContext: "",
    custodyContext: "",
    sourceName: "",
    sourceTimingText: "",
    evidence: "",
  });
  const [dirty, setDirty] = useState(false),
    [error, setError] = useState(""),
    [key, setKey] = useState(() => crypto.randomUUID());
  const clear = useUnsavedChanges(dirty),
    changed = (next: SterilePackInput) => {
      setValues(next);
      setDirty(true);
      setError("");
      setKey(crypto.randomUUID());
    };
  const options = sterileSetsFor(sets, context).flatMap((set) =>
    set.versions.map((version) => ({
      value: set.publicId + "@" + version.version,
      label: version.name + " · Version " + version.version,
    })),
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        title={pageRegistry.get("support.sterilePackNew").title}
        breadcrumbs={<PageBreadcrumbs pageKey="support.sterilePackNew" />}
      />
      <form
        className="grid gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            const row = sterileSupplyRepository.recordPack(
              values,
              context,
              key,
            );
            clear();
            setDirty(false);
            router.replace(packHref(row.publicId));
          } catch (e) {
            setError(validationMessage(e, "Unable To Record Pack"));
          }
        }}
      >
        {error && <ErrorState title={error} />}
        <FormSection title="Physical Pack And Contents Basis">
          <FormSelection
            name="setVersion"
            label="Set Contents Version"
            value={
              values.setId ? values.setId + "@" + values.setVersion : "none"
            }
            options={[
              { value: "none", label: "Select A Contents Version" },
              ...options,
            ]}
            onValueChange={(value) => {
              const [id, version] = value.split("@");
              changed({
                ...values,
                setId: value === "none" ? "" : id!,
                setVersion: value === "none" ? 0 : Number(version),
              });
            }}
          />
          <ConfiguredFields
            fields={sterilePackFields}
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
            <WorkspaceLink href={pageRegistry.build("support.sterilePacks")}>
              Cancel
            </WorkspaceLink>
          </Button>
          <Button type="submit">Save Pack Record</Button>
        </FormActions>
      </form>
    </PageLayout>
  );
}
export function SterilePackDetail({
  publicId,
  section = "overview",
}: {
  publicId: string;
  section?:
    "overview" | "contents" | "processing" | "dispositions" | "handoffs";
}) {
  const context = useLocalActionContext(),
    state = sterilePackStore.useValue(),
    sets = sterileSetStore.useValue(),
    w = useWorkspace();
  const row = sterilePacksFor(state, context).find(
    (row) => row.publicId === publicId,
  );
  if (!row) return <UnavailablePage title="Pack Not Found In This Workspace" />;
  const current = sterileSetsFor(sets, context).find(
    (set) => set.publicId === row.setId,
  );
  return (
    <PageLayout width="standard">
      <PageHeader
        reference={row.publicId}
        title={row.sourcePackReference ?? `${row.setName} · Physical Pack`}
        breadcrumbs={
          <PageBreadcrumbs
            pageKey="support.sterilePack"
            parameters={{ pack: publicId }}
          />
        }
      />

      {(section === "overview" || section === "contents") && (
        <>
          <WorkspaceLink
            className="font-medium text-primary hover:underline"
            href={pageRegistry.build("support.sterileSetVersion", {
              set: row.setId,
              version: String(row.setVersion),
            })}
          >
            {row.setName} · Contents Version {row.setVersion}
          </WorkspaceLink>
          {current?.versions.at(-1)?.version !== row.setVersion && (
            <p className="text-sm text-muted-foreground">
              {current
                ? "Newer Contents Version Available"
                : "Set Definition Unavailable"}
            </p>
          )}
        </>
      )}
      {section === "overview" && (
        <FormSection title="Pack At Capture">
          <RecordFieldList
            fields={[
              ...sterilePackFields.map((field) => ({
                key: field.key,
                label: field.label,
                value: row[field.key] ?? "Not Recorded",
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
      )}
      {section === "processing" && (
        <PackProcessingPanel packId={row.publicId} section="cycles" />
      )}
      {section === "dispositions" && (
        <PackProcessingPanel packId={row.publicId} section="dispositions" />
      )}
      {section === "handoffs" && <PackHandoffPanel packId={row.publicId} />}
      {section === "contents" && (
        <FormSection title="Captured Contents Basis">
          <Contents items={row.contentsSnapshot} />
        </FormSection>
      )}
    </PageLayout>
  );
}
