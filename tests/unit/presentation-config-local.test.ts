import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
import {
  resolveWorkspaceRecord,
  recordContextSources,
} from "../../apps/care/web/src/features/workspace/record-context";
import { beforeEach, afterEach, expect, it, vi } from "vitest";
import {
  presentationRepository as repository,
  presentationStore,
  presentationFor,
} from "../../apps/care/web/src/features/configuration/presentation-repository";
import {
  presentationConfigSchema,
  renderTemplatePreview,
  templateTokens,
  type PresentationConfigInput,
  type TemplateToken,
} from "../../packages/contracts/care/src/presentation-config-view";
import { clinicalStore } from "../../apps/care/web/src/features/clinical/local-repository";
import { schedulingStore } from "../../apps/care/web/src/features/scheduling/local-repository";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const source = {
  sourceName: "Supplied configuration owner",
  sourceTimingText: "Source review period uncertain",
  evidence: "Fictional supplied definition; no actual authority granted",
};
const message: PresentationConfigInput = {
  ...source,
  kind: "message_template",
  code: "arrival_message",
  name: "Arrival Message",
  purpose: "Administrative arrival update only",
  targetContext: "Desk communication preview; no clinical or financial fields",
  channel: "desk",
  body: "Hello {{patient_name}}, contact {{clinic_name}} about {{appointment_date}} at {{appointment_time}}.",
};
const options: PresentationConfigInput = {
  ...source,
  kind: "option_set",
  code: "document_receipt",
  name: "Document Receipt Labels",
  purpose: "Preview receipt labels only; no workflow transition policy",
  targetContext: "Document coordination visual preview",
  options: [
    { code: "awaiting", label: "Awaiting Document", tone: "warning" },
    { code: "received", label: "Received", tone: "success" },
  ],
};
const examples: Record<TemplateToken, string> = {
  patient_name: "Mira",
  clinic_name: "North",
  appointment_date: "Source Date",
  appointment_time: "Source Time And Zone",
};
const initial = structuredClone(presentationStore.read());
beforeEach(() => {
  const data = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => data.set(k, v),
  });
  presentationStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("renders only allowlisted text placeholders without executing values or recursively interpreting their content", () => {
  expect(templateTokens("{{patient_name}} {{ patient_name }}")).toEqual([
    "patient_name",
  ]);
  expect(
    renderTemplatePreview("Hi {{patient_name}} — {{clinic_name}}", examples),
  ).toBe("Hi Mira — North");
  expect(
    renderTemplatePreview("{{patient_name}}", {
      ...examples,
      patient_name: "<script>literal</script> {{clinic_name}}",
    }),
  ).toBe("<script>literal</script> {{clinic_name}}");
  expect(() =>
    renderTemplatePreview(
      "{{patient_name}}",
      {} as Record<TemplateToken, string>,
    ),
  ).toThrow("Provide The Listed Preview Value");
  for (const body of [
    "{{constructor}}",
    "{{unknown}}",
    "{{patient_name}",
    "{{{patient_name}}}",
    "{{patient-name}}",
  ]) {
    expect(() => templateTokens(body)).toThrow();
    expect(
      presentationConfigSchema.safeParse({ ...message, body }).success,
    ).toBe(false);
  }
});
it("records scoped message and option definitions without changing operational records", () => {
  const clinical = structuredClone(clinicalStore.read()),
    scheduling = structuredClone(schedulingStore.read());
  const first = repository.save(message, context, "message"),
    second = repository.save(options, context, "options");
  expect(first.publicId).toMatch(/-CFG-/);
  expect(second.versions[0]?.kind).toBe("option_set");
  expect(clinicalStore.read()).toEqual(clinical);
  expect(schedulingStore.read()).toEqual(scheduling);
  expect(first.versions[0]?.approvalAccount).toBeUndefined();
});
it("validates unique option codes, bounded semantic tones and stable lowercase configuration keys", () => {
  expect(
    presentationConfigSchema.safeParse({
      ...options,
      options: [
        { code: "a", label: "A", tone: "warning" },
        { code: "a", label: "Other", tone: "success" },
      ],
    }).success,
  ).toBe(false);
  expect(
    presentationConfigSchema.safeParse({
      ...options,
      options: [{ code: "a", label: "A", tone: "arbitrary_colour" }],
    }).success,
  ).toBe(false);
  expect(
    presentationConfigSchema.safeParse({ ...message, code: "Raw SQL / Name" })
      .success,
  ).toBe(false);
  expect(
    presentationConfigSchema.safeParse({ ...options, options: [] }).success,
  ).toBe(false);
});
it("keeps approval accounts attached to exact versions and never publishes or activates a definition", () => {
  const root = repository.save(message, context, "root"),
    approved = repository.approval(
      root.publicId,
      1,
      source,
      context,
      "approval",
    ),
    prior = structuredClone(approved.versions[0]);
  expect(prior?.approvalAccount?.recordedBy).toBe(context.actorId);
  expect(approved).not.toHaveProperty("published");
  const revised = repository.save(
    {
      ...message,
      name: "Arrival Message Updated",
      changeReason: "Source wording clarified",
    },
    context,
    "revision",
    { id: root.publicId, expectedVersion: 1 },
  );
  expect(revised.versions[0]).toEqual(prior);
  expect(revised.versions[1]?.approvalAccount).toBeUndefined();
  expect(() =>
    repository.approval(root.publicId, 1, source, context, "stale-approval"),
  ).toThrow("Exact Latest Version");
});
it("preserves previous option labels and tones while requiring explained current revisions", () => {
  const root = repository.save(options, context, "root"),
    before = structuredClone(root.versions[0]);
  expect(() =>
    repository.save(options, context, "unexplained", {
      id: root.publicId,
      expectedVersion: 1,
    }),
  ).toThrow("Explain");
  const revised = repository.save(
    {
      ...options,
      changeReason: "Shorten label while retaining the supplied meaning",
      options: [
        { code: "awaiting", label: "Needed", tone: "warning" },
        { code: "received", label: "Received", tone: "success" },
      ],
    },
    context,
    "revise",
    { id: root.publicId, expectedVersion: 1 },
  );
  expect(revised.versions[0]).toEqual(before);
  expect(
    revised.versions[1]?.kind === "option_set" &&
      revised.versions[1].options[0]?.label,
  ).toBe("Needed");
  expect(() =>
    repository.save({ ...options, changeReason: "Stale" }, context, "stale", {
      id: root.publicId,
      expectedVersion: 1,
    }),
  ).toThrow("Record Changed");
});
it("protects configuration identity, per-clinic code uniqueness and source scope", () => {
  const root = repository.save(message, context, "root");
  expect(() =>
    repository.save({ ...message, name: "Duplicate" }, context, "duplicate"),
  ).toThrow("Already Exists");
  expect(() =>
    repository.save(
      { ...message, code: "another_code", changeReason: "Change identity" },
      context,
      "code",
      { id: root.publicId, expectedVersion: 1 },
    ),
  ).toThrow("Keep Configuration Kind And Code Stable");
  expect(() =>
    repository.save(
      { ...options, changeReason: "Wrong kind" },
      context,
      "kind",
      { id: root.publicId, expectedVersion: 1 },
    ),
  ).toThrow("Keep Configuration Kind And Code Stable");
  expect(() =>
    repository.save(message, { ...context, actorId: "doctor" }, "doctor"),
  ).toThrow();
  expect(
    presentationFor(presentationStore.read(), {
      ...context,
      facilityId: "hospital",
    }),
  ).toEqual([]);
  expect(() =>
    repository.approval(
      root.publicId,
      1,
      source,
      { ...context, facilityId: "hospital" },
      "foreign",
    ),
  ).toThrow();
});
it("replays exact saves and approval accounts while rejecting mismatched retries and duplicate facts", () => {
  const root = repository.save(message, context, "root");
  expect(repository.save(message, context, "root").publicId).toBe(
    root.publicId,
  );
  expect(() =>
    repository.save({ ...message, name: "Other" }, context, "root"),
  ).toThrow("Different Changes");
  const approved = repository.approval(
    root.publicId,
    1,
    source,
    context,
    "approval",
  );
  expect(
    repository.approval(root.publicId, 1, source, context, "approval").versions,
  ).toEqual(approved.versions);
  expect(() =>
    repository.approval(root.publicId, 1, source, context, "another"),
  ).toThrow("Already Recorded");
});

