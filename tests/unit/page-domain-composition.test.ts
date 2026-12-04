import { expect, it } from "vitest";
import {
  composePageDefinitions,
  createPageRegistry,
} from "../../packages/web/ui/src/lib/page-registry";
const base = {
  layout: "workspace",
  pattern: "detail",
  availability: "enabled",
} as const;
it("composes independently owned pages while retaining their cross-domain parent and parameter routes", () => {
  const registry = createPageRegistry(
    composePageDefinitions(
      { "person.list": { ...base, title: "People", path: "/people" } },
      {
        "person.detail": {
          ...base,
          title: "Person",
          path: "/people/[person]",
          parent: "person.list",
        },
      },
    ),
    "Rikuj",
  );
  expect(registry.build("person.detail", { person: "PER-1" })).toBe(
    "/people/PER-1",
  );
  expect(registry.match("/people/PER-1")).toEqual({
    key: "person.detail",
    params: { person: "PER-1" },
  });
});
it("rejects duplicate keys across owners instead of silently overwriting one definition", () => {
  expect(() =>
    composePageDefinitions(
      { same: { ...base, title: "Original", path: "/original" } },
      { same: { ...base, title: "Replacement", path: "/replacement" } },
    ),
  ).toThrow("Duplicate page key: same");
});
it("retains route-ambiguity validation after composing different page keys", () => {
  expect(() =>
    createPageRegistry(
      composePageDefinitions(
        { first: { ...base, title: "First", path: "/people/[person]" } },
        { second: { ...base, title: "Second", path: "/people/[id]" } },
      ),
      "Rikuj",
    ),
  ).toThrow("Duplicate or ambiguous route");
});
