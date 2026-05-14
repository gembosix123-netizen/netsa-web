"use client";

import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { motion, useReducedMotion } from "framer-motion";
import { staggerContainer, staggerItem } from "@/lib/motion";
import { GlassNav } from "@/components/nav/GlassNav";
import { ParallaxSpheres } from "@/components/sections/ParallaxSpheres";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function HeroSection({ content: c }: { content: SiteContent }) {
  const t = useTranslations("Common");
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="hero"
      className="relative isolate px-3 pb-10 pt-4 md:px-8 md:pb-16 md:pt-8 2xl:px-14"
    >
      <div
        className={glassPanel(
          "relative min-h-[min(78vh,820px)] overflow-hidden rounded-[28px] border md:rounded-[36px]",
        )}
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "radial-gradient(1200px 600px at 20% 20%, oklch(0.38 0.09 155 / 0.55), transparent 60%), radial-gradient(900px 500px at 85% 30%, oklch(0.32 0.08 165 / 0.45), transparent 55%), linear-gradient(135deg, #020617 0%, #020617 55%, oklch(0.22 0.04 160) 100%)",
          }}
        />
        <div className="noise-overlay pointer-events-none absolute inset-0 rounded-[inherit] opacity-35" />

        <GlassNav content={c} />

        <div className="relative z-10 grid min-h-[min(78vh,820px)] items-center gap-10 px-5 py-16 md:grid-cols-2 md:px-12 md:py-20 2xl:px-16">
          <motion.div
            className="max-w-xl space-y-6"
            variants={reduceMotion ? undefined : staggerContainer}
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? false : "show"}
          >
            <motion.p
              variants={reduceMotion ? undefined : staggerItem}
              className="text-xs font-medium uppercase tracking-[0.35em] text-emerald-200/80"
            >
              {c.brand.tagline}
            </motion.p>
            <motion.h1
              variants={reduceMotion ? undefined : staggerItem}
              className="font-[family-name:var(--font-syne)] text-[clamp(2.4rem,6vw,4.75rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white"
            >
              {c.hero.headline}
            </motion.h1>
            <motion.p
              variants={reduceMotion ? undefined : staggerItem}
              className="max-w-md text-sm leading-relaxed text-white/70 md:text-base"
            >
              {c.hero.subline}
            </motion.p>
            <motion.div
              variants={reduceMotion ? undefined : staggerItem}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <ShimmerButton href={c.hero.cta.href}>{c.hero.cta.label}</ShimmerButton>
              <Link
                href="/about"
                className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white/80 transition hover:border-emerald-400/35 hover:text-emerald-100"
                aria-label={t("letsTalk")}
              >
                ↗
              </Link>
            </motion.div>
            <motion.div variants={reduceMotion ? undefined : staggerItem}>
              <Link
                href="/services"
                className="inline-block text-sm font-medium text-emerald-200/85 underline-offset-4 transition hover:text-emerald-100 hover:underline"
              >
                {c.hero.whatWeDoTitle} →
              </Link>
            </motion.div>
          </motion.div>

          <div className="relative h-52 w-full md:hidden">
            <ParallaxSpheres reducedMotion={!!reduceMotion} />
          </div>

          <div className="relative hidden h-[420px] md:block">
            <ParallaxSpheres reducedMotion={!!reduceMotion} />
          </div>
        </div>
      </div>
    </section>
  );
}
