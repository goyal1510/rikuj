export const SIDEBAR_OPEN_COOKIE = "rikuj_sidebar_open";
export const SIDEBAR_WIDTH_COOKIE = "rikuj_sidebar_width";
export const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 90;
export const SIDEBAR_MIN_WIDTH = 200;
export const SIDEBAR_MAX_WIDTH = 360;
export const SIDEBAR_DEFAULT_WIDTH = 240;

export function clampSidebarWidth(width: number) {
  return Number.isFinite(width)
    ? Math.min(
        SIDEBAR_MAX_WIDTH,
        Math.max(SIDEBAR_MIN_WIDTH, Math.round(width)),
      )
    : SIDEBAR_DEFAULT_WIDTH;
}
export function parseSidebarPreferences(input: {
  open?: string;
  width?: string;
}) {
  return {
    defaultOpen: input.open !== "false",
    defaultWidth: input.width?.trim()
      ? clampSidebarWidth(Number(input.width))
      : SIDEBAR_DEFAULT_WIDTH,
  };
}
/** Delta-based sizing works even when the shell is offset from the viewport edge. */
export function sidebarWidthFromDrag(
  width: number,
  startX: number,
  currentX: number,
  side: "left" | "right" = "left",
) {
  return clampSidebarWidth(
    width + (currentX - startX) * (side === "left" ? 1 : -1),
  );
}
export function persistSidebarPreference(
  name: typeof SIDEBAR_OPEN_COOKIE | typeof SIDEBAR_WIDTH_COOKIE,
  value: string | number | boolean,
) {
  document.cookie = `${name}=${encodeURIComponent(String(value))}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; SameSite=Lax`;
}
