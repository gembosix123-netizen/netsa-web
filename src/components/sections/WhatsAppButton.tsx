"use client";

import { MessageCircle } from "lucide-react";
import { useSiteEditor } from "@/components/editor/SiteEditorProvider";

export function WhatsAppButton() {
  const { effectiveContent: c } = useSiteEditor();

  return (
    <a
      href={`https://wa.me/${c.contact.whatsappNumber}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/25 transition hover:scale-110 hover:shadow-xl hover:shadow-[#25D366]/30"
      aria-label={c.contact.whatsappLabel}
    >
      <MessageCircle className="h-6 w-6" />
    </a>
  );
}
