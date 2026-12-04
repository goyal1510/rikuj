import { expect, it } from "vitest";
import { pageRegistry } from "../../apps/care/web/src/config/navigation";
import {
  displayCapabilities,
  enabledModules,
} from "../../apps/care/web/src/config/workspace";
it("keeps document capture distinct from a document reference and applies existing capture duties", () => {
  expect(pageRegistry.match("/records/documents/new")?.key).toBe(
    "records.documentNew",
  );
  expect(pageRegistry.match("/records/documents/SVR-DOC-00000002")?.key).toBe(
    "records.document",
  );
  for (const actor of ["doctor", "administrator"])
    expect(
      pageRegistry.isVisible("records.documentNew", {
        capabilities: displayCapabilities(actor),
        modules: enabledModules("north"),
      }),
    ).toBe(true);
  expect(
    pageRegistry.isVisible("records.documentNew", {
      capabilities: new Set(["care.records.evidence.search"]),
      modules: enabledModules("north"),
    }),
  ).toBe(false);
});
