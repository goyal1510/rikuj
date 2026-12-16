"use client";
import { Children, Fragment, isValidElement, type ReactNode } from "react";
import { Button } from "./button";
import { DropdownMenuItem } from "./dropdown-menu";
import { createPortal } from "react-dom";
import { cn } from "../lib/cn";
import {
  usePageHeadingPlacement,
  usePageBreadcrumbPlacement,
  usePageActionsTarget,
} from "./page-heading-context";
import { RecordReference } from "./record-reference";

const widths = {
  standard: "max-w-5xl",
  wide: "max-w-7xl",
  full: "max-w-none",
} as const;
const densities = {
  comfortable: "gap-6 p-6 md:p-8",
  compact: "gap-4 p-4 md:p-6",
} as const;

export function PageLayout({
  children,
  width = "wide",
  density = "comfortable",
}: {
  children: ReactNode;
  width?: keyof typeof widths;
  density?: keyof typeof densities;
}) {
  return (
    <div
      data-slot="page-layout"
      className={cn(
        "mx-auto flex w-full min-w-0 flex-col",
        widths[width],
        densities[density],
      )}
    >
      {children}
    </div>
  );
}

/** Existing button/link handlers and permission predicates stay with their page owner. */
function recordActionItems(actions: ReactNode): ReactNode {
  return Children.map(actions, (action) => {
    if (!isValidElement<{ children?: ReactNode; disabled?: boolean }>(action))
      return action;
    if (action.type === Fragment)
      return recordActionItems(action.props.children);
    if (action.type !== Button) return action;
    return (
      <DropdownMenuItem
        asChild
        disabled={action.props.disabled}
        className="h-auto w-full justify-start border-0 bg-transparent px-2 py-1.5 font-normal text-popover-foreground shadow-none hover:bg-accent focus:bg-accent"
      >
        {action}
      </DropdownMenuItem>
    );
  });
}

export function PageHeader({
  title,
  actions,
  breadcrumbs,
  reference,
  secondaryActions,
}: {
  title: string;
  reference?: string;
  actions?: ReactNode;
  breadcrumbs?: ReactNode;
  secondaryActions?: ReactNode;
}) {
  const managed = usePageHeadingPlacement() === "shell";
  const target = usePageActionsTarget();
  const contentBreadcrumbs = usePageBreadcrumbPlacement() === "content";
  const controls = (
    <>
      {!reference && actions}
      {(reference || secondaryActions) && (
        <RecordReference reference={reference}>
          {reference && recordActionItems(actions)}
          {secondaryActions}
        </RecordReference>
      )}
    </>
  );
  if (managed)
    return target && (actions || reference || secondaryActions)
      ? createPortal(controls, target)
      : null;
  return (
    <header data-slot="page-header" className="grid gap-3">
      {!managed && contentBreadcrumbs && breadcrumbs}
      <div
        className={cn(
          "flex flex-wrap items-center gap-3",
          managed ? "justify-end" : "justify-between",
        )}
      >
        {!managed && (
          <h1 className="min-w-0 text-[length:var(--type-page-size)] leading-[var(--type-page-line)] font-bold tracking-tight">
            {title}
          </h1>
        )}
        {(actions || reference || secondaryActions) && (
          <div
            data-slot="page-actions"
            className="flex flex-wrap items-center gap-2"
          >
            {controls}
          </div>
        )}
      </div>
    </header>
  );
}
