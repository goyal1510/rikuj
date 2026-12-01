import { navigationGroups, pages } from "./navigation";
// Isolated display fixture. These values never become Auth claims, grants, API parameters or database writes.
export const previewBusinesses = [
  {
    id: "savera",
    name: "Savera Health",
    facilities: [
      {
        id: "jaipur-hospital",
        name: "Jaipur Hospital",
        kind: "Hospital",
        modules: navigationGroups.map((group) => group.key),
      },
      {
        id: "jaipur-clinic",
        name: "Jaipur Clinic",
        kind: "Clinic",
        modules: navigationGroups
          .filter((group) => group.key !== "hospital")
          .map((group) => group.key),
      },
    ],
  },
  {
    id: "sunrise",
    name: "Sunrise Care",
    facilities: [
      {
        id: "sunrise-clinic",
        name: "Sunrise Clinic",
        kind: "Clinic",
        modules: navigationGroups
          .filter((group) => !["hospital", "diagnostics"].includes(group.key))
          .map((group) => group.key),
      },
    ],
  },
] as const;
export const previewCapabilities = new Set(
  pages.map((page) => page.capability),
);
