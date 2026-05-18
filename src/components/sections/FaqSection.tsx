"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { springSoft } from "@/lib/motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export function FaqSection({ content }: { content: SiteContent }) {
  const { faq } = content;
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="border-t border-white/5 px-4 py-20 md:px-10 2xl:px-16">
      <motion.div
        className="mx-auto max-w-3xl"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={springSoft}
      >
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-syne)] text-3xl font-extrabold tracking-tight md:text-4xl">
            {faq.title}
          </h2>
          <p className="mt-3 text-sm text-white/65 md:text-base">
            {faq.subtitle}
          </p>
        </div>

        <div className="mt-10 space-y-3">
          {faq.items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={glassPanel("overflow-hidden rounded-2xl")}
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : item.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-white/5"
                >
                  <span className="text-sm font-medium text-white/90 md:text-base">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-5 w-5 shrink-0 text-white/50 transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="border-t border-white/5 px-5 pb-5 pt-4">
                        <p className="text-sm leading-relaxed text-white/65">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
