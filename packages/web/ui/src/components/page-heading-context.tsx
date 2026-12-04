"use client";
import {
  createContext,
  useContext,
  useState,
  useMemo,
  type ReactNode,
} from "react";
type PagePresentation = {
  placement: "content" | "shell";
  breadcrumbPlacement: "content" | "shell";
  actionsTarget: HTMLDivElement | null;
  setActionsTarget: (target: HTMLDivElement | null) => void;
};
const HeadingPlacement = createContext<PagePresentation>({
  placement: "content",
  breadcrumbPlacement: "content",
  actionsTarget: null,
  setActionsTarget: () => {},
});
/** The shell owns a DOM action slot; page portals unmount with the route instead of publishing stale action state. */
export function PageHeadingProvider({
  placement,
  breadcrumbPlacement = "content",
  children,
}: {
  placement: "content" | "shell";
  breadcrumbPlacement?: "content" | "shell";
  children: ReactNode;
}) {
  const [actionsTarget, setActionsTarget] = useState<HTMLDivElement | null>(
    null,
  );
  const value = useMemo(
    () => ({ placement, breadcrumbPlacement, actionsTarget, setActionsTarget }),
    [placement, breadcrumbPlacement, actionsTarget],
  );
  return (
    <HeadingPlacement.Provider value={value}>
      {children}
    </HeadingPlacement.Provider>
  );
}
export const usePageHeadingPlacement = () =>
  useContext(HeadingPlacement).placement;
export const usePageBreadcrumbPlacement = () =>
  useContext(HeadingPlacement).breadcrumbPlacement;
export const usePageActionsTarget = () =>
  useContext(HeadingPlacement).actionsTarget;
export function PageActionsTarget() {
  const context = useContext(HeadingPlacement);
  return context.placement === "shell" ? (
    <div
      data-slot="record-header-actions"
      ref={context.setActionsTarget}
      className="flex min-w-0 items-center gap-2 empty:hidden"
    />
  ) : null;
}
