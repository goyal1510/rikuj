import { expect, it } from "vitest";
import { createPageRegistry } from "../../packages/web/ui/src/lib/page-registry";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
const display = (actor = "administrator", facility = "north") => ({
  capabilities: displayCapabilities(actor),
  modules: enabledModules(facility),
});
it("uses canonical patient overview URLs and derives every record section from central metadata", () => {
  expect(pageRegistry.build("patient.detail", { patient: "PAT-1" })).toBe(
    "/patients/PAT-1",
  );
  expect(pageRegistry.match("/patients/PAT-1/detail")?.key).toBe(
    "patient.legacyDetail",
  );
  const nav = pageRegistry.recordNavigation(
    "patient.documents",
    { patient: "PAT-1" },
    display(),
  )!;
  expect(nav.family).toBe("patient");
  expect(nav.directory?.href).toBe("/patients");
  expect(nav.sectionTitle).toBe("Documents");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "patient.documents",
  ]);
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Registration History",
    "People And Contacts",
    "Identifiers",
    "Appointments",
    "Arrivals",
    "Consultations",
    "Recorded Work",
    "Prescriptions",
    "Investigations",
    "Plans",
    "Documents",
    "Funding",
    "Account",
    "Requests",
  ]);
  expect(nav.ownerHref).toBe("/patients/PAT-1");
});
it("keeps edit actions under the correct record section without adding an edit tab", () => {
  const nav = pageRegistry.recordNavigation(
    "patient.edit",
    { patient: "PAT-1" },
    display(),
  )!;
  expect(nav.sectionTitle).toBe("Edit Patient");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "patient.detail",
  ]);
  expect(nav.sections.some((s) => s.key === "patient.edit")).toBe(false);
});
it("filters record sections and the active route independently by the current display capabilities", () => {
  const nav = pageRegistry.recordNavigation(
    "patient.detail",
    { patient: "PAT-1" },
    display("reception"),
  )!;
  expect(nav.sections.some((s) => s.group === "clinical")).toBe(false);
  expect(nav.groups.map((group) => group.key)).toEqual(["scheduling"]);
  expect(nav.sections.some((s) => s.key === "patient.account")).toBe(false);
  expect(nav.sections.some((s) => s.key === "patient.people")).toBe(true);
  expect(
    pageRegistry.recordNavigation(
      "patient.account",
      { patient: "PAT-1" },
      display("reception"),
    ),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation(
      "hospital.detail",
      { stay: "STY-1" },
      display("doctor", "north"),
    ),
  ).toBeUndefined();
});
it("uses the same record-navigation resolver for stay care without copying patient sections", () => {
  const nav = pageRegistry.recordNavigation(
    "hospital.medicines",
    { stay: "STY-1" },
    display("nurse", "hospital"),
  )!;
  expect(nav.family).toBe("stay");
  expect(nav.directory?.href).toBe("/hospital/admissions");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "hospital.medicines",
  ]);
  expect(nav.sections.map((s) => s.key)).toEqual([
    "hospital.detail",
    "hospital.care",
    "hospital.medicines",
    "hospital.discharge",
    "hospital.history",
  ]);
});
it("does not fabricate a record context for a list, a new record or invalid parameters", () => {
  expect(
    pageRegistry.recordNavigation("patient.list", {}, display()),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation("patient.new", {}, display()),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation("patient.detail", {}, display()),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation(
      "patient.detail",
      { patient: ".." },
      display(),
    ),
  ).toBeUndefined();
});
it("encodes scoped navigation links without treating an identifier as a display title", () => {
  const nav = pageRegistry.recordNavigation(
    "patient.people",
    { patient: "source/reference" },
    display(),
  )!;
  expect(nav.sections.find((s) => s.key === "patient.people")?.href).toBe(
    "/patients/source%2Freference/people",
  );
  expect(nav.sectionTitle).toBe("People And Contacts");
});
it("rejects malformed record-family metadata before rendering a sidebar", () => {
  const base = {
    layout: "workspace",
    pattern: "detail",
    availability: "enabled",
  } as const;
  const definitions = {
    list: { ...base, title: "Records", path: "/records" },
    root: {
      ...base,
      title: "Record",
      path: "/records/[record]",
      parent: "list",
    },
    outside: { ...base, title: "Outside", path: "/elsewhere/[record]" },
  };
  expect(() =>
    createPageRegistry(
      {
        ...definitions,
        root: {
          ...definitions.root,
          recordNavigation: {
            family: "record",
            parameter: "missing",
            index: "list",
            sections: [{ page: "root", icon: "records" }],
          },
        },
      },
      "App",
    ),
  ).toThrow(/parameter/);
  expect(() =>
    createPageRegistry(
      {
        ...definitions,
        root: {
          ...definitions.root,
          recordNavigation: {
            family: "record",
            parameter: "record",
            index: "list",
            sections: [
              { page: "root", icon: "records" },
              { page: "outside", icon: "records" },
            ],
          },
        },
      },
      "App",
    ),
  ).toThrow(/outside its owner/);
  expect(() =>
    createPageRegistry(
      {
        ...definitions,
        root: {
          ...definitions.root,
          recordNavigation: {
            family: "record",
            parameter: "record",
            index: "root",
            sections: [{ page: "root", icon: "records" }],
          },
        },
      },
      "App",
    ),
  ).toThrow(/directory/);
});

