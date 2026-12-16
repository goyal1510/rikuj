import { expect, it } from "vitest";
import {
  createPageRegistry,
  formatSidebarLabel,
  createLegacyPage,
  type PageDefinition,
} from "../../packages/web/ui/src/lib/page-registry";

const standalone = {
  layout: "standalone",
  pattern: "blank",
  availability: "enabled",
} as const;
const registry = () =>
  createPageRegistry(
    {
      home: { ...standalone, title: "Home", path: "/" },
      patients: {
        ...standalone,
        title: "Patients",
        path: "/patients",
        parent: "home",
      },
      patient: {
        ...standalone,
        title: "Patient",
        path: "/patients/[patient]",
        parent: "patients",
      },
      new: {
        ...standalone,
        title: "Register Patient",
        path: "/patients/new",
        parent: "patients",
      },
      edit: {
        ...standalone,
        title: "Edit Patient",
        path: "/patients/[patient]/edit",
        parent: "patient",
      },
    },
    "Rikuj",
  );

it("requires the permitted preset in addition to capability and module, including legacy destinations", () => {
  const team = {
    ...standalone,
    title: "Team Work",
    path: "/team",
    module: "work",
    access: { allOf: ["work.read"], preset: "team_backlog" },
    navigation: { group: "start", order: 0, icon: "operations" },
  } as const;
  const pages = createPageRegistry(
    {
      team,
      legacy: createLegacyPage(team, "team", "/old-team"),
    },
    "Test",
  );
  const basic = {
    modules: new Set(["work"]),
    capabilities: new Set(["work.read"]),
  };
  for (const key of ["team", "legacy"] as const) {
    expect(pages.isVisible(key, basic)).toBe(false);
    expect(
      pages.isVisible(key, { ...basic, presets: new Set(["my_work"]) }),
    ).toBe(false);
    expect(
      pages.isVisible(key, { ...basic, presets: new Set(["team_backlog"]) }),
    ).toBe(true);
    expect(
      pages.isVisible(key, {
        ...basic,
        capabilities: new Set(),
        presets: new Set(["team_backlog"]),
      }),
    ).toBe(false);
    expect(
      pages.isVisible(key, {
        ...basic,
        modules: new Set(),
        presets: new Set(["team_backlog"]),
      }),
    ).toBe(false);
  }
  expect(pages.navigation(basic)).toEqual([]);
  expect(
    pages
      .navigation({ ...basic, presets: new Set(["team_backlog"]) })
      .map((page) => page.key),
  ).toEqual(["team"]);
});

it("builds encoded record paths without letting values become path/query fragments", () => {
  const pages = registry();
  const value = "PAT / 1?mode=edit#detail";
  const path = pages.build("edit", { patient: value });
  expect(path).toBe("/patients/PAT%20%2F%201%3Fmode%3Dedit%23detail/edit");
  expect(pages.match(path)).toEqual({
    key: "edit",
    params: { patient: value },
  });
  expect(pages.build("home")).toBe("/");
  expect(() => pages.build("edit", { patient: ".." })).toThrow();
  expect(() => pages.build("edit", { patient: "PAT\u0000" })).toThrow();
  expect(pages.match("/patients/PAT%00")).toBeUndefined();
  expect(() => pages.build("edit", {} as never)).toThrow();
  expect(() =>
    pages.build("edit", { patient: "PAT-1", extra: "x" } as never),
  ).toThrow();
});

it("matches literal routes before record parameters, without substring matching", () => {
  const pages = registry();
  expect(pages.match("/patients/new?from=header#top")?.key).toBe("new");
  expect(pages.match("/patients/%6Eew")?.key).toBe("new");
  expect(pages.match("/patients/PAT-1/")).toEqual({
    key: "patient",
    params: { patient: "PAT-1" },
  });
  for (const path of [
    "/patients-old",
    "/patients/%ZZ",
    "//patients/new",
    "/patients/PAT-1/history",
    "/patients/..",
    "/patients//edit",
  ])
    expect(pages.match(path)).toBeUndefined();
});

