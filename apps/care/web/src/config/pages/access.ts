import type { PageDefinition } from "@rikuj/ui/page-registry";
export const accessPages = {
  "access.login": {
    title: "Sign In",
    path: "/login",
    layout: "standalone",
    pattern: "form",
    availability: "enabled",
  },
} as const satisfies Readonly<Record<string, PageDefinition>>;
