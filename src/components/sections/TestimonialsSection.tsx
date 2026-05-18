"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { springSoft } from "@/lib/motion";
import { Quote } from "lucide-react";

export function TestimonialsSection({ content }: { content: SiteContent }) {
  const { testimonials: t } = content;

  return (
    <section className="border-t border-white/5 px-4 py-20 md:px-10 2xl:px-16">
      <motion.div
        className="mx-auto max-w-6xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={springSoft}
      >
        <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight md:text-4xl">
          {t.title}
        </h2>
        <p className="mt-3 max-w-2xl text-sm text-white/65 md:text-base">
          {t.subtitle}
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {t.items.map((item, i) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ ...springSoft, delay: i * 0.1 }}
              className={glassPanel(
                "relative overflow-hidden rounded-2xl p-6 md:p-8",
              )}
            >
              <div className="noise-overlay pointer-events-none absolute inset-0 opacity-25" />
              <Quote className="relative mb-4 h-6 w-6 text-emerald-400/60" />
              <blockquote className="relative text-sm leading-relaxed text-white/75 md:text-base">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="relative mt-6 border-t border-white/10 pt-4">
                <p className="text-sm font-semibold text-white/90">
                  {item.name}
                </p>
                <p className="text-xs text-emerald-200/70">
                  {item.role}, {item.company}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
