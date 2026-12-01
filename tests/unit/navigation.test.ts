import { expect, it } from "vitest";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import {
  pages,
  navigationGroups,
  pageByKey,
  pageForPath,
  visiblePages,
} from "../../apps/care/web/src/config/navigation";
it("keeps destinations unique, registered and backed by organised route files", () => {
  expect(new Set(pages.map((page) => page.path)).size).toBe(pages.length);
  expect(new Set(pages.map((page) => page.key)).size).toBe(pages.length);
  for (const page of pages) {
    expect(
      existsSync("apps/care/web/src/app/(workspace)" + page.path + "/page.tsx"),
    ).toBe(true);
    expect(pageForPath(page.path)?.key).toBe(page.key);
    if (page.group)
      expect(navigationGroups.some((group) => group.key === page.group)).toBe(
        true,
      );
  }
  expect(pageForPath("/unregistered")).toBeUndefined();
  expect(() => pageByKey("unregistered")).toThrow();
});
it("uses selected capability vocabulary and hides unrelated actions/modules", () => {
  const registry = JSON.parse(
    readFileSync("docs/architecture/execution/registry.json", "utf8"),
  );
  const vocabulary = new Set(
    [
      ...registry.queries,
      ...registry.operations,
      ...registry.crosscutting_operations,
    ].map((row: { capability?: string }) => row.capability),
  );
  for (const page of pages) expect(vocabulary.has(page.capability)).toBe(true);
  const patientOnly = visiblePages(
    new Set(["care.patients.search"]),
    new Set(["patients"]),
  );
  expect(patientOnly.some((page) => page.key === "patient.list")).toBe(true);
  expect(patientOnly.some((page) => page.key === "patient.new")).toBe(false);
  expect(
    visiblePages(
      new Set(["care.hospital.stays.search"]),
      new Set(["patients"]),
    ),
  ).toHaveLength(0);
  const billingOnly = visiblePages(
    new Set(["care.billing.bills.search"]),
    new Set(["finance"]),
  );
  expect(billingOnly.map((page) => page.key)).toEqual(["finance.bills"]);
});

it("preserves the reviewed staff page keys and routes", () => {
  const entries = new Map<string, string>();
  for (const file of readdirSync("docs/applications/pages")) {
    if (
      file.startsWith("patient-and-authorised") ||
      file.startsWith("conditional-partner")
    )
      continue;
    const text = readFileSync("docs/applications/pages/" + file, "utf8");
    for (const match of text.matchAll(/^\| `([^`]+)`[^|]*\| `([^`]+)`/gm))
      entries.set(match[1]!, match[2]!);
  }
  for (const page of pages) expect(entries.get(page.key)).toBe(page.path);
});
