"use client";
import type { ReactNode, ComponentType } from "react";
import { FormSection } from "./form-layout";
import { EmptyState } from "./page-state";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "./collapsible";
import { Button } from "./button";

export type VersionedRecordListProps<T extends { version: number }> = {
  id: string;
  title: string;
  records: readonly { publicId: string; versions: T[] }[];
  emptyTitle: string;
  create?: ReactNode;
  editor: (id: string) => ReactNode;
  label: (value: T) => string;
  href: (id: string, version: number) => string;
  details: (value: T) => ReactNode;
  LinkComponent: ComponentType<{
    href: string;
    className?: string;
    children: ReactNode;
  }>;
};
export function VersionedRecordList<T extends { version: number }>({
  id,
  title,
  records,
  emptyTitle,
  create,
  editor,
  label,
  href,
  details,
  LinkComponent,
}: VersionedRecordListProps<T>) {
  return (
    <FormSection id={id} title={title}>
      {create && <div>{create}</div>}
      {!records.length && <EmptyState title={emptyTitle} />}
      {records.map((row) => {
        const latest = row.versions.at(-1);
        if (!latest) return null;
        return (
          <section
            key={row.publicId}
            className="grid min-w-0 gap-4 rounded-md border p-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="break-words font-medium">
                <LinkComponent
                  className="text-primary hover:underline"
                  href={href(row.publicId, latest.version)}
                >
                  {label(latest)}
                </LinkComponent>
              </h3>
              {editor(row.publicId)}
            </div>
            {details(latest)}
            {row.versions.length > 1 && (
              <Collapsible>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" size="sm">
                    Previous Versions
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="grid gap-4 pt-4">
                  {row.versions
                    .slice(0, -1)
                    .reverse()
                    .map((version) => (
                      <section
                        key={version.version}
                        className="grid gap-3 border-t pt-3"
                      >
                        <h4 className="font-medium">
                          <LinkComponent
                            className="text-primary hover:underline"
                            href={href(row.publicId, version.version)}
                          >
                            Version {version.version} · {label(version)}
                          </LinkComponent>
                        </h4>
                        {details(version)}
                      </section>
                    ))}
                </CollapsibleContent>
              </Collapsible>
            )}
          </section>
        );
      })}
    </FormSection>
  );
}
