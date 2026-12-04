import { describe, expect, it } from "vitest";
import {
  isCivilDate,
  formatCivilDate,
} from "../../packages/platform/values/src/civil-date";
describe("civil dates", () => {
  it("handles Gregorian leap boundaries without guessing unknown dates", () => {
    expect(isCivilDate("2000-02-29")).toBe(true);
    for (const value of [
      "1900-02-29",
      "2026-02-29",
      "2026-04-31",
      "0000-01-01",
      "2026-1-01",
      "unknown",
      "2026-12-01T00:00:00Z",
    ])
      expect(isCivilDate(value)).toBe(false);
  });
  it("formats date-only values without a timezone-dependent instant", () => {
    expect(formatCivilDate("2026-12-01")).toBe("01 Dec 2026");
    expect(() => formatCivilDate("2026-02-30")).toThrow(RangeError);
  });
});

it("labels audit-recorded times using the selected site's timezone", async () => {
  const { formatRecordedLabel, formatInstant } =
    await import("../../packages/platform/values/src/instant");
  const instant = "2026-12-01T20:00:00Z";
  const india = formatRecordedLabel("Clinical Work", instant, "Asia/Kolkata");
  const us = formatRecordedLabel("Clinical Work", instant, "America/New_York");
  expect(india).toBe(
    `Clinical Work — Recorded ${formatInstant(instant, "Asia/Kolkata")}`,
  );
  expect(india).toContain("2 Dec 2026");
  expect(us).toContain("1 Dec 2026");
  expect(() =>
    formatRecordedLabel("Clinical Work", "unknown", "Asia/Kolkata"),
  ).toThrow(RangeError);
});
