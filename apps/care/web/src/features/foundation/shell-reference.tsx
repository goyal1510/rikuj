"use client";

import Link from "next/link";
import { House } from "lucide-react";
import { UiIcon } from "@rikuj/ui/icon";
import {
  ApplicationHeader,
  ApplicationShell,
  ApplicationSidebarFrame,
  ApplicationSidebarTrigger,
} from "@rikuj/ui/application-shell";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@rikuj/ui/sidebar";
import { pageRegistry, application } from "../../config/navigation";

/** Local assembly proof only; no fake login, clinic records or business screens. */
export function ShellReference() {
  const page = pageRegistry.get("foundation.shell");
  return (
    <ApplicationShell
      sidebar={
        <ApplicationSidebarFrame
          brand={
            <span className="truncate font-semibold group-data-[collapsible=icon]:sr-only">
              {application.title}
            </span>
          }
          navigation={
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href={pageRegistry.build("app.home")}>
                    <UiIcon icon={House} />
                    <span>Open Blank App</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          }
        />
      }
      header={
        <ApplicationHeader
          title={page.title}
          leading={<ApplicationSidebarTrigger />}
        />
      }
    >
      <PageLayout {...page.content}>
        <PageHeader title={page.title} />
      </PageLayout>
    </ApplicationShell>
  );
}