it("uses the first visible directory without exposing hidden alternatives", () => {
  const base = {
    layout: "workspace",
    pattern: "detail",
    availability: "enabled",
  } as const;
  const registry = createPageRegistry(
    {
      team: {
        ...base,
        title: "Team Queue",
        path: "/team",
        access: { allOf: ["team"] },
      },
      own: {
        ...base,
        title: "My Work",
        path: "/mine",
        access: { allOf: ["own"] },
      },
      record: {
        ...base,
        title: "Record",
        path: "/records/[id]",
        access: { allOf: ["read"] },
        recordNavigation: {
          family: "record",
          parameter: "id",
          index: ["team", "own"],
          sections: [{ page: "record", icon: "records" }],
        },
      },
    },
    "App",
  );
  const context = (...caps: string[]) => ({
    capabilities: new Set(caps),
    modules: new Set<string>(),
  });
  expect(
    registry.recordNavigation(
      "record",
      { id: "one" },
      context("read", "team", "own"),
    )?.directory,
  ).toEqual({ title: "Team Queue", href: "/team" });
  expect(
    registry.recordNavigation("record", { id: "one" }, context("read", "own"))
      ?.directory,
  ).toEqual({ title: "My Work", href: "/mine" });
  expect(
    registry.recordNavigation("record", { id: "one" }, context("read"))
      ?.directory,
  ).toBeUndefined();
});
it("rejects empty, duplicate, unknown and parameterised directory alternatives", () => {
  for (const index of [[], ["list", "list"], ["missing"], ["root"]]) {
    expect(() =>
      createPageRegistry(
        {
          list: {
            title: "Records",
            path: "/records",
            layout: "workspace",
            pattern: "list",
            availability: "enabled",
          },
          root: {
            title: "Record",
            path: "/records/[id]",
            layout: "workspace",
            pattern: "detail",
            availability: "enabled",
            recordNavigation: {
              family: "record",
              parameter: "id",
              index,
              sections: [{ page: "root", icon: "records" }],
            },
          },
        },
        "App",
      ),
    ).toThrow(/directory/);
  }
});

