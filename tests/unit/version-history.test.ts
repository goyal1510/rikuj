import { expect, it } from "vitest";
import {
  appendVersion,
  recordVersionFromParameter,
  recordLatestVersionFact,
} from "../../packages/platform/values/src/version-history";
type Version = {
  version: number;
  content: string;
  sourceIssue?: { evidence: string };
};
it("preserves prior versions and rejects stale append or duplicate fact without changing history", () => {
  const first = appendVersion<Version>([], 0, { content: "Original" });
  const issued = recordLatestVersionFact(first, 1, "sourceIssue", {
    evidence: "Original Source Artifact",
  });
  const amended = appendVersion(issued, 1, { content: "Amended" });
  expect(first).toEqual([{ version: 1, content: "Original" }]);
  expect(amended[0]).toEqual(issued[0]);
  expect(amended[1]!.sourceIssue).toBeUndefined();
  expect(() => appendVersion(amended, 1, { content: "Competing" })).toThrow(
    /Changed/,
  );
  expect(() =>
    recordLatestVersionFact(amended, 1, "sourceIssue", {
      evidence: "Old Version",
    }),
  ).toThrow(/Latest Version/);
  expect(() =>
    recordLatestVersionFact(issued, 1, "sourceIssue", {
      evidence: "Duplicate",
    }),
  ).toThrow(/Already Recorded/);
});
it("bounds version numbers without accepting a fictional expected predecessor", () => {
  expect(() =>
    appendVersion<Version>([], 1, { content: "No Earlier Record" }),
  ).toThrow(/Changed/);
  expect(() =>
    appendVersion<Version>([], -1, { content: "Invalid" }),
  ).toThrow();
  expect(() =>
    appendVersion<Version>(
      [{ version: Number.MAX_SAFE_INTEGER, content: "Original" }],
      Number.MAX_SAFE_INTEGER,
      { content: "Overflow" },
    ),
  ).toThrow(/Range/);
});

it("accepts only canonical positive safe version parameters without coercing malformed input to latest", () => {
  expect(recordVersionFromParameter("1")).toBe(1);
  expect(recordVersionFromParameter("1200")).toBe(1200);
  expect(recordVersionFromParameter(String(Number.MAX_SAFE_INTEGER))).toBe(
    Number.MAX_SAFE_INTEGER,
  );
  for (const value of [
    "",
    "0",
    "01",
    "1.0",
    "-1",
    "+1",
    "1e3",
    " 1",
    "9007199254740992",
    "NaN",
    "Infinity",
  ])
    expect(recordVersionFromParameter(value)).toBeUndefined();
});