it("keeps titles and ancestor links central, without inventing unknown record paths", () => {
  const pages = registry();
  expect(pages.browserTitle("edit")).toBe("Edit Patient | Rikuj");
  expect(
    createPageRegistry(
      { home: { ...standalone, title: "Rikuj", path: "/" } },
      "Rikuj",
    ).browserTitle("home"),
  ).toBe("Rikuj");
  expect(
    pages.breadcrumbs("edit", { patient: "PAT-1" }, { patient: "Asha Sharma" }),
  ).toEqual([
    { key: "home", title: "Home", path: "/" },
    { key: "patients", title: "Patients", path: "/patients" },
    { key: "patient", title: "Asha Sharma", path: "/patients/PAT-1" },
    { key: "edit", title: "Edit Patient", path: "/patients/PAT-1/edit" },
  ]);
  expect(
    pages
      .breadcrumbs("edit")
      .slice(2)
      .every((item) => item.path === null),
  ).toBe(true);
  expect(() => pages.get("missing" as never)).toThrow("Unknown page");
});

it("combines module, all/any capabilities and availability without treating navigation as access", () => {
  const nav = (order: number) => ({
    group: "patients",
    order,
    icon: "patients",
  });
  const pages = createPageRegistry(
    {
      list: {
        ...standalone,
        title: "Patients",
        path: "/patients",
        navigation: nav(2),
        module: "patients",
        access: { allOf: ["read", "scope"], anyOf: ["clinical", "reception"] },
      },
      search: {
        ...standalone,
        title: "Search",
        path: "/search",
        navigation: nav(1),
      },
      hidden: { ...standalone, title: "Detail", path: "/detail" },
      dev: {
        ...standalone,
        title: "Foundation",
        path: "/dev",
        availability: "development",
        navigation: nav(3),
      },
      planned: {
        ...standalone,
        title: "Reports",
        path: "/reports",
        availability: "planned",
        navigation: nav(4),
      },
    },
    "Rikuj",
  );
  const context = {
    capabilities: new Set(["read", "scope", "reception"]),
    modules: new Set(["patients"]),
  };
  expect(pages.navigation(context).map((page) => page.key)).toEqual([
    "search",
    "list",
  ]);
  expect(
    pages.navigation({ ...context, development: true }).map((page) => page.key),
  ).toEqual(["search", "list", "dev"]);
  expect(pages.isVisible("list", { ...context, modules: new Set() })).toBe(
    false,
  );
  expect(
    pages.isVisible("list", {
      ...context,
      capabilities: new Set(["read", "scope"]),
    }),
  ).toBe(false);
  expect(
    pages.isVisible("list", {
      ...context,
      capabilities: new Set(["read", "reception"]),
    }),
  ).toBe(false);
  expect(pages.get("list").path).toBe("/patients"); // Metadata is not a resource authorisation decision.
});

it("rejects conflicting routes, broken hierarchy and unsupported route patterns at registration", () => {
  const make = (path: string, parent?: string): PageDefinition => ({
    ...standalone,
    title: "Page",
    path,
    ...(parent ? { parent } : {}),
  });
  for (const definitions of [
    { a: make("/patients/[patient]"), b: make("/patients/[other]") },
    { a: make("/a", "missing") },
    { a: make("/a", "b"), b: make("/b", "a") },
    { a: make("/patients/[id]/[id]") },
    { a: make("/patients/[...rest]") },
    { a: make("/patients?scope=all") },
    { a: make("/patients/") },
  ])
    expect(() => createPageRegistry(definitions, "Rikuj")).toThrow();
});