it("keeps stay account access separate from clinical stay navigation", () => {
  expect(pageRegistry.build("hospital.detail", { stay: "STY-1" })).toBe(
    "/hospital/stays/STY-1",
  );
  expect(pageRegistry.match("/hospital/stays/STY-1/detail")?.key).toBe(
    "hospital.legacyDetail",
  );
  expect(
    pageRegistry.isVisible(
      "hospital.account",
      display("administrator", "hospital"),
    ),
  ).toBe(true);
  for (const actor of ["doctor", "nurse"]) {
    expect(
      pageRegistry.isVisible("hospital.account", display(actor, "hospital")),
    ).toBe(false);
    const nav = pageRegistry.recordNavigation(
      "hospital.history",
      { stay: "STY-1" },
      display(actor, "hospital"),
    )!;
    expect(nav.sections.some((s) => s.key === "hospital.account")).toBe(false);
    expect(nav.sections.some((s) => s.key === "hospital.history")).toBe(true);
  }
});

it("gives exact report versions their own review context while preserving request history", () => {
  const nav = pageRegistry.recordNavigation(
    "clinical.reportReview",
    { request: "INV-1", item: "item-a", version: "2" },
    display("doctor", "hospital"),
  )!;
  expect(nav.family).toBe("investigation_report_version");
  expect(nav.ownerHref).toBe(
    "/clinical/investigations/INV-1/items/item-a/reports/2",
  );
  expect(nav.directory?.href).toBe("/clinical/results-review");
  expect(
    pageRegistry.recordNavigation(
      "clinical.requestHistory",
      { request: "INV-1" },
      display("doctor", "hospital"),
    )?.ownerHref,
  ).toBe("/clinical/investigations/INV-1");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "clinical.reportReview",
  ]);
  expect(pageRegistry.match("/clinical/investigations/INV-1/detail")?.key).toBe(
    "clinical.requestLegacy",
  );
});

it("groups laboratory collection capture under specimens without putting action pages in the sidebar", () => {
  const nav = pageRegistry.recordNavigation(
    "lab.specimenNew",
    { request: "LAB-1" },
    display("administrator", "north"),
  )!;
  expect(nav.family).toBe("lab_request");
  expect(nav.ownerHref).toBe("/diagnostics/laboratory/requests/LAB-1");
  expect(nav.sections.map((s) => s.title)).toEqual([
    "Overview",
    "Requested Tests",
    "Specimens",
    "Recorded Work",
    "Reports",
  ]);
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "lab.requestSpecimens",
  ]);
  expect(
    pageRegistry.match("/diagnostics/laboratory/requests/LAB-1/detail")?.key,
  ).toBe("lab.requestLegacy");
});

it("keeps specimen events beneath receipt history and preserves the collection directory", () => {
  const nav = pageRegistry.recordNavigation(
    "lab.specimenActivity",
    { specimen: "SPC-1" },
    display("administrator", "hospital"),
  )!;
  expect(nav.family).toBe("lab_specimen");
  expect(nav.directory?.href).toBe("/diagnostics/laboratory/collections");
  expect(nav.ownerHref).toBe("/diagnostics/laboratory/specimens/SPC-1");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "lab.specimenHistory",
  ]);
  expect(
    pageRegistry.match("/diagnostics/laboratory/specimens/SPC-1/detail")?.key,
  ).toBe("lab.specimenLegacy");
});

it("keeps exact laboratory report versions and source actions beneath Version History", () => {
  const nav = pageRegistry.recordNavigation(
    "lab.reportActivity",
    { report: "LBR-1", version: "2" },
    display("administrator", "north"),
  )!;
  expect(nav.family).toBe("lab_report");
  expect(nav.ownerHref).toBe("/diagnostics/laboratory/reports/LBR-1");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "lab.reportVersions",
  ]);
  expect(
    pageRegistry.build("lab.reportVersion", { report: "LBR-1", version: "1" }),
  ).toBe("/diagnostics/laboratory/reports/LBR-1/versions/1");
  expect(
    pageRegistry.match(
      "/diagnostics/laboratory/reports/LBR-1/versions/1/detail",
    )?.key,
  ).toBe("lab.reportVersionLegacy");
  expect(
    pageRegistry.recordNavigation(
      "lab.reportNew",
      { request: "LAB-1" },
      display("administrator", "north"),
    )?.family,
  ).toBe("lab_request");
});

