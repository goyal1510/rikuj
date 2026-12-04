import { beforeEach, afterEach, expect, it, vi } from "vitest";
import { directoryInput } from "../../packages/contracts/care/src/directory-view";
import {
  directoryStore,
  directoryRepository as repo,
} from "../../apps/care/web/src/features/directories/local-repository";
import {
  facilities,
  displayCapabilities,
} from "../../apps/care/web/src/config/workspace";
const context = {
  organizationId: "savera",
  facilityId: "north",
  actorId: "administrator",
};
const initial = directoryStore.read();
beforeEach(() => {
  const storage = new Map<string, string>();
  vi.stubGlobal("window", {});
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  });
  directoryStore.write(structuredClone(initial));
});
afterEach(() => vi.unstubAllGlobals());
it("keeps directories scoped to organisation/site and resolves only finite entry kinds", () => {
  const entries = repo.list("facilities", context);
  expect(entries).toHaveLength(1);
  const id = entries[0]!.publicId;
  expect(
    repo.get("facilities", id, { ...context, facilityId: "hospital" }),
  ).toBeUndefined();
  expect(
    repo.get("facilities", id, { ...context, organizationId: "riverbend" }),
  ).toBeUndefined();
  expect(repo.get("professionals", id, context)).toBeUndefined();
  expect(
    repo
      .list("professionals", context)
      .some((item) => item.name === "Dr Nandini Rao"),
  ).toBe(true);
});
it("preserves prior revision and scope on contact edits without changing actual fixture grants", () => {
  const entry = repo.list("facilities", context)[0]!;
  const input = directoryInput(entry);
  const grants = [...displayCapabilities("reception")];
  const saved = repo.update(
    "facilities",
    entry.publicId,
    { ...input, name: "North Care Centre", phone: undefined },
    1,
    context,
  );
  expect(saved.revision).toBe(2);
  expect(saved.phone).toBeUndefined();
  expect(saved.facilityIds).toEqual(["north"]);
  expect(saved.history[0]?.before.name).toBe("North Clinic");
  expect(facilities.find((item) => item.id === "north")?.name).toBe(
    "North Clinic",
  );
  expect([...displayCapabilities("reception")]).toEqual(grants);
  expect(() =>
    repo.update("facilities", entry.publicId, input, 1, context),
  ).toThrow(/Entry Changed/);
  expect(() =>
    repo.update("facilities", entry.publicId, input, 2, {
      ...context,
      actorId: "doctor",
    }),
  ).toThrow(/Not Available/);
});
it("does not mark a professional reference as verified or accept it without source context", () => {
  const entry = repo
    .list("professionals", context)
    .find(
      (item) =>
        item.kind === "professionals" &&
        item.designation === "Consulting Doctor",
    )!;
  const input = directoryInput(entry);
  if (input.kind !== "professionals") throw new Error("Expected Professional");
  expect(input.registrationReference).toBeUndefined();
  expect(() =>
    repo.update(
      "professionals",
      entry.publicId,
      { ...input, registrationReference: "SUPPLIED-REF" },
      1,
      context,
    ),
  ).toThrow(/Registration Source/);
  const saved = repo.update(
    "professionals",
    entry.publicId,
    {
      ...input,
      registrationReference: "SUPPLIED-REF",
      registrationSource: "Supplied Document",
    },
    1,
    context,
  );
  expect(saved).not.toHaveProperty("verified");
  expect(saved.facilityIds).toEqual(["north", "hospital"]);
});

it("adds a scoped catalogue entry once and retains its creation facts through correction", () => {
  const input = {
    kind: "services" as const,
    name: "Follow-Up Review",
    serviceType: "Consultation",
    status: "active" as const,
    effectiveFrom: "2026-12-02",
  };
  const before = repo.list("services", context).length;
  const entry = repo.create(input, context, "create-service");
  expect(repo.create(input, context, "create-service").publicId).toBe(
    entry.publicId,
  );
  expect(repo.list("services", context)).toHaveLength(before + 1);
  expect(
    repo.get("services", entry.publicId, {
      ...context,
      facilityId: "hospital",
    }),
  ).toBeUndefined();
  expect(() =>
    repo.create({ ...input, name: "Different" }, context, "create-service"),
  ).toThrow(/Different Changes/);
  expect(() =>
    repo.create(input, { ...context, actorId: "doctor" }, "doctor-create"),
  ).toThrow(/Not Available/);
  const changed = repo.update(
    "services",
    entry.publicId,
    { ...input, status: "inactive" },
    1,
    context,
  );
  expect(changed.createdBy).toBe("administrator");
  expect(changed.createdAt).toBe(entry.createdAt);
  expect(changed.history[0]?.before.status).toBe("active");
});