it("selects only the closest visible navigation destination for a page or detail", () => {
  const pages = createPageRegistry(
    {
      hub: {
        ...standalone,
        title: "Reports",
        path: "/reports",
        navigation: { group: "reports", order: 1, icon: "reports" },
      },
      flow: {
        ...standalone,
        title: "Patient Flow",
        path: "/reports/flow",
        parent: "hub",
        navigation: { group: "reports", order: 2, icon: "reports" },
        access: { allOf: ["flow.read"] },
      },
      detail: {
        ...standalone,
        title: "Flow Detail",
        path: "/reports/flow/[record]",
        parent: "flow",
      },
      elsewhere: { ...standalone, title: "Elsewhere", path: "/elsewhere" },
    },
    "Rikuj",
  );
  const allowed = {
    modules: new Set<string>(),
    capabilities: new Set(["flow.read"]),
  };
  expect(pages.navigationOwner("flow", allowed)).toBe("flow");
  expect(pages.navigationOwner("detail", allowed)).toBe("flow");
  expect(pages.navigationOwner("hub", allowed)).toBe("hub");
  expect(
    pages.navigationOwner("detail", {
      ...allowed,
      capabilities: new Set<string>(),
    }),
  ).toBe("hub");
  expect(pages.navigationOwner("elsewhere", allowed)).toBeUndefined();
});

it("centralises record-link meaning without changing paths or page titles", () => {
  const pages = createPageRegistry(
    {
      version: {
        ...standalone,
        title: "Recorded Clinical Work Version",
        recordLabel: "Clinical Work",
        path: "/work/[record]/versions/[version]",
      },
      home: { ...standalone, title: "Home", path: "/" },
    },
    "Rikuj",
  );
  expect(pages.recordLabel("version")).toBe("Clinical Work");
  expect(pages.recordLabel("home")).toBe("Home");
  expect(pages.get("version").title).toBe("Recorded Clinical Work Version");
  expect(
    pages.build("version", { record: "SVR-WRK-00000001", version: "2" }),
  ).toBe("/work/SVR-WRK-00000001/versions/2");
});

it("uses concise sidebar labels without changing page identity, metadata, breadcrumbs or visibility", () => {
  const pages = createPageRegistry(
    {
      records: {
        ...standalone,
        title: "Record Correction Requests",
        sidebarLabel: "Corrections",
        path: "/records/corrections",
        navigation: { group: "records", order: 1, icon: "records" },
        access: { allOf: ["records.correct"] },
      },
      home: { ...standalone, title: "Home", path: "/" },
    },
    "Rikuj",
  );
  const denied = {
    capabilities: new Set<string>(),
    modules: new Set<string>(),
  };
  expect(pages.sidebarLabel("records")).toBe("Corrections");
  expect(pages.sidebarLabel("home", "Overview")).toBe("Overview");
  expect(pages.sidebarLabel("home")).toBe("Home");
  expect(pages.browserTitle("records")).toBe(
    "Record Correction Requests | Rikuj",
  );
  expect(pages.breadcrumbs("records")[0]?.title).toBe(
    "Record Correction Requests",
  );
  expect(pages.build("records")).toBe("/records/corrections");
  expect(pages.navigation(denied)).toEqual([]);
  expect(
    pages
      .navigation({ ...denied, capabilities: new Set(["records.correct"]) })
      .map((x) => x.key),
  ).toEqual(["records"]);
});

it("uses ampersands consistently for sidebar aliases and section fallbacks without editing words or metadata", () => {
  const pages = createPageRegistry(
    {
      work: { ...standalone, title: "People And Contacts", path: "/people" },
      history: {
        ...standalone,
        title: "History",
        sidebarLabel: "Evidence and History",
        path: "/history",
      },
    },
    "Rikuj",
  );
  expect(pages.sidebarLabel("work")).toBe("People & Contacts");
  expect(pages.sidebarLabel("history")).toBe("Evidence & History");
  expect(pages.sidebarLabel("work", "Plan And Progress")).toBe(
    "Plan & Progress",
  );
  expect(formatSidebarLabel("Handovers And Cover")).toBe("Handovers & Cover");
  expect(formatSidebarLabel("Handovers & Cover")).toBe("Handovers & Cover");
  expect(pages.get("work").title).toBe("People And Contacts");
  expect(pages.browserTitle("work")).toBe("People And Contacts | Rikuj");
});