it("keeps outside laboratory source accounts beneath their own history and intake beneath the request", () => {
  const nav = pageRegistry.recordNavigation(
    "lab.referralActivity",
    { referral: "LRF-1" },
    display("administrator", "north"),
  )!;
  expect(nav.family).toBe("lab_referral");
  expect(nav.ownerHref).toBe("/diagnostics/laboratory/referrals/LRF-1");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "lab.referralHistory",
  ]);
  expect(
    pageRegistry.match("/diagnostics/laboratory/referrals/LRF-1/detail")?.key,
  ).toBe("lab.referralLegacy");
  expect(
    pageRegistry.recordNavigation(
      "lab.referralForItem",
      { request: "LAB-1", item: "item-a" },
      display("administrator", "north"),
    )?.family,
  ).toBe("lab_request");
});

it("keeps imaging request events under history and source-study capture under Recorded Studies", () => {
  const nav = pageRegistry.recordNavigation(
    "imaging.requestActivity",
    { request: "IMR-1" },
    display("administrator", "north"),
  )!;
  expect(nav.family).toBe("imaging_request");
  expect(nav.ownerHref).toBe("/diagnostics/imaging/requests/IMR-1");
  expect(nav.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "imaging.requestHistory",
  ]);
  const capture = pageRegistry.recordNavigation(
    "imaging.studyNew",
    { request: "IMR-1" },
    display("administrator", "north"),
  )!;
  expect(capture.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "imaging.requestStudies",
  ]);
  expect(
    pageRegistry.match("/diagnostics/imaging/requests/IMR-1/detail")?.key,
  ).toBe("imaging.requestLegacy");
});

it("keeps imaging studies, supplied artifacts and correction links under their own contextual owners", () => {
  const study = pageRegistry.recordNavigation(
    "imaging.studyCorrections",
    { study: "IMG-1" },
    display("administrator", "north"),
  )!;
  expect(study.family).toBe("imaging_study");
  expect(study.ownerHref).toBe("/diagnostics/imaging/studies/IMG-1");
  const report = pageRegistry.recordNavigation(
    "imaging.reportRelated",
    { report: "IRP-1" },
    display("administrator", "north"),
  )!;
  expect(report.family).toBe("imaging_report");
  expect(report.ownerHref).toBe("/diagnostics/imaging/reports/IRP-1");
  const capture = pageRegistry.recordNavigation(
    "imaging.reportNew",
    { study: "IMG-1" },
    display("administrator", "north"),
  )!;
  expect(capture.family).toBe("imaging_study");
  expect(capture.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "imaging.studyReports",
  ]);
  expect(
    pageRegistry.match("/diagnostics/imaging/studies/IMG-1/detail")?.key,
  ).toBe("imaging.studyLegacy");
  expect(
    pageRegistry.match("/diagnostics/imaging/reports/IRP-1/detail")?.key,
  ).toBe("imaging.reportLegacy");
});

it("retains only validated route parameters for exact historical-version context", () => {
  const nav = pageRegistry.recordNavigation(
    "purchase.versionIssue",
    { order: "POR-1", version: "1", unrelated: "not-route-data" },
    display(),
  )!;
  expect(nav.family).toBe("purchase_order_version");
  expect(nav.parameters).toEqual({ order: "POR-1", version: "1" });
  expect(nav.ownerHref).toBe("/purchasing/orders/POR-1/versions/1");
  expect(nav.sections.map((s) => s.href)).toEqual([
    "/purchasing/orders/POR-1/versions/1",
    "/purchasing/orders/POR-1/versions/1/issue",
    "/purchasing/orders/POR-1/versions/1/deliveries",
  ]);
  expect(
    pageRegistry.recordNavigation(
      "purchase.versionIssue",
      { order: "POR-1" },
      display(),
    ),
  ).toBeUndefined();
  expect(
    pageRegistry.recordNavigation(
      "purchase.versionIssue",
      { order: "POR-1", version: ".." },
      display(),
    ),
  ).toBeUndefined();
});

