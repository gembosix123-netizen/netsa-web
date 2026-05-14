"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { springSoft } from "@/lib/motion";
import { Button } from "@/components/ui/button";

export function FounderSection({ content }: { content: SiteContent }) {
  const f = content.founder;
  return (
    <section
      id="founder"
      aria-labelledby="founder-heading"
      className="border-t border-white/5 px-4 py-20 md:px-10 2xl:px-16"
    >
      <motion.div
        className="mx-auto max-w-2xl text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={springSoft}
      >
        <h2
          id="founder-heading"
          className="font-[family-name:var(--font-syne)] text-3xl font-extrabold md:text-4xl"
        >
          {f.title}
        </h2>
        <p className="mt-2 text-sm font-medium text-emerald-200/90 md:text-base">
          {f.subtitle}
        </p>
        <div
          className={glassPanel(
            "relative mx-auto mt-10 max-w-lg overflow-hidden rounded-3xl p-8 text-left",
          )}
        >
          <div className="noise-overlay pointer-events-none absolute inset-0 opacity-30" />
          <p className="relative text-sm leading-relaxed text-white/75 md:text-base">
            {f.bio}
          </p>
          <div className="relative mt-8 flex flex-wrap justify-center gap-3">
            <Button asChild variant="default">
              <a href={f.githubHref} target="_blank" rel="noreferrer">
                {f.githubLabel}
              </a>
            </Button>
            <Button asChild variant="accent">
              <a href={f.portfolioHref} target="_blank" rel="noreferrer">
                {f.portfolioLabel}
              </a>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
