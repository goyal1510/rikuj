"use client";
import { createBrowserStore } from "../local/browser-store";
/** Presentation-only account selection. This provides no authentication or server authority. */
export const localSessionStore = createBrowserStore(
  "rikuj.local.session.v1",
  { signedIn: false },
  (value) => ({
    signedIn: Boolean(
      value &&
      typeof value === "object" &&
      (value as { signedIn?: boolean }).signedIn === true,
    ),
  }),
);
