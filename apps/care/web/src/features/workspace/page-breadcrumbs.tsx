"use client";
import { Fragment } from "react";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@rikuj/ui/breadcrumb";
import { pageRegistry } from "../../config/navigation";
import { WorkspaceLink } from "./workspace-link";

export function PageBreadcrumbs({
  pageKey,
  parameters = {},
  labels = {},
  compact = false,
}: {
  pageKey: Parameters<typeof pageRegistry.get>[0];
  parameters?: Record<string, string>;
  labels?: Partial<Record<Parameters<typeof pageRegistry.get>[0], string>>;
  compact?: boolean;
}) {
  const items = pageRegistry.breadcrumbs(pageKey, parameters, labels);
  return (
    <Breadcrumb aria-label={compact ? "Page Navigation" : "breadcrumb"}>
      <BreadcrumbList
        className={compact ? "flex-nowrap overflow-hidden text-sm" : undefined}
      >
        {items.map((item, index) => (
          <Fragment key={item.key}>
            {index > 0 && <BreadcrumbSeparator />}
            <BreadcrumbItem
              className={compact ? "min-w-0 max-w-64" : undefined}
            >
              {item.path && index < items.length - 1 ? (
                <BreadcrumbLink
                  asChild
                  className={compact ? "truncate" : undefined}
                >
                  <WorkspaceLink href={item.path}>{item.title}</WorkspaceLink>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage
                  className={compact ? "truncate font-semibold" : undefined}
                >
                  {item.title}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
