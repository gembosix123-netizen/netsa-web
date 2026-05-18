"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { springSoft } from "@/lib/motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";

export function ContactSection({ content }: { content: SiteContent }) {
  const ct = content.contact;
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="border-b border-white/5 px-4 py-14 md:px-10 md:py-20 2xl:px-16">
      <motion.div
        className="mx-auto max-w-5xl"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={springSoft}
      >
        <h1 className="font-[family-name:var(--font-syne)] text-4xl font-extrabold tracking-tight md:text-5xl">
          {ct.title}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/70 md:text-base">
          {ct.subtitle}
        </p>

        <div className="mt-12 grid gap-10 md:grid-cols-5">
          <div className="md:col-span-3">
            <div
              className={glassPanel(
                "relative overflow-hidden rounded-2xl border p-6 md:p-8",
              )}
            >
              <div className="noise-overlay pointer-events-none absolute inset-0 opacity-25" />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="relative flex min-h-[320px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-400/15">
                    <Mail className="h-8 w-8 text-emerald-400" />
                  </div>
                  <p className="text-lg font-semibold text-white/90">
                    {ct.successMessage}
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="relative space-y-5">
                  <h2 className="text-lg font-semibold text-white/90">
                    {ct.formTitle}
                  </h2>
                  <div className="space-y-1.5">
                    <Label htmlFor="name">{ct.nameLabel}</Label>
                    <Input
                      id="name"
                      name="name"
                      placeholder={ct.namePlaceholder}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="email">{ct.emailLabel}</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={ct.emailPlaceholder}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="message">{ct.messageLabel}</Label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder={ct.messagePlaceholder}
                      required
                      className="flex w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/40 outline-none ring-offset-0 focus-visible:ring-2 focus-visible:ring-[var(--ring)] resize-none"
                    />
                  </div>
                  <Button type="submit" variant="accent" size="lg" className="w-full">
                    {ct.submitLabel}
                  </Button>
                </form>
              )}
            </div>
          </div>

          <div className="space-y-6 md:col-span-2">
            <ContactCard
              icon={<MapPin className="h-5 w-5" />}
              label={ct.addressLabel}
              value={ct.address}
            />
            <ContactCard
              icon={<Phone className="h-5 w-5" />}
              label={ct.phoneLabel}
              value={ct.phone}
              href={`tel:${ct.phone}`}
            />
            <ContactCard
              icon={<Mail className="h-5 w-5" />}
              label={ct.emailContactLabel}
              value={ct.email}
              href={`mailto:${ct.email}`}
            />
            <ContactCard
              icon={<MessageCircle className="h-5 w-5" />}
              label={ct.whatsappLabel}
              value={ct.whatsappLabel}
              href={`https://wa.me/${ct.whatsappNumber}`}
              external
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function ContactCard({
  icon,
  label,
  value,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <div className={glassPanel("flex items-start gap-4 rounded-2xl p-5")}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
        {icon}
      </div>
      <div>
        <p className="text-xs font-semibold uppercase tracking-wide text-emerald-200/80">
          {label}
        </p>
        {href ? (
          <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="mt-1 block text-sm text-white/80 transition hover:text-emerald-200"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-sm text-white/80">{value}</p>
        )}
      </div>
    </div>
  );
}
