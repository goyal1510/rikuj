import { expect, it } from "vitest";
import {
  formatINRAmount,
  isDecimalAmount,
  minorUnitsToDecimal,
} from "../../packages/platform/values/src/decimal";
it("formats exact large and small signed amounts without losing decimal digits or rounding", () => {
  expect(formatINRAmount("123456789012345678.123456")).toBe(
    "₹1,23,45,67,89,01,23,45,678.123456",
  );
  expect(formatINRAmount("-0.25")).toBe("-₹0.25");
  expect(formatINRAmount("500")).toBe("₹500.00");
  expect(formatINRAmount("1.2300")).toBe("₹1.2300");
  expect(minorUnitsToDecimal(400000)).toBe("4000.00");
  expect(minorUnitsToDecimal(-1n)).toBe("-0.01");
  expect(() => minorUnitsToDecimal(Number.MAX_SAFE_INTEGER + 1)).toThrow(
    /Unsafe/,
  );
});
it("rejects malformed or unsupported precision rather than guessing separators, notation or zero", () => {
  for (const value of [
    "",
    "1e3",
    "1,000.00",
    "NaN",
    "1.1234567",
    "1234567890123456789",
  ]) {
    expect(isDecimalAmount(value)).toBe(false);
    expect(() => formatINRAmount(value)).toThrow();
  }
});

it("adds and compares decimal quantities without floating-point drift or implicit units/rounding", async () => {
  const { addDecimalAmounts, subtractDecimalAmounts, compareDecimalAmounts } =
    await import("../../packages/platform/values/src/decimal");
  expect(addDecimalAmounts("0.1", "0.2")).toBe("0.3");
  expect(subtractDecimalAmounts("10", "0.000001")).toBe("9.999999");
  expect(
    compareDecimalAmounts("9007199254740993.1", "9007199254740993.09"),
  ).toBe(1);
  expect(subtractDecimalAmounts("1.000000", "1")).toBe("0");
  expect(() => addDecimalAmounts("1e3", "1")).toThrow();
  expect(() => addDecimalAmounts("999999999999999999", "1")).toThrow(
    /Precision/,
  );
});

import { compareOptionalDecimalAmounts } from "../../packages/platform/values/src/decimal";
it("sorts exact optional amounts numerically while keeping unknown distinct from zero", () => {
  expect(
    ["10", undefined, "2", "0.2", "0"].sort(compareOptionalDecimalAmounts),
  ).toEqual(["0", "0.2", "2", "10", undefined]);
  expect(compareOptionalDecimalAmounts(undefined, undefined)).toBe(0);
  expect(compareOptionalDecimalAmounts(undefined, "0")).toBe(1);
  expect(compareOptionalDecimalAmounts("0", undefined)).toBe(-1);
});
