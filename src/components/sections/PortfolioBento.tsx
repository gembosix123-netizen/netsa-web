"use client";

import { motion } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { springSoft } from "@/lib/motion";

export function PortfolioBento({ content }: { content: SiteContent }) {
  const { portfolio: p } = content;

  const spanClass = (span?: string) => {
    if (span === "wide") return "md:col-span-2 md:row-span-1";
    if (span === "tall") return "md:row-span-2";
    return "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={springSoft}
    >
      <div className="mx-auto max-w-6xl">
        <motion.h2
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={springSoft}
          className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight md:text-4xl"
        >
          {p.title}
        </motion.h2>
        <p className="mt-3 max-w-2xl text-sm text-white/65 md:text-base">{p.subtitle}</p>

        <div className="mt-10 grid auto-rows-[200px] grid-cols-1 gap-4 md:grid-cols-4 md:gap-5">
          {p.items.map((item) => (
            <motion.article
              key={item.id}
              whileHover={{ scale: 1.015 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] ${spanClass(
                item.span,
              )}`}
            >
              <div
                className="absolute inset-0 opacity-60 transition duration-500 group-hover:opacity-90"
                style={{
                  backgroundImage: item.imageSrc
                    ? `url(${item.imageSrc})`
                    : undefined,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                  backgroundColor: "oklch(0.28 0.05 160)",
                }}
              />
              <div className="noise-overlay absolute inset-0 opacity-25" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-90 transition group-hover:from-black/70" />
              <div className="relative flex h-full flex-col justify-end p-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-emerald-200/90">
                  {item.tagline}
                </p>
                <h3 className="mt-2 font-[family-name:var(--font-syne)] text-xl font-bold md:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm text-white/70">{item.description}</p>
              </div>
              <a
                href={item.href ?? "#"}
                className="absolute inset-0"
                aria-label={item.title}
              >
                <span className="sr-only">{item.title}</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
