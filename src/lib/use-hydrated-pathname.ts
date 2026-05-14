"use client";

import { useEffect, useState } from "react";
import { usePathname } from "@/i18n/navigation";

/**
 * Pathname from next-intl can differ between SSR and the client, which breaks
 * hydration when used for "active" styles. Returns `null` until mounted.
 */
export function useHydratedPathname(): string | null {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted ? pathname : null;
}