it("resolves each directory's own sidebar and name without borrowing another entry kind or clinic", async () => {
  const { pageRegistry } =
    await import("../../apps/care/web/src/config/navigation");
  const { enabledModules } =
    await import("../../apps/care/web/src/config/workspace");
  const { resolveWorkspaceRecord, recordContextSources } =
    await import("../../apps/care/web/src/features/workspace/record-context");
  const { directoryDefinitions } =
    await import("../../apps/care/web/src/features/directories/definition");
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  for (const kind of Object.keys(
    directoryDefinitions,
  ) as (keyof typeof directoryDefinitions)[]) {
    const entry = repo.list(kind, context)[0];
    if (!entry) continue;
    const nav = pageRegistry.recordNavigation(
      "directory.history",
      { kind, entry: entry.publicId },
      display,
    )!;
    const resolved = resolveWorkspaceRecord(nav, context)!;
    expect(resolved.name).toBe(entry.name);
    expect(resolved.directory?.href).toBe(
      pageRegistry.build(directoryDefinitions[kind].pageKey),
    );
    expect(resolved.sections.map((section) => section.title)).toEqual([
      "Overview",
      "History",
    ]);
    const wrong = pageRegistry.recordNavigation(
      "directory.detail",
      {
        kind: kind === "services" ? "tests" : "services",
        entry: entry.publicId,
      },
      display,
    )!;
    expect(resolveWorkspaceRecord(wrong, context)).toBeNull();
  }
  const north = repo.list("facilities", context)[0]!;
  const nav = pageRegistry.recordNavigation(
    "directory.detail",
    { kind: "facilities", entry: north.publicId },
    display,
  )!;
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(recordContextSources.directory_entry).toEqual([directoryStore]);
});

it("retains exact earlier directory content and its own recording basis through later revisions", async () => {
  const { directoryVersion } =
    await import("../../apps/care/web/src/features/directories/directory-version");
  const { pageRegistry } =
    await import("../../apps/care/web/src/config/navigation");
  const { enabledModules } =
    await import("../../apps/care/web/src/config/workspace");
  const { resolveWorkspaceRecord } =
    await import("../../apps/care/web/src/features/workspace/record-context");
  const original = repo.list("partners", context)[0]!;
  const first = repo.update(
    "partners",
    original.publicId,
    { ...directoryInput(original), name: "Changed Partner" },
    original.revision,
    context,
  );
  const second = repo.update(
    "partners",
    original.publicId,
    { ...directoryInput(first), name: "Latest Partner" },
    first.revision,
    context,
  );
  expect(directoryVersion(second, 1)).toMatchObject({
    value: { name: original.name },
  });
  expect(directoryVersion(second, 1)?.recordedAt).toBe(original.createdAt);
  expect(directoryVersion(second, 2)).toMatchObject({
    value: { name: "Changed Partner" },
    recordedAt: first.history[0]!.at,
    recordedBy: context.actorId,
  });
  expect(directoryVersion(second, 3)?.value.name).toBe("Latest Partner");
  for (const invalid of [0, -1, 1.5, 4, NaN])
    expect(directoryVersion(second, invalid)).toBeUndefined();
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "directory.version",
    { kind: original.kind, entry: original.publicId, version: "1" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe(
    `${original.name} · Version 1`,
  );
  expect(
    resolveWorkspaceRecord(
      { ...nav, parameters: { ...nav.parameters, version: "01" } },
      context,
    ),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(
      { ...nav, parameters: { ...nav.parameters, version: "4" } },
      context,
    ),
  ).toBeNull();
});
