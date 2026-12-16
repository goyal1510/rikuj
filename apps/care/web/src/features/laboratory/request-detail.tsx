"use client";
import { ActionIcon } from "@rikuj/ui/action-icon";
import { useState } from "react";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { FormSection, FormField, FormActions } from "@rikuj/ui/form-layout";
import { FormSelection } from "@rikuj/ui/form-selection";
import { Input } from "@rikuj/ui/input";
import { Textarea } from "@rikuj/ui/textarea";
import { Button } from "@rikuj/ui/button";
import { StatusBadge } from "@rikuj/ui/chips";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { EmptyState } from "@rikuj/ui/page-state";
import { patientStore } from "../patients/local-repository";
import { useWorkspace } from "../workspace/workspace-provider";
import { formatCivilDate } from "@rikuj/values/civil-date";
import { ErrorState } from "@rikuj/ui/page-state";
import { inLocalScope } from "../local/action-context";
import { useLocalActionContext } from "../local/use-action-context";
import { useUnsavedChanges } from "../local/use-unsaved-changes";
import { UnavailablePage } from "@rikuj/ui/page-state";
import { WorkspaceLink } from "../workspace/workspace-link";
import { pageRegistry } from "../../config/navigation";
import {
  laboratoryStore,
  laboratoryRepository,
  labRequestInScope,
  labSubjectLabel,
} from "./local-repository";
import { labReportStore } from "./report-repository";
import { labReferralStore, labReferralsFor } from "./referral-repository";
import { SpecimenNew } from "./specimen-new";
import { sourceWorkOutcomeLabel } from "@rikuj/care-contracts/source-work-view";
import type { LabItem } from "@rikuj/care-contracts/laboratory-view";
type LabSection =
  | "lab.request"
  | "lab.requestItems"
  | "lab.requestSpecimens"
  | "lab.requestWork"
  | "lab.requestReports"
  | "lab.specimenNew";
