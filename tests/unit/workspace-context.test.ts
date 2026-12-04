import { resolveWorkspaceRecord } from "../../apps/care/web/src/features/workspace/record-context";
import { expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, dirname, sep } from "node:path";
import {
  resolveWorkspace,
  enabledModules,
  displayCapabilities,
} from "../../apps/care/web/src/config/workspace";
import {
  pageRegistry,
  navigationGroups,
  pageSearchGroups,
} from "../../apps/care/web/src/config/navigation";
import { navigationIcons } from "../../apps/care/web/src/config/icons";

it("retains only an allowed profile/facility pair from browser preferences", () => {
  expect(
    resolveWorkspace({
      version: 1,
      profileId: "reception",
      facilityId: "hospital",
    }),
  ).toEqual({ version: 1, profileId: "reception", facilityId: "north" });
  expect(
    resolveWorkspace({
      version: 1,
      profileId: "doctor",
      facilityId: "hospital",
    }).facilityId,
  ).toBe("hospital");
  expect(
    resolveWorkspace({
      version: 1,
      profileId: "doctor",
      facilityId: "riverbend",
    }).facilityId,
  ).toBe("north");
});
it("filters navigation by both simulated duties and site modules", () => {
  const nav = (profile: string, facility: string) =>
    pageRegistry
      .navigation({
        capabilities: displayCapabilities(profile),
        modules: enabledModules(facility),
      })
      .map((page) => page.key);
  expect(nav("administrator", "north")).not.toContain("hospital.admissions");
  expect(nav("administrator", "hospital")).toContain("hospital.admissions");
  expect(nav("doctor", "hospital")).toContain("clinical.work");
  expect(nav("doctor", "hospital")).not.toContain("finance.bills");
  expect(nav("reception", "north")).not.toContain("clinical.work");
  expect(nav("administrator", "north")).toContain("home.intake");
  expect(nav("administrator", "hospital")).toContain("home.intake");
  expect(nav("doctor", "north")).not.toContain("home.intake");
  expect(nav("reception", "north")).not.toContain("home.intake");
});
it("backs each visible destination with a real route, known group/icon and canonical capability", () => {
  const registry = JSON.parse(
    readFileSync("docs/architecture/execution/registry.json", "utf8"),
  );
  const capabilities = new Set(
    [
      ...registry.queries,
      ...registry.operations,
      ...registry.crosscutting_operations,
    ].map((item: { capability: string }) => item.capability),
  );
  const pages = pageRegistry.navigation({
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("hospital"),
  });
  for (const page of pages) {
    expect(
      existsSync(`apps/care/web/src/app/(workspace)${page.path}/page.tsx`),
    ).toBe(true);
    expect(pageRegistry.match(page.path)?.key).toBe(page.key);
    expect(
      page.navigation.group === "start" ||
        navigationGroups.some((group) => group.key === page.navigation.group),
    ).toBe(true);
    expect(navigationIcons[page.navigation.icon]).toBeDefined();
    for (const capability of page.access?.allOf ?? [])
      expect(capabilities.has(capability)).toBe(true);
  }
});

it("validates capabilities and real route files for record pages as well as sidebar destinations", () => {
  const registry = JSON.parse(
    readFileSync("docs/architecture/execution/registry.json", "utf8"),
  );
  const capabilities = new Set(
    [
      ...registry.queries,
      ...registry.operations,
      ...registry.crosscutting_operations,
    ].map((item: { capability: string }) => item.capability),
  );
  for (const page of pageRegistry.pages()) {
    if (page.key !== "app.home") {
      const path =
        page.key === "access.login" || page.availability === "development"
          ? `apps/care/web/src/app${page.path}/page.tsx`
          : `apps/care/web/src/app/(workspace)${page.path}/page.tsx`;
      expect(existsSync(path), path).toBe(true);
    }
    for (const capability of [
      ...(page.access?.allOf ?? []),
      ...(page.access?.anyOf ?? []),
    ])
      expect(capabilities.has(capability), capability).toBe(true);
  }
});

it("keeps account metadata inside the selected clinic and preserves the viewer's own access", () => {
  const context = {
    organizationId: "savera",
    facilityId: "north",
    actorId: "administrator",
  };
  const display = {
    capabilities: displayCapabilities(context.actorId),
    modules: enabledModules(context.facilityId),
  };
  const nav = pageRegistry.recordNavigation(
    "administration.accountPages",
    { account: "reception" },
    display,
  )!;
  expect(resolveWorkspaceRecord(nav, context)?.name).toBe("Rohan Mehta");
  expect(
    resolveWorkspaceRecord(nav, { ...context, facilityId: "hospital" }),
  ).toBeNull();
  expect(
    resolveWorkspaceRecord(nav, { ...context, actorId: "doctor" }),
  ).toBeNull();
  expect(
    nav.sections.every((section) => Boolean(navigationIcons[section.icon])),
  ).toBe(true);
});

