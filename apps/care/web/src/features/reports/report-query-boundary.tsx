"use client";
import { Fragment, type ReactNode } from "react";
import { useSearchParams } from "next/navigation";
/** A changed report URL must reinitialise selection state; source snapshots never carry into a different selection URL. */
export function ReportQueryBoundary({ children }: { children: ReactNode }) {
  const query = useSearchParams();
  return <Fragment key={query.toString()}>{children}</Fragment>;
}
