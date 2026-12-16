"use client";
import { useState } from "react";
import { ArrowLeft, LayoutGrid, PanelLeftClose, Folder } from "lucide-react";
import { RecordNavigationFrame } from "@rikuj/ui/record-navigation-frame";
import { SidebarMenuButton } from "@rikuj/ui/sidebar";
import { UiIcon } from "@rikuj/ui/icon";
import { pageRegistry } from "../../config/navigation";
import { navigationIcons } from "../../config/icons";
import { WorkspaceLink } from "./workspace-link";
import { WorkspaceNavigation } from "./workspace-navigation";
import { useWorkspaceRecord } from "./record-workspace";
export function RecordNavigation() {
  const record = useWorkspaceRecord();
  const [main, setMain] = useState(false);
  if (!record) return <WorkspaceNavigation />;
  return (
    <RecordNavigationFrame
      name={record.name}
      backLabel={
        record.directory ? "Back To " + record.directory.title : undefined
      }
      back={
        record.directory ? (
          <WorkspaceLink href={record.directory.href}>
            <UiIcon icon={ArrowLeft} />
            <span>Back</span>
          </WorkspaceLink>
        ) : undefined
      }
      switcher={
        <SidebarMenuButton
          onClick={() => setMain((value) => !value)}
          tooltip={main ? "Record Navigation" : "Main Navigation"}
          aria-label={main ? "Record Navigation" : "Main Navigation"}
        >
          <UiIcon icon={main ? PanelLeftClose : LayoutGrid} />
          <span>{main ? "Record Navigation" : "Main Navigation"}</span>
        </SidebarMenuButton>
      }
      items={record.sections.map((section) => ({
        key: section.key,
        label: pageRegistry.sidebarLabel(section.key, section.title),
        active: section.active,
        link: (
          <WorkspaceLink
            href={section.href}
            title={pageRegistry.get(section.key).title}
            aria-current={section.active ? "page" : undefined}
          >
            <UiIcon icon={navigationIcons[section.icon] ?? Folder} />
            <span className="min-w-0 truncate">
              {pageRegistry.sidebarLabel(section.key, section.title)}
            </span>
          </WorkspaceLink>
        ),
      }))}
      mainNavigation={main ? <WorkspaceNavigation /> : undefined}
    />
  );
}
