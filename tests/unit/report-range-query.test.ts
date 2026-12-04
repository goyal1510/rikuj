import { expect, it } from "vitest";
import {
  readReportRangeQuery,
  overviewRangeHref,
} from "../../apps/care/web/src/features/reports/report-range-query";
it("round-trips applied overview dates and uses the configured date only for absent filters", () => {
  const range = { from: "2026-12-01", through: "2026-12-04" };
  const url = new URL(overviewRangeHref(range), "http://localhost");
  expect(url.pathname).toBe("/reports/overview");
  expect(
    readReportRangeQuery(Object.fromEntries(url.searchParams), "2026-12-02")
      .range,
  ).toEqual(range);
  expect(readReportRangeQuery({}, "2026-12-02").range).toEqual({
    from: "2026-12-02",
    through: "2026-12-02",
  });
});
it("does not create an applied range or misleading default figures for duplicate, invalid or reversed URL dates", () => {
  for (const query of [
    { from: ["2026-12-04", "2026-12-05"], through: "2026-12-04" },
    { from: "not-a-date", through: "2026-12-04" },
    { from: "2026-12-05", through: "2026-12-04" },
  ]) {
    const result = readReportRangeQuery(query, "2026-12-02");
    expect(result.range).toBeUndefined();
    expect(result.error).not.toBe("");
  }
  expect(() =>
    overviewRangeHref({ from: "2026-12-05", through: "2026-12-04" }),
  ).toThrow();
});
