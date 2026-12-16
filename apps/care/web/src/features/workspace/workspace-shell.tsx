"use client";
import { PersonalTableDefaultsProvider } from "../personal/table-defaults-provider";
import { useEffect, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import Image from "next/image";
import { Settings2, CircleHelp } from "lucide-react";
import { NotificationMenu } from "../personal/notification-menu";
import { WorkspaceLink } from "./workspace-link";
import {
  ApplicationHeader,
  ApplicationShell,
  ApplicationSidebarFrame,
  ApplicationSidebarTrigger,
} from "@rikuj/ui/application-shell";
import { ApplicationUserMenu } from "@rikuj/ui/application-user-menu";
import { SelectionChip } from "@rikuj/ui/chips";
import { UiIcon } from "@rikuj/ui/icon";
import { LoadingState } from "@rikuj/ui/page-state";
import { DropdownMenuItem } from "@rikuj/ui/dropdown-menu";
import { organizations } from "../../config/workspace";
import { pageRegistry } from "../../config/navigation";
import { localSessionStore } from "../access/local-session";
import { WorkspaceProvider, useWorkspace } from "./workspace-provider";
import { RecordNavigation } from "./record-navigation";
import {
  RecordWorkspaceBoundary,
  useWorkspaceRecord,
} from "./record-workspace";
import { PageActionsTarget } from "@rikuj/ui/page-heading-context";
import { PageBreadcrumbs } from "./page-breadcrumbs";
import { RecordBreadcrumbs } from "./record-breadcrumbs";
import { PageSearchProvider, PageSearchTrigger } from "./page-search";

function WorkspaceFrame({
  children,
  sidebarPreferences,
}: {
  children: ReactNode;
  sidebarPreferences: { defaultOpen: boolean; defaultWidth: number };
}) {
  const workspace = useWorkspace();
  const session = localSessionStore.useValue();
  const path = usePathname();
  const router = useRouter();
  const match = pageRegistry.match(path);
  const active = match?.key;
  const record = useWorkspaceRecord();
  const recordNavigation = match
    ? pageRegistry.recordNavigation(
        match.key,
        match.params,
        workspace.displayContext,
      )
    : undefined;
  const genericNavigation =
    match &&
    !recordNavigation &&
    pageRegistry.breadcrumbs(match.key, match.params).length > 1;
  const title =
    record?.headerTitle ?? (active ? pageRegistry.get(active).title : "Rikuj");
  const available =
    !active || pageRegistry.isVisible(active, workspace.displayContext);
  useEffect(() => {
    if (!workspace.ready) return;
    if (!session.signedIn) router.replace(pageRegistry.build("access.login"));
    else if (!available) router.replace(pageRegistry.build("start.day"));
  }, [available, router, session.signedIn, workspace.ready]);
  if (!workspace.ready || !session.signedIn)
    return <LoadingState label="Loading Workspace" />;
  return (
    <ApplicationShell
      sidebarPreferences={sidebarPreferences}
      sidebar={
        <ApplicationSidebarFrame
          brand={
            <div className="flex h-9 items-center overflow-hidden">
              <Image
                src="/brand/rikuj-entry-wordmark.png"
                alt="Rikuj"
                width={94}
                height={31}
                className="h-auto w-[94px] max-w-none object-contain object-left"
                priority
              />
            </div>
          }
          context={
            <>
              <div className="grid gap-2 group-data-[collapsible=icon]:hidden">
                <SelectionChip
                  label="Organisation"
                  value={workspace.organization.id}
                  options={organizations
                    .filter((item) =>
                      workspace.availableFacilities.some(
                        (facility) => facility.organization === item.id,
                      ),
                    )
                    .map((item) => ({ value: item.id, label: item.name }))}
                  onValueChange={(id) => {
                    const facility = workspace.availableFacilities.find(
                      (item) => item.organization === id,
                    );
                    if (facility) workspace.selectFacility(facility.id);
                  }}
                />
                <SelectionChip
                  label="Clinic Or Hospital"
                  value={workspace.facility.id}
                  options={workspace.availableFacilities
                    .filter(
                      (item) =>
                        item.organization === workspace.organization.id &&
                        workspace.availableFacilities.some(
                          (facility) => facility.id === item.id,
                        ),
                    )
                    .map((item) => ({ value: item.id, label: item.name }))}
                  onValueChange={workspace.selectFacility}
                />
              </div>
              <PageSearchTrigger />
            </>
          }
          navigation={
            <RecordNavigation
              key={
                workspace.scopeKey +
                "/" +
                (record?.family ?? "main") +
                "/" +
                (record?.recordId ?? "")
              }
            />
          }
          footer={
            <ApplicationUserMenu
              user={workspace.profile}
              menuItems={
                <>
                  <DropdownMenuItem asChild className="h-10 rounded-none px-3">
                    <WorkspaceLink
                      href={pageRegistry.build("personal.preferences")}
                    >
                      <UiIcon icon={Settings2} className="size-4" />
                      {pageRegistry.sidebarLabel("personal.preferences")}
                    </WorkspaceLink>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="h-10 rounded-none px-3">
                    <WorkspaceLink href={pageRegistry.build("personal.help")}>
                      <UiIcon icon={CircleHelp} className="size-4" />
                      {pageRegistry.sidebarLabel("personal.help")}
                    </WorkspaceLink>
                  </DropdownMenuItem>
                </>
              }
              onSignOut={() => {
                if (workspace.canNavigate()) {
                  localSessionStore.write({ signedIn: false });
                  router.replace(pageRegistry.build("access.login"));
                }
              }}
            />
          }
        />
      }
      header={
        <ApplicationHeader
          title={title}
          heading
          titleContent={
            record ? (
              <RecordBreadcrumbs />
            ) : genericNavigation && match ? (
              <PageBreadcrumbs
                pageKey={match.key}
                parameters={match.params}
                compact
              />
            ) : undefined
          }
          leading={<ApplicationSidebarTrigger />}
          actions={
            <>
              <PageActionsTarget />
              <NotificationMenu key={workspace.scopeKey} />
            </>
          }
        />
      }
    >
      <div key={workspace.scopeKey} className="min-w-0">
        {available ? children : null}
      </div>
    </ApplicationShell>
  );
}

export function WorkspaceShell(props: {
  children: ReactNode;
  sidebarPreferences: { defaultOpen: boolean; defaultWidth: number };
}) {
  return (
    <WorkspaceProvider>
      <PersonalTableDefaultsProvider>
        <RecordWorkspaceBoundary>
          <PageSearchProvider>
            <WorkspaceFrame {...props} />
          </PageSearchProvider>
        </RecordWorkspaceBoundary>
      </PersonalTableDefaultsProvider>
    </WorkspaceProvider>
  );
}
