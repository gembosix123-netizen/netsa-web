"use client";

import { useSiteEditor } from "@/components/editor/SiteEditorProvider";

export function MiniFooter() {
  const { effectiveContent: c } = useSiteEditor();
  return (
    <footer className="border-t border-white/5 px-4 py-4 text-center text-[11px] text-white/35 md:px-8">
      © {new Date().getFullYear()} {c.brand.name}
    </footer>
  );
}
