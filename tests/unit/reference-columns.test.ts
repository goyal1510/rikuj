import { it, expect } from "vitest";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { execFileSync } from "node:child_process";
function referenceColumns(file: string, text: string) {
  const source = ts.createSourceFile(
    file,
    text,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const optional: boolean[] = [];
  function inspect(node: ts.Node) {
    if (
      ts.isCallExpression(node) &&
      ts.isPropertyAccessExpression(node.expression) &&
      node.expression.name.text === "accessor" &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0]) &&
      node.arguments[0].text === "publicId"
    ) {
      const options = node.arguments[1];
      const hiding =
        options && ts.isObjectLiteralExpression(options)
          ? options.properties.find(
              (p) =>
                ts.isPropertyAssignment(p) &&
                (ts.isIdentifier(p.name) || ts.isStringLiteral(p.name)) &&
                p.name.text === "enableHiding",
            )
          : undefined;
      optional.push(
        Boolean(
          hiding &&
          ts.isPropertyAssignment(hiding) &&
          hiding.initializer.kind === ts.SyntaxKind.TrueKeyword,
        ),
      );
    }
    ts.forEachChild(node, inspect);
  }
  inspect(source);
  return optional;
}
it("makes every explicitly configured generated public-reference column optional instead of the only mandatory row link", () => {
  const files = execFileSync("rg", ["--files", "apps/care/web/src/features"])
    .toString()
    .split("\n")
    .filter((f) => f.endsWith(".tsx"));
  expect(files.length).toBeGreaterThan(0);
  for (const file of files)
    for (const optional of referenceColumns(file, readFileSync(file, "utf8")))
      expect(optional, file).toBe(true);
  // Removing generated references from a table is valid; there is no minimum column count.
});
it("detects mandatory or unconfigured references while permitting their complete absence", () => {
  expect(
    referenceColumns(
      "fixture.tsx",
      'helper.accessor("name", {enableHiding:false})',
    ),
  ).toEqual([]);
  expect(
    referenceColumns(
      "fixture.tsx",
      'helper.accessor("publicId", {enableHiding:true})',
    ),
  ).toEqual([true]);
  expect(
    referenceColumns(
      "fixture.tsx",
      'helper.accessor("publicId", {"enableHiding":true})',
    ),
  ).toEqual([true]);
  expect(
    referenceColumns(
      "fixture.tsx",
      'helper.accessor("publicId", {enableHiding:false})',
    ),
  ).toEqual([false]);
  expect(
    referenceColumns("fixture.tsx", 'helper.accessor("publicId")'),
  ).toEqual([false]);
});
