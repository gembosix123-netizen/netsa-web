"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { springSoft } from "@/lib/motion";

export function ServicesPageSection({ content: c }: { content: SiteContent }) {
  return (
    <div className="border-b border-white/5 px-4 py-14 md:px-10 md:py-20 2xl:px-16">
      <motion.div
        className="mx-auto max-w-4xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springSoft}
      >
        <h1 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight md:text-5xl">
          {c.pages.services.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
          {c.pages.services.description}
        </p>

        <div
          className={glassPanel(
            "relative mt-10 overflow-hidden rounded-2xl border p-6 md:p-8",
          )}
        >
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-25" />
          <p className="text-[11px] font-semibold uppercase tracking-[0.25em] text-emerald-200/85">
            {c.hero.whatWeDoTitle}
          </p>
          <p className="relative mt-3 text-sm leading-relaxed text-white/80 md:text-base">
            {c.hero.whatWeDoBody}
          </p>
        </div>

        <h2 className="mt-14 font-[family-name:var(--font-syne)] text-xl font-bold text-white/90 md:text-2xl">
          {c.footer.title}
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {c.footer.columns.map((col) => (
            <div key={col.title} className={glassPanel("rounded-2xl p-6")}>
              <h3 className="text-sm font-semibold uppercase tracking-wide text-emerald-200/90">
                {col.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/70">
                {col.lines.map((line) => (
                  <li key={line}>{line}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