export function LabRequestDetail({
  publicId,
  section = "lab.request",
}: {
  publicId: string;
  section?: LabSection;
}) {
  const w = useWorkspace();
  patientStore.useValue();
  const context = useLocalActionContext();
  const state = laboratoryStore.useValue();
  const reports = labReportStore.useValue();
  const referrals = labReferralStore.useValue();
  const row = state.requests.find(
    (row) => row.publicId === publicId && labRequestInScope(row, context),
  );
  if (!row || !pageRegistry.isVisible(section, w.displayContext))
    return (
      <UnavailablePage title="Laboratory Request Not Available In This Workspace" />
    );
  const specimens = state.specimens.filter(
    (r) => r.requestId === row.publicId && inLocalScope(r, context),
  );
  const workRows = state.work.filter(
    (r) => r.requestId === row.publicId && inLocalScope(r, context),
  );
  const reportRows = reports.reports.filter(
    (r) => r.requestId === row.publicId && inLocalScope(r, context),
  );
  const referralRows = labReferralsFor(referrals, context).filter(
    (r) => r.requestId === row.publicId,
  );
  return (
    <PageLayout width="wide">
      <PageHeader
        reference={row.publicId}
        title={pageRegistry.get(section).title}
        actions={
          section !== "lab.specimenNew" &&
          row.items.some((item) => item.decision?.disposition === "accepted") &&
          pageRegistry.isVisible("lab.specimenNew", w.displayContext) ? (
            <Button asChild>
              <WorkspaceLink
                href={pageRegistry.build("lab.specimenNew", {
                  request: row.publicId,
                })}
              >
                <ActionIcon intent="record" />
                Record Collection
              </WorkspaceLink>
            </Button>
          ) : undefined
        }
        secondaryActions={
          row.subject.basis === "local_patient" &&
          pageRegistry.isVisible("patient.detail", w.displayContext) ? (
            <DropdownMenuItem asChild>
              <WorkspaceLink
                href={pageRegistry.build("patient.detail", {
                  patient: row.subject.patientId,
                })}
              >
                <ActionIcon intent="open" />
                Open Patient
              </WorkspaceLink>
            </DropdownMenuItem>
          ) : undefined
        }
      />
      {section === "lab.request" && (
        <>
          <FormSection title="Request Context">
            <dl className="grid gap-4 text-sm sm:grid-cols-2">
              {[
                ["Patient", labSubjectLabel(row, context)],
                ["Request Source", row.sourceDescription],
                ["Source Reference", row.sourceRequestReference],
                [
                  "Source Issuer",
                  row.subject.basis === "source_only"
                    ? row.subject.sourceIssuer
                    : undefined,
                ],
                [
                  "Source Patient Reference",
                  row.subject.basis === "source_only"
                    ? row.subject.sourcePatientReference
                    : undefined,
                ],
                ["Requesting Doctor", row.requestingDoctorText],
                [
                  "Source Date",
                  row.sourceRequestedOn
                    ? formatCivilDate(row.sourceRequestedOn)
                    : undefined,
                ],
                ["Source Timing", row.sourceTimingText],
              ]
                .filter(([, value]) => value)
                .map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-muted-foreground">{label}</dt>
                    <dd className="mt-1 whitespace-pre-wrap">{value}</dd>
                  </div>
                ))}
            </dl>
          </FormSection>
          <FormSection title="Outside Laboratory Work">
            {!referralRows.length && (
              <EmptyState title="No Outside Laboratory Work Recorded" />
            )}
            <ul className="grid gap-3 text-sm">
              {referralRows.map((r) => (
                <li key={r.publicId}>
                  <WorkspaceLink
                    className="font-medium text-primary hover:underline"
                    href={pageRegistry.build("lab.referralDetail", {
                      referral: r.publicId,
                    })}
                  >
                    {r.title}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          </FormSection>
        </>
      )}
      {section === "lab.requestItems" && (
        <>
          <FormSection title="Requested Tests">
            {row.items.map((item) => (
              <ItemDecision
                key={item.publicId}
                requestId={row.publicId}
                item={item}
              />
            ))}
          </FormSection>
        </>
      )}
      {section === "lab.requestSpecimens" && (
        <>
          <FormSection title="Recorded Specimens">
            {!specimens.length && <EmptyState title="No Specimens Recorded" />}
            <ul className="grid gap-3">
              {specimens.map((specimen) => (
                <li key={specimen.publicId}>
                  <WorkspaceLink
                    className="text-sm font-medium text-primary hover:underline"
                    href={pageRegistry.build("lab.specimen", {
                      specimen: specimen.publicId,
                    })}
                  >
                    {specimen.labelText}
                  </WorkspaceLink>
                </li>
              ))}
            </ul>
          </FormSection>
        </>
      )}
      {section === "lab.requestWork" && (
        <>
          <FormSection title="Recorded Laboratory Work">
            {!workRows.length && (
              <EmptyState title="No Laboratory Work Recorded" />
            )}
            {workRows.map((work) => (
              <article
                key={work.publicId}
                className="rounded-md border p-4 text-sm"
              >
                <h3 className="font-medium">
                  {" "}
                  {
                    row.items.find((item) => item.publicId === work.itemId)
                      ?.name
                  }
                </h3>
                <p className="mt-2 whitespace-pre-wrap">{work.resultText}</p>
                <p className="mt-2">
                  Source Outcome: {sourceWorkOutcomeLabel(work.completion)}
                </p>
                <p className="mt-2">
                  {work.sourcePerformer} · {work.sourceTimingText}
                </p>
                <p className="mt-2 whitespace-pre-wrap">
                  Suitability Basis: {work.suitabilityBasis}
                </p>
                {work.methodText && (
                  <p className="mt-2">Method: {work.methodText}</p>
                )}
                {work.unitText && <p className="mt-2">Unit: {work.unitText}</p>}
                {work.referenceContext && (
                  <p className="mt-2">
                    Reference Context: {work.referenceContext}
                  </p>
                )}
                {work.correctionOf && (
                  <p className="mt-2">
                    Corrects Earlier Work Entry: {work.correctionReason}
                  </p>
                )}
                <div className="mt-3 flex flex-wrap gap-3">
                  {work.specimenIds.map((id) => (
                    <WorkspaceLink
                      key={id}
                      className="text-primary hover:underline"
                      href={pageRegistry.build("lab.specimen", {
                        specimen: id,
                      })}
                    >
                      {specimens.find((s) => s.publicId === id)?.labelText ??
                        "Linked Specimen"}
                    </WorkspaceLink>
                  ))}
                </div>
              </article>
            ))}
          </FormSection>
        </>
      )}
      {section === "lab.requestReports" && (
        <>
          <FormSection title="Laboratory Reports">
            {!reportRows.length && (
              <EmptyState title="No Laboratory Reports Recorded" />
            )}
            <div className="grid gap-3">
              {reportRows.map((report) => (
                <WorkspaceLink
                  key={report.publicId}
                  className="text-sm font-medium text-primary hover:underline"
                  href={pageRegistry.build("lab.report", {
                    report: report.publicId,
                  })}
                >
                  {report.versions.at(-1)!.title}
                </WorkspaceLink>
              ))}
              {workRows.some(
                (work) =>
                  work.requestId === row.publicId &&
                  work.completion !== "not_performed" &&
                  !workRows.some(
                    (other) => other.correctionOf === work.publicId,
                  ),
              ) &&
                pageRegistry.isVisible("lab.reportNew", w.displayContext) && (
                  <Button asChild variant="outline" className="w-fit">
                    <WorkspaceLink
                      href={pageRegistry.build("lab.reportNew", {
                        request: row.publicId,
                      })}
                    >
                      Prepare Report
                    </WorkspaceLink>
                  </Button>
                )}
            </div>
          </FormSection>
        </>
      )}
      {section === "lab.specimenNew" &&
        (row.items.some((item) => item.decision?.disposition === "accepted") ? (
          <SpecimenNew request={row} />
        ) : (
          <EmptyState title="Accept A Requested Test Before Recording Collection" />
        ))}
    </PageLayout>
  );
}
function ItemDecision({
  requestId,
  item,
}: {
  requestId: string;
  item: LabItem;
}) {
  const context = useLocalActionContext();
  const w = useWorkspace();
  const [open, setOpen] = useState(false);
  const [kind, setKind] = useState<"accepted" | "declined">("accepted");
  const [source, setSource] = useState("");
  const [reason, setReason] = useState("");
  const clear = useUnsavedChanges(Boolean(source || reason));
  const [error, setError] = useState("");
  return (
    <article className="rounded-md border p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className="font-medium">{item.name}</h3>
        <StatusBadge
          tone={
            item.decision?.disposition === "accepted"
              ? "success"
              : item.decision
                ? "warning"
                : "neutral"
          }
        >
          {item.decision?.disposition === "accepted"
            ? "Accepted"
            : item.decision
              ? "Declined"
              : "Decision Not Recorded"}
        </StatusBadge>
      </div>
      {item.decision?.disposition === "accepted" &&
        pageRegistry.isVisible("lab.referralForItem", w.displayContext) && (
          <Button asChild variant="outline" className="mt-3">
            <WorkspaceLink
              href={pageRegistry.build("lab.referralForItem", {
                request: requestId,
                item: item.publicId,
              })}
            >
              Refer Test
            </WorkspaceLink>
          </Button>
        )}
      {item.testingPartyText && (
        <p className="mt-2 text-sm">Testing: {item.testingPartyText}</p>
      )}
      {item.reportingPartyText && (
        <p className="mt-2 text-sm">Reporting: {item.reportingPartyText}</p>
      )}
      {item.specimenDescription && (
        <p className="mt-2 text-sm">{item.specimenDescription}</p>
      )}
      {item.decision ? (
        <div className="mt-3 text-sm">
          <p>{item.decision.reason}</p>
          <p className="mt-1 text-muted-foreground">
            Decision Source: {item.decision.sourceDecisionBy}
          </p>
        </div>
      ) : !pageRegistry.isVisible(
          "lab.new",
          w.displayContext,
        ) ? null : !open ? (
        <Button
          className="mt-3"
          variant="outline"
          onClick={() => setOpen(true)}
        >
          Record Item Decision
        </Button>
      ) : (
        <form
          noValidate
          className="mt-4 grid gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            try {
              laboratoryRepository.decision(
                requestId,
                item.publicId,
                kind,
                reason,
                source,
                context,
              );
              clear();
              setSource("");
              setReason("");
              setOpen(false);
            } catch (e) {
              setError(
                e instanceof Error ? e.message : "Unable To Record Decision",
              );
            }
          }}
        >
          {error && <ErrorState title={error} />}
          <FormSelection
            name={`disposition-${item.publicId}`}
            label="Source Decision"
            value={kind}
            options={[
              { value: "accepted", label: "Accepted" },
              { value: "declined", label: "Declined" },
            ]}
            onValueChange={(value) => setKind(value as typeof kind)}
          />
          <FormField
            name={`source-${item.publicId}`}
            label="Decision Made By As Supplied"
          >
            {(props) => (
              <Input
                {...props}
                value={source}
                onChange={(event) => setSource(event.target.value)}
              />
            )}
          </FormField>
          <FormField name={`reason-${item.publicId}`} label="Decision Reason">
            {(props) => (
              <Textarea
                {...props}
                value={reason}
                onChange={(event) => setReason(event.target.value)}
              />
            )}
          </FormField>
          <FormActions>
            <Button type="submit">Save Item Decision</Button>
          </FormActions>
        </form>
      )}
    </article>
  );
}
