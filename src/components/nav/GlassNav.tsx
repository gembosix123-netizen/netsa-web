"use client";

import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { useHydratedPathname } from "@/lib/use-hydrated-pathname";
import { cn } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "@/components/nav/LanguageSwitcher";

function linkActive(pathname: string | null, href: string) {
  if (pathname == null) return false;
  if (href === "/") return pathname === "/" || pathname === "";
  return pathname === href;
}

export function GlassNav({ content }: { content: SiteContent }) {
  const pathname = useHydratedPathname();

  return (
    <nav
      className={glassPanel(
        "pointer-events-auto absolute right-4 top-4 z-30 flex max-w-[calc(100%-2rem)] flex-wrap items-center justify-end gap-2 rounded-full px-2 py-1.5 md:right-8 md:top-8 md:gap-3 md:px-3",
      )}
      aria-label="Section navigation"
    >
      <div className="flex flex-wrap items-center gap-1.5">
        {content.nav.items.map((item) => {
          const active = linkActive(pathname, item.href);
          return (
            <Link
              key={item.id}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-[11px] font-medium transition md:text-xs",
                active
                  ? "bg-emerald-400/20 text-emerald-50"
                  : "text-white/75 hover:bg-white/10 hover:text-emerald-100",
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
      <Link
        href="/portfolio"
        className={cn(
          "rounded-full border px-3 py-1.5 text-[11px] font-semibold transition md:text-xs",
          linkActive(pathname, "/portfolio")
            ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-50"
            : "border-white/10 bg-black/30 text-white/90 hover:border-emerald-400/30 hover:text-emerald-100",
        )}
      >
        {content.nav.portfolioLabel}
      </Link>
      <LanguageSwitcher />
    </nav>
  );
}