it("keeps patient views in permission-filtered groups and capture actions under the correct child", () => {
  const params = { patient: "PAT-1" };
  const arrivals = pageRegistry.recordNavigation(
    "patient.arrivals",
    params,
    display(),
  )!;
  expect(arrivals.groups.map((g) => g.key)).toEqual(["scheduling", "clinical"]);
  expect(
    arrivals.sections.filter((s) => s.group === "scheduling").map((s) => s.key),
  ).toEqual(["patient.appointments", "patient.arrivals"]);
  expect(arrivals.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "patient.arrivals",
  ]);
  expect(
    pageRegistry
      .recordNavigation("patient.walkIn", params, display())!
      .sections.filter((s) => s.active)
      .map((s) => s.key),
  ).toEqual(["patient.arrivals"]);
  expect(
    pageRegistry
      .recordNavigation("patient.appointmentNew", params, display())!
      .sections.filter((s) => s.active)
      .map((s) => s.key),
  ).toEqual(["patient.appointments"]);
  const clinical = pageRegistry.recordNavigation(
    "patient.careWork",
    params,
    display(),
  )!;
  expect(clinical.sections.filter((s) => s.active).map((s) => s.key)).toEqual([
    "patient.careWork",
  ]);
  expect(clinical.sections.some((s) => s.key === "patient.careHospital")).toBe(
    false,
  );
  expect(
    pageRegistry
      .recordNavigation(
        "patient.careHospital",
        params,
        display("administrator", "hospital"),
      )!
      .sections.some((s) => s.key === "patient.careHospital"),
  ).toBe(true);
  expect(
    pageRegistry.recordNavigation(
      "patient.careWork",
      params,
      display("reception"),
    ),
  ).toBeUndefined();
  expect(pageRegistry.build("patient.appointments", params)).toBe(
    "/patients/PAT-1/appointments",
  );
  expect(pageRegistry.build("patient.care", params)).toBe(
    "/patients/PAT-1/clinical-records",
  );
});

it("rejects unknown record navigation groups and omits groups without visible children", () => {
  const base = {
    layout: "workspace",
    pattern: "detail",
    availability: "enabled",
  } as const;
  const sections = [
    { page: "owner", icon: "overview" },
    { page: "child", icon: "calendar", group: "work" },
  ];
  const definitions = {
    list: { ...base, title: "List", path: "/p" },
    owner: {
      ...base,
      title: "Patient",
      path: "/p/[patient]",
      parent: "list",
      recordNavigation: {
        family: "patient",
        parameter: "patient",
        index: "list",
        groups: [{ key: "work", title: "Work", icon: "calendar" }],
        sections,
      },
    },
    child: {
      ...base,
      title: "Child",
      path: "/p/[patient]/work",
      parent: "owner",
      access: { allOf: ["work.read"] },
    },
  };
  const registry = createPageRegistry(definitions, "Rikuj");
  const context = {
    capabilities: new Set<string>(),
    modules: new Set<string>(),
  };
  expect(
    registry.recordNavigation("owner", { patient: "PAT-1" }, context)!.groups,
  ).toEqual([]);
  expect(
    registry
      .recordNavigation(
        "owner",
        { patient: "PAT-1" },
        { ...context, capabilities: new Set(["work.read"]) },
      )!
      .groups.map((g) => g.key),
  ).toEqual(["work"]);
  expect(() =>
    createPageRegistry(
      {
        ...definitions,
        owner: {
          ...definitions.owner,
          recordNavigation: {
            ...definitions.owner.recordNavigation,
            sections: [
              { page: "owner", icon: "overview" },
              { page: "child", icon: "calendar", group: "unknown" },
            ],
          },
        },
      },
      "Rikuj",
    ),
  ).toThrow("Unknown record navigation group");
});
