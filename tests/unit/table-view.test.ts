import { expect, it } from "vitest";
import { parseTableView } from "../../packages/web/ui/src/lib/table-view";
it("keeps only bounded, recognised table preferences and never row selection", () => {
  const value = parseTableView(
    {
      version: 1,
      pageSize: 999999,
      density: "compact",
      sorting: [
        { id: "name", desc: true },
        { id: "secret", desc: false },
      ],
      visibility: { phone: false, secret: false },
      grouping: ["status", "name"],
      selection: { patient1: true },
    },
    ["name", "phone", "status"],
    ["status"],
  );
  expect(value).toEqual({
    version: 1,
    pageSize: 10,
    density: "compact",
    sorting: [{ id: "name", desc: true }],
    visibility: { phone: false },
    grouping: ["status"],
  });
  expect(parseTableView({ version: 99 }, ["name"]).sorting).toEqual([]);
});

it("uses bounded personal defaults for new/reset views while preserving explicit page choices", () => {
  const defaults = { pageSize: 25, density: "compact" as const };
  expect(parseTableView(undefined, ["name"], [], defaults)).toMatchObject({
    pageSize: 25,
    density: "compact",
  });
  expect(
    parseTableView(
      {
        version: 1,
        pageSize: 10,
        density: "comfortable",
        visibility: { name: false },
      },
      ["name"],
      [],
      defaults,
    ),
  ).toMatchObject({
    pageSize: 10,
    density: "comfortable",
    visibility: { name: false },
  });
  expect(
    parseTableView(
      { version: 1, pageSize: 999, density: "invalid" },
      ["name"],
      [],
      defaults,
    ),
  ).toMatchObject({ pageSize: 25, density: "compact" });
  expect(
    parseTableView(undefined, ["name"], [], {
      pageSize: 999,
      density: "invalid" as never,
    }),
  ).toMatchObject({ pageSize: 10, density: "comfortable" });
});

it("hides technical references by default, preserves explicit lookup choices and keeps readable primary links visible", async () => {
  const { resolveTableVisibility, defaultReferenceColumnIds } =
    await import("../../packages/web/ui/src/lib/table-view");
  const columns = [
    { id: "publicId" },
    { id: "patientId" },
    { id: "name", required: true },
    { id: "sourceReference" },
  ];
  expect(
    resolveTableVisibility(columns, {}, defaultReferenceColumnIds),
  ).toEqual({
    publicId: false,
    patientId: false,
    name: true,
    sourceReference: true,
  });
  expect(
    resolveTableVisibility(
      columns,
      { publicId: true, name: false, unrecognised: true },
      defaultReferenceColumnIds,
    ),
  ).toEqual({
    publicId: true,
    patientId: false,
    name: true,
    sourceReference: true,
  });
  expect(resolveTableVisibility(columns, {}, [])).toEqual({
    publicId: true,
    patientId: true,
    name: true,
    sourceReference: true,
  });
});

it("uses readable selection labels while retaining intentionally named owner context", async () => {
  const { recordSelectionLabel } =
    await import("../../packages/web/ui/src/lib/table-view");
  expect(
    recordSelectionLabel(
      "SVR-BDR-00000001",
      ["SVR-BDR-00000001"],
      "Work A Billing Review",
    ),
  ).toBe("Work A Billing Review");
  expect(
    recordSelectionLabel("SVR-BDR-00000001", ["SVR-BDR-00000001"], undefined),
  ).toBe("Record");
  expect(
    recordSelectionLabel(
      "Mira Sethi — Billing Review",
      ["SVR-BDR-00000001"],
      "Work A",
    ),
  ).toBe("Mira Sethi — Billing Review");
});
