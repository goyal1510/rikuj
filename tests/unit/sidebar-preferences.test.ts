import { expect, it } from "vitest";
import {
  clampSidebarWidth,
  parseSidebarPreferences,
  sidebarWidthFromDrag,
} from "../../packages/web/ui/src/lib/sidebar-preferences";

it("validates persisted geometry rather than trusting cookie strings", () => {
  expect(parseSidebarPreferences({})).toEqual({
    defaultOpen: true,
    defaultWidth: 240,
  });
  expect(parseSidebarPreferences({ open: "false", width: "9999" })).toEqual({
    defaultOpen: false,
    defaultWidth: 360,
  });
  for (const width of ["", " ", "garbage", "Infinity"])
    expect(parseSidebarPreferences({ width }).defaultWidth).toBe(240);
  expect(clampSidebarWidth(-10)).toBe(200);
  expect(clampSidebarWidth(245.7)).toBe(246);
});
it("resizes from the gesture origin including an offset shell and right-side panels", () => {
  expect(sidebarWidthFromDrag(240, 500, 540)).toBe(280);
  expect(sidebarWidthFromDrag(240, 500, 540, "right")).toBe(200);
  expect(sidebarWidthFromDrag(240, 500, 900)).toBe(360);
});
