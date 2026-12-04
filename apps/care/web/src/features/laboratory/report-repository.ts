"use client";
import {
  appendVersion,
  recordLatestVersionFact,
} from "@rikuj/values/version-history";
import { sourceEvidenceSchema } from "@rikuj/care-contracts/source-evidence-view";
import {
  labReportInputSchema,
  type LabReportInput,
  type LabReportView,
  type LabSourceAttestation,
} from "@rikuj/care-contracts/laboratory-view";
import { createBrowserStore } from "../local/browser-store";
import {
  assertLocalDuty,
  inLocalScope,
  type LocalActionContext,
} from "../local/action-context";
import { laboratoryStore, labRequestInScope } from "./local-repository";
type State = {
  version: 1;
  next: number;
  reports: LabReportView[];
  receipts: Record<string, { signature: string; publicId: string }>;
};
const initial: State = { version: 1, next: 1, reports: [], receipts: {} };
export const labReportStore = createBrowserStore(
  "rikuj.local.lab-reports.v1",
  initial,
  (value) => {
    const state = value as State;
    return state?.version === 1 &&
      Array.isArray(state.reports) &&
      state.receipts
      ? state
      : initial;
  },
);
export function getLabReport(publicId: string, context: LocalActionContext) {
  const report = labReportStore
    .read()
    .reports.find(
      (row) => row.publicId === publicId && inLocalScope(row, context),
    );
  if (
    !report ||
    !laboratoryStore
      .read()
      .requests.some(
        (row) =>
          row.publicId === report.requestId && labRequestInScope(row, context),
      )
  )
    throw new Error("Report Not Available In This Workspace");
  return report;
}
function sourceFact(
  sourceName: string,
  sourceTimingText: string,
  evidence: string,
  context: LocalActionContext,
): LabSourceAttestation {
  const parsed = sourceEvidenceSchema.safeParse({
    sourceName,
    sourceTimingText,
    evidence,
  });
  if (!parsed.success)
    throw new Error(
      "Record The Source Person, Event Timing And Supporting Evidence",
    );
  return {
    ...parsed.data,
    recordedBy: context.actorId,
    recordedAt: new Date().toISOString(),
  };
}
export const labReportRepository = {
  save(
    input: LabReportInput,
    context: LocalActionContext,
    key: string,
    publicId?: string,
    basis?: number,
  ) {
    assertLocalDuty(context, "operations");
    const data = labReportInputSchema.parse(input);
    if (!key) throw new Error("A Save Reference Is Required");
    const state = labReportStore.read();
    const signature = JSON.stringify({
      action: "save",
      data,
      context,
      publicId,
      basis,
    });
    const receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error("Save Reference Was Used For Different Report Details");
      return getLabReport(receipt.publicId, context);
    }
    const request = laboratoryStore
      .read()
      .requests.find(
        (row) =>
          row.publicId === data.requestId && labRequestInScope(row, context),
      );
    if (!request) throw new Error("Request Not Available In This Workspace");
    for (const id of data.workIds) {
      const work = laboratoryStore
        .read()
        .work.find(
          (row) =>
            row.publicId === id &&
            row.requestId === request.publicId &&
            inLocalScope(row, context),
        );
      if (
        !work ||
        work.completion === "not_performed" ||
        laboratoryStore.read().work.some((row) => row.correctionOf === id)
      )
        throw new Error(
          "Choose Current Performed Source Work From This Request",
        );
    }
    const existing = publicId ? getLabReport(publicId, context) : undefined;
    if (
      existing &&
      (existing.requestId !== request.publicId ||
        existing.versions.length !== basis)
    )
      throw new Error("Report Changed; Reload Before Saving");
    if (existing && !data.changeReason?.trim())
      throw new Error("Record Why This Report Version Changes");
    const version = {
      ...data,
      workIds: [...new Set(data.workIds)],
      version: (existing?.versions.length ?? 0) + 1,
      recordedAt: new Date().toISOString(),
      recordedBy: context.actorId,
    };
    const row: LabReportView = existing
      ? {
          ...existing,
          versions: appendVersion(existing.versions, basis!, version),
        }
      : {
          publicId: `${context.organizationId === "savera" ? "SVR" : "RVB"}-LBR-${String(state.next).padStart(8, "0")}`,
          organizationId: context.organizationId,
          facilityId: context.facilityId,
          requestId: request.publicId,
          versions: [version],
        };
    labReportStore.write({
      ...state,
      next: state.next + (existing ? 0 : 1),
      reports: existing
        ? state.reports.map((report) =>
            report.publicId === row.publicId ? row : report,
          )
        : [...state.reports, row],
      receipts: {
        ...state.receipts,
        [key]: { signature, publicId: row.publicId },
      },
    });
    return row;
  },
  recordSourceEvent(
    publicId: string,
    version: number,
    kind: "verification" | "issue",
    sourceName: string,
    sourceTimingText: string,
    evidence: string,
    context: LocalActionContext,
    key: string,
  ) {
    assertLocalDuty(context, "operations");
    if (kind !== "verification" && kind !== "issue")
      throw new Error("Unsupported Report Event");
    if (!key) throw new Error("A Save Reference Is Required");
    const state = labReportStore.read();
    const signature = JSON.stringify({
      action: kind,
      publicId,
      version,
      sourceName: sourceName.trim(),
      sourceTimingText: sourceTimingText.trim(),
      evidence: evidence.trim(),
      context,
    });
    const receipt = state.receipts[key];
    if (receipt) {
      if (receipt.signature !== signature)
        throw new Error("Save Reference Was Used For A Different Report Event");
      return getLabReport(receipt.publicId, context);
    }
    const row = getLabReport(publicId, context);
    const current = row.versions.at(-1)!;
    if (current.version !== version)
      throw new Error("Report Changed; Review The Exact Latest Version");
    if (current[kind]) throw new Error("This Source Event Is Already Recorded");
    if (kind === "issue" && !current.verification)
      throw new Error(
        "Record The Source Verification For This Exact Version First",
      );
    if (kind === "verification" && current.issue)
      throw new Error("An Issued Version Cannot Be Reverified In Place");
    for (const id of current.workIds)
      if (laboratoryStore.read().work.some((work) => work.correctionOf === id))
        throw new Error(
          "Source Work Has A Correction; Prepare A New Report Version",
        );
    const event = sourceFact(sourceName, sourceTimingText, evidence, context);
    const saved = {
      ...row,
      versions: recordLatestVersionFact(row.versions, version, kind, event),
    };
    labReportStore.write({
      ...state,
      reports: state.reports.map((report) =>
        report.publicId === publicId ? saved : report,
      ),
      receipts: { ...state.receipts, [key]: { signature, publicId } },
    });
    return saved;
  },
};
