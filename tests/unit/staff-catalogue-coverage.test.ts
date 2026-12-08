import { expect, it } from "vitest";
import { readFileSync, readdirSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";

const root = process.cwd();
const pagesRoot = join(root, "apps/care/web/src/app");
function pageFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) =>
    entry.isDirectory()
      ? pageFiles(join(directory, entry.name))
      : entry.name === "page.tsx"
        ? [join(directory, entry.name)]
        : [],
  );
}
function routeFor(file: string) {
  const parts = relative(pagesRoot, file)
    .split("/")
    .slice(0, -1)
    .filter((part) => !part.startsWith("("));
  return "/" + parts.join("/");
}
const mounted = new Map(
  pageFiles(pagesRoot).map((file) => [routeFor(file), file]),
);
const runtime = new Map(
  pageRegistry.pages().map((page) => [String(page.key), page]),
);
const catalogue = readFileSync(
  join(root, "docs/applications/web-design-coverage.md"),
  "utf8",
)
  .split("\n")
  .filter((line) => /^\| \[(?: |x|X)\] \| `/.test(line))
  .map((line) => ({
    key: /`([^`]+)`/.exec(line)![1]!,
    state: line.split("|").at(-2)!.trim(),
  }));
// Historical names are explicit; embedded concepts must identify their owning UI.
// These are evidence bindings, never another runtime navigation registry.
const bindings: Record<
  string,
  {
    host: Parameters<typeof pageRegistry.get>[0];
    kind: "embedded" | "renamed";
    reason: string;
    feature?: string;
  }
> = {
  "access.context": {
    host: "start.day",
    kind: "embedded",
    reason:
      "Primary context on entry; organisation/clinic switching belongs to the shared sidebar",
    feature: "apps/care/web/src/features/workspace/workspace-shell.tsx",
  },
  "schedule.change": {
    host: "schedule.detail",
    kind: "embedded",
    reason:
      "Reschedule/cancel actions use the existing appointment detail and sheet",
    feature: "apps/care/web/src/features/scheduling/appointment-detail.tsx",
  },
  "schedule.attendance": {
    host: "schedule.arrivalDetail",
    kind: "embedded",
    reason:
      "Actual attendance and separate routing use the scoped arrival record",
    feature: "apps/care/web/src/features/scheduling/arrival-detail.tsx",
  },
  "clinical.amend": {
    host: "clinical.edit",
    kind: "embedded",
    reason:
      "Signed-note amendment uses the same consultation editor with a separate addendum reason",
    feature: "apps/care/web/src/features/clinical/consultation-editor.tsx",
  },
  "clinical.review": {
    host: "clinical.reportReview",
    kind: "renamed",
    reason:
      "Review addresses the exact request/item/report version; no invented review ID",
  },
  "records.requests": {
    host: "operations.requests",
    kind: "renamed",
    reason: "Participant requests retain the existing operations URL",
  },
  "hospital.stay": {
    host: "hospital.detail",
    kind: "renamed",
    reason: "Contextual stay detail is the current canonical runtime key",
  },
  "hospital.movement": {
    host: "hospital.detail",
    kind: "embedded",
    reason:
      "Bed allocation and actual movement stay on the same hospital record",
    feature: "apps/care/web/src/features/hospital/hospital-detail.tsx",
  },
  "hospital.dischargework": {
    host: "hospital.discharges",
    kind: "renamed",
    reason: "Discharge queue retains its current runtime key",
  },
  "directory.organisations": {
    host: "directory.facilities",
    kind: "renamed",
    reason: "Organisation/facility directory uses the current facilities key",
  },
  "directory.doctors": {
    host: "directory.professionals",
    kind: "renamed",
    reason: "Professional directory uses the current doctors/staff key",
  },
  "admin.users": {
    host: "administration.access",
    kind: "renamed",
    reason: "Fixture user/page access presentation uses the current access key",
  },
};

it("keeps all original catalogue destinations accounted for without silently enabling deferred audiences", () => {
  expect(catalogue).toHaveLength(190);
  expect(new Set(catalogue.map((row) => row.key)).size).toBe(190);
  const rows = catalogue.map((row) => {
    if (row.state.startsWith("Deferred Audience"))
      return { ...row, kind: "deferred" as const };
    const host = bindings[row.key];
    const page = runtime.get(host?.host ?? row.key);
    return {
      ...row,
      kind: host?.kind ?? ("route" as const),
      host,
      runtimeKey: page?.key,
      path: page?.path,
      availability: page?.availability,
      source:
        page && mounted.get(page.path)
          ? relative(root, mounted.get(page.path)!)
          : undefined,
    };
  });
  const missing = rows.filter(
    (row) =>
      row.kind !== "deferred" &&
      (!row.runtimeKey ||
        !row.source ||
        row.availability !== "enabled" ||
        (row.host?.feature && !existsSync(join(root, row.host.feature)))),
  );
  const evidence = {
    limits:
      "Static catalogue/metadata/mount trace only; no browser, field/action, authority or full workflow certification.",
    catalogue: rows.length,
    inScope: rows.filter((row) => row.kind !== "deferred").length,
    deferred: rows.filter((row) => row.kind === "deferred").length,
    runtimePages: runtime.size,
    mountedPages: mounted.size,
    missing,
    rows,
  };
  if (process.env.RIKUJ_UI_CATALOGUE_EVIDENCE)
    writeFileSync(
      process.env.RIKUJ_UI_CATALOGUE_EVIDENCE,
      JSON.stringify(evidence, null, 2) + "\n",
    );
  expect(
    missing,
    JSON.stringify(
      missing.map((row) => ({
        key: row.key,
        path: row.path,
        availability: row.availability,
      })),
      null,
      2,
    ),
  ).toEqual([]);
  expect(rows.filter((row) => row.kind === "deferred")).toHaveLength(29);
  for (const row of rows.filter((row) => row.kind === "deferred"))
    expect(runtime.get(row.key)?.availability, row.key).not.toBe("enabled");
  for (const key of Object.keys(bindings))
    expect(
      catalogue.some((row) => row.key === key),
      key,
    ).toBe(true);
});

it("keeps mounted App Router pages and the central runtime registry in sync", () => {
  const declared = new Set([...runtime.values()].map((page) => page.path));
  expect(mounted.size).toBe(pageFiles(pagesRoot).length);
  expect(
    [...runtime.values()]
      .filter((page) => !mounted.has(page.path))
      .map((page) => page.key),
  ).toEqual([]);
  expect([...mounted.keys()].filter((path) => !declared.has(path))).toEqual([]);
});
