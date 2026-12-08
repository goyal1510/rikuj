import { expect, it } from "vitest";
import { compareInstants } from "../../packages/platform/values/src/instant";
it("orders explicit offsets by the instant rather than their local wall-clock text", () => {
  expect(
    compareInstants("2026-12-08T10:00:00Z", "2026-12-08T15:30:00+05:30"),
  ).toBe(0);
  expect(
    compareInstants("2026-12-08T10:00:00Z", "2026-12-08T10:30:00+05:30"),
  ).toBe(1);
});
it("retains sub-millisecond precision and equivalent trailing-zero representations", () => {
  expect(
    compareInstants(
      "2026-12-08T10:00:00.123456Z",
      "2026-12-08T10:00:00.123457Z",
    ),
  ).toBe(-1);
  expect(
    compareInstants("2026-12-08T10:00:00.1Z", "2026-12-08T10:00:00.100000Z"),
  ).toBe(0);
  expect(
    compareInstants("1969-12-31T23:59:59.9991Z", "1969-12-31T23:59:59.9999Z"),
  ).toBe(-1);
});
it("rejects ambiguous local dates, impossible calendar dates and unsupported clocks", () => {
  for (const value of [
    "2026-12-08",
    "2026-12-08T10:00:00",
    "2026-02-30T10:00:00Z",
    "2026-12-08T25:00:00Z",
    "not-an-instant",
  ]) {
    expect(() => compareInstants(value, "2026-12-08T10:00:00Z")).toThrow(
      /Instant/,
    );
  }
});
