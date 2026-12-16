"use client";
import type { ReactNode } from "react";
import { Card, CardContent, CardHeader } from "./card";
export function MetricCard({
  label,
  value,
  detail,
  labelRows = 1,
  onSelect,
  selected,
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  labelRows?: 1 | 2;
  onSelect?: () => void;
  selected?: boolean;
}) {
  return (
    <Card
      className={`relative gap-2 rounded-lg shadow-none ${selected ? "border-primary bg-accent/40" : ""}`}
    >
      {onSelect && (
        <button
          type="button"
          onClick={onSelect}
          aria-pressed={selected}
          aria-label={`${label}: ${typeof value === "number" ? value : "Filter"}`}
          className="absolute inset-0 z-10 cursor-pointer rounded-lg transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        />
      )}
      <CardHeader className="pb-0 text-sm font-medium text-muted-foreground">
        <div className={labelRows === 2 ? "min-h-10" : undefined}>{label}</div>
      </CardHeader>
      <CardContent>
        <p className="text-3xl font-semibold tracking-tight">{value}</p>
        {detail && (
          <div className="mt-2 text-xs text-muted-foreground">{detail}</div>
        )}
      </CardContent>
    </Card>
  );
}
export function WorkItemCard({
  title,
  meta,
  children,
  actions,
}: {
  title: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <article className="flex flex-wrap items-center justify-between gap-4 rounded-lg border bg-card p-5">
      <div className="grid min-w-0 gap-1">
        <div className="font-medium">{title}</div>
        {meta && <div className="text-xs text-muted-foreground">{meta}</div>}
        {children}
      </div>
      {actions && (
        <div className="flex flex-wrap items-center gap-3">{actions}</div>
      )}
    </article>
  );
}
