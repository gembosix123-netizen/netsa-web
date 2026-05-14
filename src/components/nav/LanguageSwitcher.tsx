"use client";

import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { cn } from "@/lib/utils";

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className="ml-1 flex items-center rounded-full border border-white/10 bg-black/25 p-0.5 text-[10px] font-semibold md:text-[11px]"
      role="group"
      aria-label="Language"
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => router.replace(pathname, { locale: l })}
          className={cn(
            "rounded-full px-2 py-1 transition",
            l === locale
              ? "bg-emerald-400/25 text-emerald-50"
              : "text-white/45 hover:text-white/80",
          )}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