it("registers every mounted page exactly so an unregistered direct route cannot hide behind a dynamic match", () => {
  const root = "apps/care/web/src/app";
  function pageFiles(directory: string): string[] {
    return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      const path = join(directory, entry.name);
      return entry.isDirectory()
        ? pageFiles(path)
        : entry.name === "page.tsx"
          ? [path]
          : [];
    });
  }
  const definitions = new Map(
    pageRegistry.pages().map((page) => [page.path, page]),
  );
  const missing: string[] = [];
  for (const file of pageFiles(root)) {
    const segments = relative(root, dirname(file))
      .split(sep)
      .filter(
        (segment) =>
          segment && !(segment.startsWith("(") && segment.endsWith(")")),
      );
    const path = "/" + segments.join("/");
    const definition = definitions.get(path);
    if (!definition) {
      missing.push(path);
      continue;
    }
    if (file.includes(`${sep}(workspace)${sep}`))
      expect(definition.layout, path).toBe("workspace");
  }
  expect(missing, "Mounted pages without exact central metadata").toEqual([]);
});

it("keeps redirect aliases on the destination's display restrictions without duplicating sidebar items", () => {
  const aliases = [
    "admin.connectionLegacy",
    "admin.deliveryExceptionLegacy",
    "admin.stewardshipLegacy",
    "admin.rateLegacy",
    "admin.templateLegacy",
    "support.grievanceLegacy",
    "support.incidentLegacy",
    "support.sterileCycleLegacy",
    "support.sterilePackLegacy",
    "support.sterileSetLegacy",
  ] as const;
  for (const key of aliases) {
    const alias = pageRegistry.get(key);
    const target = pageRegistry.get(
      alias.parent as Parameters<typeof pageRegistry.get>[0],
    );
    expect(alias.pattern).toBe("blank");
    expect("navigation" in alias).toBe(false);
    expect(alias.module).toEqual(target.module);
    expect(alias.access).toEqual(target.access);
    for (const profile of ["administrator", "doctor", "reception", "nurse"]) {
      const display = {
        capabilities: displayCapabilities(profile),
        modules: enabledModules("hospital"),
      };
      expect(pageRegistry.isVisible(key, display)).toBe(
        pageRegistry.isVisible(
          alias.parent as Parameters<typeof pageRegistry.get>[0],
          display,
        ),
      );
    }
  }
});

it("derives searchable destinations and keywords from authorised sidebar metadata without exposing record placeholders", () => {
  for (const profile of ["administrator", "doctor", "reception", "nurse"]) {
    const context = {
      capabilities: displayCapabilities(profile),
      modules: enabledModules("hospital"),
    };
    const groups = pageSearchGroups(context),
      pages = groups.flatMap((group) => group.pages);
    expect(pages.map((page) => page.key).sort()).toEqual(
      pageRegistry
        .navigation(context)
        .map((page) => page.key)
        .sort(),
    );
    expect(groups.map((group) => group.key)).toEqual(
      ["start", ...navigationGroups.map((group) => group.key)].filter((key) =>
        pageRegistry
          .navigation(context)
          .some((page) => page.navigation.group === key),
      ),
    );
    for (const group of groups)
      expect(group.pages.map((page) => page.key)).toEqual(
        pageRegistry
          .navigation(context)
          .filter((page) => page.navigation.group === group.key)
          .map((page) => page.key),
      );
    expect(pages.every((page) => !page.path.includes("["))).toBe(true);
    for (const group of groups)
      for (const page of group.pages) {
        expect(page.keywords).toContain(page.path);
        if (group.title) expect(page.keywords).toContain(group.title);
      }
  }
  const admin = {
    capabilities: displayCapabilities("administrator"),
    modules: enabledModules("hospital"),
  };
  expect(
    pageSearchGroups(admin)
      .flatMap((group) => group.pages)
      .find((page) => page.key === "management.overview")?.keywords,
  ).toContain("dashboard");
  const doctor = {
    capabilities: displayCapabilities("doctor"),
    modules: enabledModules("hospital"),
  };
  expect(
    pageSearchGroups(doctor)
      .flatMap((group) => group.pages)
      .some((page) => page.path.startsWith("/billing")),
  ).toBe(false);
});
