"use client";
import { useEffect, useRef, useState } from "react";
import { useWorkspace } from "../workspace/workspace-provider";
import { useLocalActionContext } from "../local/use-action-context";
import { readLocalDocument } from "./local-repository";
export function useDocumentDownload() {
  const w = useWorkspace();
  const context = useLocalActionContext();
  const generation = useRef(0);
  const active = useRef(false);
  const [busyId, setBusy] = useState("");
  const [error, setError] = useState("");
  useEffect(() => {
    const effectGeneration = ++generation.current;
    active.current = false;
    return () => {
      generation.current = effectGeneration + 1;
      active.current = false;
    };
  }, [w.scopeKey]);
  return {
    busyId,
    error,
    start: async (publicId: string) => {
      if (active.current) return;
      active.current = true;
      const current = generation.current;
      setBusy(publicId);
      setError("");
      try {
        const { record, blob } = await readLocalDocument(publicId, context);
        if (current !== generation.current) return;
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = record.name;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      } catch (e) {
        if (current === generation.current)
          setError(e instanceof Error ? e.message : "Unable To Open File");
      } finally {
        if (current === generation.current) {
          active.current = false;
          setBusy("");
        }
      }
    },
  };
}
