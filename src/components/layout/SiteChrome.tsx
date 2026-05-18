"use client";

import { useTranslations } from "next-intl";
import { Briefcase, Grid3X3, Home, Mail, Share2, User } from "lucide-react";
import { useRef, useState, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShimmerButton } from "@/components/ui/shimmer-button";
import { useSiteEditor } from "@/components/editor/SiteEditorProvider";
import { MiniFooter } from "@/components/layout/MiniFooter";
import { WhatsAppButton } from "@/components/sections/WhatsAppButton";
import { cn } from "@/lib/utils";
import { useHydratedPathname } from "@/lib/use-hydrated-pathname";

const iconMap = {
  home: Home,
  services: Briefcase,
  projects: Grid3X3,
  about: User,
  contact: Mail,
} as const;

function navItemActive(pathname: string | null, href: string) {
  if (pathname == null) return false;
  if (href === "/") return pathname === "/" || pathname === "";
  return pathname === href;
}

export function SiteChrome({ children }: { children: ReactNode }) {
  const t = useTranslations("Common");
  const pathname = useHydratedPathname();
  const { effectiveContent: c, sessionOk, openEditor, markSessionOk } =
    useSiteEditor();
  const [unlockOpen, setUnlockOpen] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const pressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function clearTimer() {
    if (pressTimer.current) {
      clearTimeout(pressTimer.current);
      pressTimer.current = null;
    }
  }

  function onBrandPressStart() {
    clearTimer();
    pressTimer.current = setTimeout(() => {
      pressTimer.current = null;
      if (sessionOk) openEditor();
      else setUnlockOpen(true);
    }, 2200);
  }

  async function submitUnlock() {
    setError(null);
    const res = await fetch("/api/editor/session", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (!res.ok) {
      if (res.status === 503) {
        setError(t("editor.errors.editorDisabled"));
        return;
      }
      const data = (await res.json().catch(() => null)) as { error?: string } | null;
      setError(data?.error ?? "Failed");
      return;
    }
    setPassword("");
    setUnlockOpen(false);
    markSessionOk();
  }

  return (
    <div className="flex min-h-dvh w-full bg-[#020617] text-white">
      <aside className="relative z-20 flex w-[72px] shrink-0 flex-col items-center border-r border-white/10 bg-black/20 py-6 md:w-[84px]">
        <button
          type="button"
          className="group relative flex flex-1 items-center justify-center px-1 outline-none"
          aria-label="NETSA — long-press to open editor"
          onPointerDown={onBrandPressStart}
          onPointerUp={clearTimer}
          onPointerLeave={clearTimer}
          onPointerCancel={clearTimer}
        >
          <span
            className="absolute select-none whitespace-nowrap font-[family-name:var(--font-syne)] text-[11px] font-extrabold uppercase tracking-[0.35em] text-white/85 transition group-hover:text-emerald-200 md:text-xs"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {c.brand.name}
          </span>
        </button>

        <nav className="flex flex-col items-center gap-4 py-8" aria-label="Primary">
          {c.nav.items.map((item) => {
            const Icon =
              iconMap[item.id as keyof typeof iconMap] ?? Grid3X3;
            const active = navItemActive(pathname, item.href);
            return (
              <Link
                key={item.id}
                href={item.href}
                className={cn(
                  "rounded-full border p-2 transition",
                  active
                    ? "border-emerald-400/40 bg-emerald-400/15 text-emerald-100"
                    : "border-transparent text-white/55 hover:border-white/10 hover:bg-white/5 hover:text-emerald-200",
                )}
              >
                <Icon className="h-5 w-5" aria-hidden />
                <span className="sr-only">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto flex w-full flex-col items-center gap-4 px-1 pb-2">
          <p className="sr-only">{t("followUs")}</p>
          <div className="flex flex-col gap-2">
            {c.social.links.map((s) => (
              <a
                key={s.href}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full p-2 text-white/45 hover:bg-white/5 hover:text-emerald-200"
              >
                <Share2 className="h-4 w-4" aria-hidden />
                <span className="sr-only">{s.label}</span>
              </a>
            ))}
          </div>
          <ShimmerButton href={c.nav.ctaSidebarHref} className="hidden w-full md:block">
            {c.nav.ctaSidebar}
          </ShimmerButton>
        </div>
      </aside>

      <div className="relative flex min-w-0 flex-1 flex-col">
        <main className="flex-1">{children}</main>
        <MiniFooter />
        <WhatsAppButton />
      </div>

      <Dialog open={unlockOpen} onOpenChange={setUnlockOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("editor.unlockTitle")}</DialogTitle>
          </DialogHeader>
          <div className="space-y-2">
            <Label htmlFor="pw">{t("editor.password")}</Label>
            <Input
              id="pw"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            {error ? (
              <p className="text-xs text-red-300" role="alert">
                {error}
              </p>
            ) : null}
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="ghost" onClick={() => setUnlockOpen(false)}>
              {t("editor.cancel")}
            </Button>
            <Button type="button" variant="accent" onClick={() => void submitUnlock()}>
              {t("editor.unlock")}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
