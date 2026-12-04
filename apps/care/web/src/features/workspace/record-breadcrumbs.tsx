"use client";
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@rikuj/ui/breadcrumb";
import { WorkspaceLink } from "./workspace-link";
import { useWorkspaceRecord } from "./record-workspace";
/** Record hierarchy belongs to the shell; labels and destinations come from the same scoped record model. */
export function RecordBreadcrumbs() {
  const record = useWorkspaceRecord();
  if (!record) return null;
  return (
    <Breadcrumb aria-label="Record Breadcrumb" className="min-w-0">
      <BreadcrumbList className="min-w-0 gap-x-1.5 gap-y-0.5 text-sm text-foreground">
        {record.directory && (
          <>
            <BreadcrumbItem className="min-w-0 max-w-full">
              <BreadcrumbLink asChild className="truncate">
                <WorkspaceLink
                  title={record.directory.title}
                  href={record.directory.href}
                >
                  {record.directory.title}
                </WorkspaceLink>
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
          </>
        )}
        <BreadcrumbItem className="min-w-0 max-w-full">
          <BreadcrumbLink asChild className="truncate font-medium">
            <WorkspaceLink title={record.name} href={record.ownerHref}>
              {record.name}
            </WorkspaceLink>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem className="min-w-0 max-w-full">
          <BreadcrumbPage className="truncate font-semibold">
            {record.sectionTitle}
          </BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}
