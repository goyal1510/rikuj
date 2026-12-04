"use client";
import { PageHeader, PageLayout } from "@rikuj/ui/page-layout";
import { pageRegistry } from "../../config/navigation";

export function ComingSoonPage({
  pageKey,
}: {
  pageKey: Parameters<typeof pageRegistry.get>[0];
}) {
  const page = pageRegistry.get(pageKey);
  return (
    <PageLayout width="wide">
      <PageHeader title={page.title} />
      <p className="text-sm text-muted-foreground">Coming Soon</p>
    </PageLayout>
  );
}
