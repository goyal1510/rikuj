"use client";
import type { ReactNode } from "react";
import { usePageHeadingPlacement } from "./page-heading-context";
import { Skeleton } from "./skeleton";
import { PageLayout, PageHeader } from "./page-layout";

export function UnavailablePage({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  const managed = usePageHeadingPlacement() === "shell";
  return (
    <PageLayout>
      {managed ? (
        <EmptyState title={title} action={action} />
      ) : (
        <PageHeader title={title} actions={action} />
      )}
    </PageLayout>
  );
}

export function LoadingState({ label = "Loading" }: { label?: string }) {
  return (
    <div role="status" aria-label={label} className="grid gap-4 p-6">
      <span className="sr-only">{label}</span>
      <Skeleton className="h-7 w-48" />
      <Skeleton className="h-10 w-full" />
      <Skeleton className="h-40 w-full" />
    </div>
  );
}
export function EmptyState({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="grid justify-items-start gap-4 rounded-md border bg-card p-6">
      <p className="text-sm text-muted-foreground">{title}</p>
      {action}
    </div>
  );
}
export function ErrorState({
  title,
  action,
}: {
  title: string;
  action?: ReactNode;
}) {
  return (
    <div
      role="alert"
      className="grid gap-4 rounded-md border border-destructive/30 bg-card p-6"
    >
      <p className="text-sm text-destructive">{title}</p>
      {action}
    </div>
  );
}
