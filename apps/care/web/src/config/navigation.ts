import { accessPages } from "./pages/access";
import { applicationPages } from "./pages/application";
import { patientsPages } from "./pages/patients";
import { schedulingPages } from "./pages/scheduling";
import { clinicalPages } from "./pages/clinical";
import { hospitalPages } from "./pages/hospital";
import { homeServicePages } from "./pages/home-services";
import { diagnosticsPages } from "./pages/diagnostics";
import { purchasingPages } from "./pages/purchasing";
import { pharmacyStockPages } from "./pages/pharmacy-stock";
import { recordsPages } from "./pages/records";
import { financePages } from "./pages/finance";
import { operationsPages } from "./pages/operations";
import { reportsPages } from "./pages/reports";
import { peoplePages } from "./pages/people";
import { supportPages } from "./pages/support";
import { directoriesPages } from "./pages/directories";
import { administrationPages } from "./pages/administration";
import {
  createPageRegistry,
  formatSidebarLabel,
  composePageDefinitions,
} from "@rikuj/ui/page-registry";

export const navigationGroups = [
  { key: "patients", title: "Patients", icon: "patients" },
  { key: "scheduling", title: "Scheduling", icon: "calendar" },
  { key: "clinical", title: "Clinical", icon: "clinical" },
  { key: "hospital", title: "Hospital", icon: "hospital" },
  { key: "home", title: "Home Services", icon: "clinical" },
  { key: "diagnostics", title: "Diagnostics", icon: "diagnostics" },
  {
    key: "pharmacy",
    title: "Pharmacy And Stock",
    sidebarLabel: "Pharmacy & Stock",
    icon: "pharmacy",
  },
  { key: "purchasing", title: "Purchasing", icon: "operations" },
  {
    key: "records",
    title: "Records And Coordination",
    sidebarLabel: "Records",
    icon: "records",
  },
  { key: "finance", title: "Finance", icon: "finance" },
  { key: "accounts", title: "Accounts", icon: "finance" },
  { key: "people", title: "People", icon: "patients" },
  {
    key: "support",
    title: "Facilities And Services",
    sidebarLabel: "Facility Ops",
    icon: "operations",
  },
  { key: "operations", title: "Operations", icon: "operations" },
  { key: "reports", title: "Reports", icon: "reports" },
  { key: "directories", title: "Directories", icon: "directories" },
  { key: "administration", title: "Administration", icon: "settings" },
] as const;
export const navigationGroupLabel = (group: {
  title: string;
  sidebarLabel?: string;
}) => formatSidebarLabel(group.sidebarLabel ?? group.title);
export const application = { title: "Rikuj" } as const;
// Register real mounted pages only. The wider research catalogue is not a runtime menu.
export const pageRegistry = createPageRegistry(
  composePageDefinitions(
    accessPages,
    applicationPages,
    patientsPages,
    schedulingPages,
    clinicalPages,
    hospitalPages,
    homeServicePages,
    diagnosticsPages,
    purchasingPages,
    pharmacyStockPages,
    recordsPages,
    financePages,
    operationsPages,
    reportsPages,
    peoplePages,
    supportPages,
    directoriesPages,
    administrationPages,
  ),
  application.title,
);

/** Search derives only from the same authorised destinations and labels as the sidebar. Record routes/aliases are not invented search results. */
export function pageSearchGroups(
  context: Parameters<typeof pageRegistry.navigation>[0],
) {
  const pages = pageRegistry.navigation(context);
  const groups = [
    "start",
    ...navigationGroups.map((group) => group.key),
  ].filter((key) => pages.some((page) => page.navigation.group === key));
  return groups.map((key) => {
    const group = navigationGroups.find((group) => group.key === key);
    const title = group?.title;
    return {
      key,
      title,
      pages: pages
        .filter((page) => page.navigation.group === key)
        .map((page) => ({
          key: page.key,
          title: page.title,
          path: page.path,
          keywords: [
            page.title,
            page.path,
            page.pattern,
            pageRegistry.sidebarLabel(page.key),
            ...(title ? [title] : []),
            ...(group ? [navigationGroupLabel(group)] : []),
          ],
        })),
    };
  });
}
