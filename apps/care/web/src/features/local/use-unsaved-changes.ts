"use client";
import { useEffect, useId } from "react";
import { useWorkspace } from "../workspace/workspace-provider";
export function useUnsavedChanges(dirty: boolean) {
  const id = useId();
  const { setDirty } = useWorkspace();
  useEffect(() => {
    setDirty(id, dirty);
    return () => setDirty(id, false);
  }, [dirty, id, setDirty]);
  return () => setDirty(id, false);
}
