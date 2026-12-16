"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { RecordFieldList } from "@rikuj/ui/record-field-list";
import { RecordVersionList } from "@rikuj/ui/record-version-list";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge, SelectionChip } from "@rikuj/ui/chips";
import { ErrorState, UnavailablePage, EmptyState } from "@rikuj/ui/page-state";
import { formatInstant } from "@rikuj/values/instant";
import { useLocalActionContext } from "../local/use-action-context";
import { inLocalScope } from "../local/action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { useWorkspace } from "../workspace/workspace-provider";
import { WorkspaceLink } from "../workspace/workspace-link";
import { patientStore } from "../patients/local-repository";
import { pageRegistry } from "../../config/navigation";
import { profiles } from "../../config/workspace";
import {
  laboratoryStore,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
import { labReportStore, labReportRepository } from "./report-repository";
export function LabReportDetail({
  publicId,
  version,
  section = "overview",
}: {
  publicId: string;
  version?: number;
  section?: "overview" | "versions" | "activity";
}) {
  const w = useWorkspace(),
    context = useLocalActionContext(),
    state = laboratoryStore.useValue(),
    reports = labReportStore.useValue(),
    router = useRouter();
  patientStore.useValue();
  const report = reports.reports.find(
    (r) => r.publicId === publicId && inLocalScope(r, context),
  );
  const request = state.requests.find(
    (r) => r.publicId === report?.requestId && labRequestInScope(r, context),
  );
  const latest = report?.versions.at(-1);
  const entry = report?.versions.find(
    (r) => r.version === (version ?? latest?.version),
  );
  const pageKey =
    section === "activity"
      ? "lab.reportActivity"
      : section === "versions"
        ? "lab.reportVersions"
        : version !== undefined
          ? "lab.reportVersion"
          : "lab.report";
  if (
    !report ||
    !request ||
    !entry ||
    !latest ||
    !pageRegistry.isVisible(pageKey, w.displayContext)
  )
    return (
      <UnavailablePage title="Report Version Not Available In This Workspace" />
    );
  const actor = (id: string) =>
    profiles.find((p) => p.id === id)?.name ?? "Recording Account Unavailable";
  const sourceWorks = state.work.filter(
    (r) => r.requestId === request.publicId && inLocalScope(r, context),
  );
  const canCapture =
    entry.version === latest.version &&
    !entry.issue &&
    pageRegistry.isVisible("lab.reportActivity", w.displayContext);
  const stateLabel = (v: typeof entry) =>
    v.issue
      ? "Issue Recorded"
      : v.verification
        ? "Verification Recorded"
        : "Draft";
  return (
    <PageLayout width="wide">
      <PageHeader
        title={pageRegistry.get(pageKey).title}
        reference={report.publicId}
        actions={
          section !== "activity" && section !== "versions" && canCapture ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.reportActivity", {
                  report: publicId,
                  version: String(entry.version),
                })}
              >
                <ActionIcon intent="review" />

                {entry.verification
                  ? "Record Source Issue"
                  : "Record Source Verification"}
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          <>
            {pageRegistry.isVisible("lab.reportedit", w.displayContext) && (
              <DropdownMenuItem asChild>
                <WorkspaceLink
                  href={pageRegistry.build("lab.reportedit", {
                    report: publicId,
                  })}
                >
                  <ActionIcon intent="prepare" />
                  Prepare New Version
                </WorkspaceLink>
              </DropdownMenuItem>
            )}
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.requestReports", {
                  request: request.publicId,
                })}
              >
                <ActionIcon intent="open" />
                Request Reports
              </WorkspaceLink>
            </DropdownMenuItem>
          </>
        }
      />
      <FormSection title="Report Information">
        <RecordFieldList
          fields={[
            {
              key: "patient",
              label: "Patient",
              value: labSubjectLabel(request, context),
            },
            { key: "title", label: "Report Title", value: entry.title },
            {
              key: "version",
              label: "Version",
              value:
                section === "versions" ? (
                  String(latest.version)
                ) : (
                  <SelectionChip
                    label="Report Version"
                    value={String(entry.version)}
                    options={report.versions.map((v) => ({
                      value: String(v.version),
                      label: `Version ${v.version}${v.issue ? " · Issued" : ""}`,
                    }))}
                    onValueChange={(value) =>
                      router.push(
                        pageRegistry.build("lab.reportVersion", {
                          report: publicId,
                          version: value,
                        }),
                      )
                    }
                  />
                ),
            },
            {
              key: "state",
              label: "Source State",
              value: (
                <StatusBadge tone={entry.issue ? "success" : "neutral"}>
                  {stateLabel(entry)}
                </StatusBadge>
              ),
            },
          ]}
        />
      </FormSection>
      {section === "versions" ? (
        <FormSection title="Version History">
          <RecordVersionList
            entries={report.versions
              .slice()
              .reverse()
              .map((v) => ({
                key: String(v.version),
                link: (
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("lab.reportVersion", {
                      report: publicId,
                      version: String(v.version),
                    })}
                  >
                    Version {v.version}
                  </WorkspaceLink>
                ),
                description: (
                  <>
                    <div>{v.title}</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      {v.sourceReportReference ??
                        "Source Reference Not Recorded"}{" "}
                      · {stateLabel(v)}
                    </div>
                  </>
                ),
                recorded: (
                  <>
                    {formatInstant(v.recordedAt, w.facility.timezone)} ·{" "}
                    {actor(v.recordedBy)}
                  </>
                ),
                reason: v.changeReason ?? "Not Recorded",
              }))}
          />
        </FormSection>
      ) : (
        <>
          {entry.version !== latest.version && (
            <p className="text-sm text-muted-foreground">
              A Newer Report Version Is Available
            </p>
          )}
          {section === "activity" ? (
            canCapture ? (
              <SourceEvent
                key={`${report.publicId}-${entry.version}-${Boolean(entry.verification)}`}
                publicId={publicId}
                version={entry.version}
                kind={entry.verification ? "issue" : "verification"}
              />
            ) : (
              <EmptyState title="Source Account Is Not Available For This Version" />
            )
          ) : (
            <>
              <FormSection title="Report Context">
                <RecordFieldList
                  fields={[
                    {
                      key: "author",
                      label: "Author As Supplied",
                      value: entry.sourceAuthor,
                    },
                    {
                      key: "reference",
                      label: "Source Reference",
                      value: entry.sourceReportReference ?? "Not Recorded",
                    },
                    {
                      key: "context",
                      label: "Source And Version Context",
                      value: entry.sourceContext,
                    },
                    {
                      key: "reason",
                      label: "Version Change Reason",
                      value: entry.changeReason ?? "Not Recorded",
                    },
                    {
                      key: "recorded",
                      label: "Recorded At",
                      value: `${formatInstant(entry.recordedAt, w.facility.timezone)} · ${actor(entry.recordedBy)}`,
                    },
                  ]}
                />
              </FormSection>
              <FormSection title="Report Content">
                <div className="whitespace-pre-wrap text-sm leading-7">
                  {entry.content}
                </div>
              </FormSection>
              <FormSection title="Exact Source Work">
                {entry.workIds.map((id) => {
                  const work = sourceWorks.find((r) => r.publicId === id);
                  if (!work)
                    return (
                      <EmptyState key={id} title="Source Work Not Available" />
                    );
                  return (
                    <article key={id} className="rounded-md border p-4 text-sm">
                      <h3 className="font-medium">
                        {request.items.find((i) => i.publicId === work.itemId)
                          ?.name ?? "Requested Test Not Available"}
                      </h3>
                      <p className="mt-2 whitespace-pre-wrap">
                        {work.resultText}
                      </p>
                      <p className="mt-2 text-muted-foreground">
                        {work.sourcePerformer} · {work.sourceTimingText}
                      </p>
                      {sourceWorks.some((r) => r.correctionOf === id) && (
                        <p className="mt-2 text-amber-800">
                          A Correction To This Source Work Is Recorded
                        </p>
                      )}
                    </article>
                  );
                })}
              </FormSection>
              {(
                [
                  ["verification", "Source Verification"],
                  ["issue", "Source Issue"],
                ] as const
              ).map(([kind, title]) => {
                const event = entry[kind];
                return event ? (
                  <FormSection key={kind} title={title}>
                    <p className="text-sm">
                      {event.sourceName} · {event.sourceTimingText}
                    </p>
                    <p className="whitespace-pre-wrap text-sm">
                      {event.evidence}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Recorded:{" "}
                      {formatInstant(event.recordedAt, w.facility.timezone)} ·{" "}
                      {actor(event.recordedBy)}
                    </p>
                  </FormSection>
                ) : null;
              })}
            </>
          )}
        </>
      )}
    </PageLayout>
  );
}
function SourceEvent({
  publicId,
  version,
  kind,
}: {
  publicId: string;
  version: number;
  kind: "verification" | "issue";
}) {
  const context = useLocalActionContext();
  const router = useRouter();
  const [name, setName] = useState("");
  const [timing, setTiming] = useState("");
  const [evidence, setEvidence] = useState("");
  const [key, setKey] = useState(() => crypto.randomUUID());
  const [error, setError] = useState("");
  const clear = useUnsavedChanges(Boolean(name || timing || evidence));
  const change = () => setKey(crypto.randomUUID());
  return (
    <form
      noValidate
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        try {
          labReportRepository.recordSourceEvent(
            publicId,
            version,
            kind,
            name,
            timing,
            evidence,
            context,
            key,
          );
          clear();
          setName("");
          setTiming("");
          setEvidence("");
          setError("");
          router.replace(
            pageRegistry.build("lab.reportVersion", {
              report: publicId,
              version: String(version),
            }),
          );
        } catch (e) {
          setError(
            e instanceof Error
              ? e.message
              : "Unable To Record Source Report Event",
          );
        }
      }}
    >
      <FormSection
        title={
          kind === "verification"
            ? "Record Source Verification"
            : "Record Source Issue"
        }
      >
        {error && <ErrorState title={error} />}
        <FormField
          name="sourceSignatory"
          label={
            kind === "verification"
              ? "Source Verifier"
              : "Source Issuing Signatory"
          }
        >
          {(props) => (
            <Input
              {...props}
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
        <FormField name="sourceEventTiming" label="Source Event Timing">
          {(props) => (
            <Input
              {...props}
              value={timing}
              onChange={(event) => {
                setTiming(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
        <FormField name="sourceEventEvidence" label="Exact Version Evidence">
          {(props) => (
            <Textarea
              {...props}
              value={evidence}
              onChange={(event) => {
                setEvidence(event.target.value);
                change();
              }}
            />
          )}
        </FormField>
      </FormSection>
      <FormActions>
        <Button type="submit">
          {kind === "verification" ? "Record Verification" : "Record Issue"}
        </Button>
      </FormActions>
    </form>
  );
}
