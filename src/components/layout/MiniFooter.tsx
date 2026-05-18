"use client";

import { useSiteEditor } from "@/components/editor/SiteEditorProvider";
import { Link } from "@/i18n/navigation";
import { Mail, MapPin, Phone } from "lucide-react";

export function MiniFooter() {
  const { effectiveContent: c } = useSiteEditor();

  return (
    <footer className="border-t border-white/10 bg-black/30">
      <div className="mx-auto max-w-6xl px-4 py-12 md:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <p className="font-[family-name:var(--font-syne)] text-lg font-extrabold text-white">
              {c.brand.name}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-white/50">
              {c.footer.companyDescription}
            </p>
            <div className="mt-4 flex gap-2">
              {c.social.links.map((s) => (
                <a
                  key={s.href}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/10 px-3 py-1.5 text-[10px] font-medium text-white/50 transition hover:border-emerald-400/30 hover:text-emerald-200"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
              {c.footer.quickLinksTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {c.nav.items.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="text-xs text-white/50 transition hover:text-emerald-200"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
              {c.footer.servicesTitle}
            </h3>
            <ul className="mt-3 space-y-2">
              {c.footer.columns.map((col) => (
                <li key={col.title}>
                  <span className="text-xs text-white/50">{col.title}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-emerald-200/80">
              {c.footer.contactTitle}
            </h3>
            <ul className="mt-3 space-y-3">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/60" />
                <span className="text-xs text-white/50">{c.contact.address}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/60" />
                <a
                  href={`tel:${c.contact.phone}`}
                  className="text-xs text-white/50 transition hover:text-emerald-200"
                >
                  {c.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400/60" />
                <a
                  href={`mailto:${c.contact.email}`}
                  className="text-xs text-white/50 transition hover:text-emerald-200"
                >
                  {c.contact.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/5 pt-6 text-center">
          <p className="text-[11px] text-white/35">
            © {new Date().getFullYear()} {c.brand.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
