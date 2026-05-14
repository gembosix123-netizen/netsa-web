"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SiteContent } from "@/content/types";
import { GlobalEditorShell } from "./GlobalEditorShell";

type Ctx = {
  baselineContent: SiteContent;
  effectiveContent: SiteContent;
  setDraft: (next: SiteContent) => void;
  resetDraft: () => void;
  editorOpen: boolean;
  sessionOk: boolean;
  openEditor: () => void;
  closeEditor: () => Promise<void>;
  markSessionOk: () => void;
};

const SiteEditorContext = createContext<Ctx | null>(null);

export function SiteEditorProvider({
  children,
  initialContent,
}: {
  children: ReactNode;
  initialContent: SiteContent;
}) {
  const [draft, setDraft] = useState<SiteContent | null>(null);
  const [editorOpen, setEditorOpen] = useState(false);
  const [sessionOk, setSessionOk] = useState(false);

  useEffect(() => {
    void fetch("/api/editor/session")
      .then((r) => {
        setSessionOk(r.ok);
      })
      .catch(() => setSessionOk(false));
  }, []);

  useEffect(() => {
    setDraft(null);
  }, [initialContent]);

  const effectiveContent = draft ?? initialContent;

  const resetDraft = useCallback(() => setDraft(null), []);

  const closeEditor = useCallback(async () => {
    await fetch("/api/editor/session", { method: "DELETE" });
    setSessionOk(false);
    setEditorOpen(false);
  }, []);

  const openEditor = useCallback(() => {
    if (sessionOk) setEditorOpen(true);
  }, [sessionOk]);

  const markSessionOk = useCallback(() => {
    setSessionOk(true);
    setEditorOpen(true);
  }, []);

  const value = useMemo(
    () => ({
      baselineContent: initialContent,
      effectiveContent,
      setDraft,
      resetDraft,
      editorOpen,
      sessionOk,
      openEditor,
      closeEditor,
      markSessionOk,
    }),
    [
      initialContent,
      effectiveContent,
      editorOpen,
      sessionOk,
      openEditor,
      closeEditor,
      markSessionOk,
      resetDraft,
    ],
  );

  return (
    <SiteEditorContext.Provider value={value}>
      {children}
      {editorOpen ? <GlobalEditorShell /> : null}
    </SiteEditorContext.Provider>
  );
}

export function useSiteEditor() {
  const ctx = useContext(SiteEditorContext);
  if (!ctx) {
    throw new Error("useSiteEditor must be used within SiteEditorProvider");
  }
  return ctx;
}
