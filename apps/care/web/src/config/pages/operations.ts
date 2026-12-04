import type { PageDefinition } from "@rikuj/ui/page-registry";
export const operationsPages = {
  "operations.requests": {
    title: "Requests",
    path: "/operations/requests",
    layout: "workspace",
    pattern: "list",
    availability: "enabled",
    navigation: {
      group: "operations",
      order: 10,
      icon: "operations",
    },
    access: {
      allOf: ["care.work.items.search"],
    },
    module: "operations",
    content: {
      width: "wide",
      density: "comfortable",
    },
  },
} as const satisfies Readonly<Record<string, PageDefinition>>;
