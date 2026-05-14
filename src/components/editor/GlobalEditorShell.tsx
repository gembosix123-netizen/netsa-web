"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { SiteContent } from "@/content/types";
import { glassPanel } from "@/lib/glass";
import { useSiteEditor } from "./SiteEditorProvider";

export function GlobalEditorShell() {
  const t = useTranslations("Common.editor");
  const { effectiveContent, setDraft, closeEditor, resetDraft, baselineContent } =
    useSiteEditor();
  const [edit, setEdit] = useState<SiteContent>(() =>
    structuredClone(effectiveContent),
  );
  const [jsonText, setJsonText] = useState(() =>
    JSON.stringify(effectiveContent, null, 2),
  );
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setEdit(structuredClone(effectiveContent));
    setJsonText(JSON.stringify(effectiveContent, null, 2));
  }, [effectiveContent]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        void closeEditor();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [closeEditor]);

  function patch<K extends keyof SiteContent>(key: K, value: SiteContent[K]) {
    setEdit((prev) => ({ ...prev, [key]: value }));
  }

  function applyJson() {
    try {
      const parsed = JSON.parse(jsonText) as SiteContent;
      setEdit(structuredClone(parsed));
      setDraft(parsed);
    } catch {
      alert("Invalid JSON");
    }
  }

  function applyQuick() {
    setDraft(structuredClone(edit));
    setJsonText(JSON.stringify(edit, null, 2));
  }

  function exportFile() {
    const blob = new Blob([JSON.stringify(edit, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "netsa-site-content.json";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black/80 backdrop-blur-md">
      <header
        className={glassPanel(
          "flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3",
        )}
      >
        <p className="text-sm font-medium text-white/90">NETSA — Global Editor</p>
        <div className="flex flex-wrap items-center gap-2">
          <Button type="button" variant="outline" size="sm" onClick={exportFile}>
            {t("export")}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileRef.current?.click()}
          >
            {t("import")}
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (!f) return;
              void f.text().then((txt) => {
                setJsonText(txt);
                try {
                  setEdit(structuredClone(JSON.parse(txt) as SiteContent));
                } catch {
                  /* invalid */
                }
              });
            }}
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              resetDraft();
              setEdit(structuredClone(baselineContent));
              setJsonText(JSON.stringify(baselineContent, null, 2));
            }}
          >
            Reset
          </Button>
          <Button type="button" variant="accent" size="sm" onClick={() => void closeEditor()}>
            {t("exit")}
          </Button>
        </div>
      </header>

      <div className="relative flex-1 overflow-y-auto p-4">
        <div className="noise-overlay pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto max-w-4xl">
          <Tabs defaultValue="quick" className="w-full">
            <TabsList>
              <TabsTrigger value="quick">{t("tabs.general")}</TabsTrigger>
              <TabsTrigger value="hero">{t("tabs.hero")}</TabsTrigger>
              <TabsTrigger value="founder">{t("tabs.founder")}</TabsTrigger>
              <TabsTrigger value="json">JSON</TabsTrigger>
            </TabsList>

            <TabsContent value="quick" className={glassPanel("mt-4 space-y-4 rounded-2xl p-4")}>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="seo-title">SEO title</Label>
                  <Input
                    id="seo-title"
                    value={edit.seo.title}
                    onChange={(e) =>
                      patch("seo", { ...edit.seo, title: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label htmlFor="seo-desc">SEO description</Label>
                  <Input
                    id="seo-desc"
                    value={edit.seo.description}
                    onChange={(e) =>
                      patch("seo", { ...edit.seo, description: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Brand name</Label>
                  <Input
                    value={edit.brand.name}
                    onChange={(e) =>
                      patch("brand", { ...edit.brand, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Brand tagline</Label>
                  <Input
                    value={edit.brand.tagline}
                    onChange={(e) =>
                      patch("brand", { ...edit.brand, tagline: e.target.value })
                    }
                  />
                </div>
              </div>
              <Button type="button" onClick={applyQuick}>
                {t("preview")} / Apply
              </Button>
            </TabsContent>

            <TabsContent value="hero" className={glassPanel("mt-4 space-y-4 rounded-2xl p-4")}>
              <div className="space-y-1.5">
                <Label>Headline</Label>
                <Input
                  value={edit.hero.headline}
                  onChange={(e) =>
                    patch("hero", { ...edit.hero, headline: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>Subline</Label>
                <Input
                  value={edit.hero.subline}
                  onChange={(e) =>
                    patch("hero", { ...edit.hero, subline: e.target.value })
                  }
                />
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>CTA label</Label>
                  <Input
                    value={edit.hero.cta.label}
                    onChange={(e) =>
                      patch("hero", {
                        ...edit.hero,
                        cta: { ...edit.hero.cta, label: e.target.value },
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>CTA href</Label>
                  <Input
                    value={edit.hero.cta.href}
                    onChange={(e) =>
                      patch("hero", {
                        ...edit.hero,
                        cta: { ...edit.hero.cta, href: e.target.value },
                      })
                    }
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>What we do — title</Label>
                <Input
                  value={edit.hero.whatWeDoTitle}
                  onChange={(e) =>
                    patch("hero", { ...edit.hero, whatWeDoTitle: e.target.value })
                  }
                />
              </div>
              <div className="space-y-1.5">
                <Label>What we do — body</Label>
                <textarea
                  className="min-h-[100px] w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                  value={edit.hero.whatWeDoBody}
                  onChange={(e) =>
                    patch("hero", { ...edit.hero, whatWeDoBody: e.target.value })
                  }
                />
              </div>
              <Button type="button" onClick={applyQuick}>
                {t("preview")} / Apply
              </Button>
            </TabsContent>

            <TabsContent
              value="founder"
              className={glassPanel("mt-4 space-y-4 rounded-2xl p-4")}
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label>Title</Label>
                  <Input
                    value={edit.founder.title}
                    onChange={(e) =>
                      patch("founder", { ...edit.founder, title: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Subtitle</Label>
                  <Input
                    value={edit.founder.subtitle}
                    onChange={(e) =>
                      patch("founder", {
                        ...edit.founder,
                        subtitle: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5 sm:col-span-2">
                  <Label>Bio</Label>
                  <textarea
                    className="min-h-[90px] w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-white outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                    value={edit.founder.bio}
                    onChange={(e) =>
                      patch("founder", { ...edit.founder, bio: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>GitHub href</Label>
                  <Input
                    value={edit.founder.githubHref}
                    onChange={(e) =>
                      patch("founder", {
                        ...edit.founder,
                        githubHref: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Portfolio href</Label>
                  <Input
                    value={edit.founder.portfolioHref}
                    onChange={(e) =>
                      patch("founder", {
                        ...edit.founder,
                        portfolioHref: e.target.value,
                      })
                    }
                  />
                </div>
              </div>
              <Button type="button" onClick={applyQuick}>
                {t("preview")} / Apply
              </Button>
            </TabsContent>

            <TabsContent value="json" className={glassPanel("mt-4 space-y-3 rounded-2xl p-4")}>
              <textarea
                className="min-h-[420px] w-full rounded-xl border border-white/10 bg-black/40 px-3 py-2 font-mono text-xs leading-relaxed text-emerald-100/90 outline-none focus-visible:ring-2 focus-visible:ring-[var(--ring)]"
                spellCheck={false}
                value={jsonText}
                onChange={(e) => setJsonText(e.target.value)}
              />
              <Button type="button" variant="accent" onClick={applyJson}>
                Parse &amp; apply JSON
              </Button>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
}