it("keeps exact presentation names and source approval accounts separate across versions", () => {
  const root = repository.save(message, context, "message");
  const approved = repository.approval(
    root.publicId,
    1,
    source,
    context,
    "account",
  );
  repository.save(
    {
      ...message,
      name: "Later Arrival Message",
      changeReason: "Revised wording",
    },
    context,
    "revise",
    { id: root.publicId, expectedVersion: 1 },
  );
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = (version: string) =>
    pageRegistry.recordNavigation(
      "admin.templateVersion",
      { configuration: root.publicId, version },
      display,
    )!;
  expect(resolveWorkspaceRecord(nav("1"), context)?.name).toBe(
    "Arrival Message · Version 1",
  );
  expect(resolveWorkspaceRecord(nav("2"), context)?.name).toBe(
    "Later Arrival Message · Version 2",
  );
  expect(resolveWorkspaceRecord(nav("01"), context)).toBeNull();
  expect(resolveWorkspaceRecord(nav("99"), context)).toBeNull();
  expect(
    resolveWorkspaceRecord(nav("1"), { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.presentation_definition_version).toContain(
    presentationStore,
  );
  const saved = presentationStore
    .read()
    .rows.find((row) => row.publicId === root.publicId)!;
  expect(saved.versions[0]).toEqual(approved.versions[0]);
  expect(saved.versions[1]?.approvalAccount).toBeUndefined();
});
