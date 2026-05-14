import type { Metadata } from "next";
import { Outfit, Syne } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { routing } from "@/i18n/routing";
import { SiteEditorProvider } from "@/components/editor/SiteEditorProvider";
import { getSiteUrl } from "@/lib/site-url";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["700", "800"],
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600"],
});

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) return {};
  const c = getSiteContent(locale);
  return {
    metadataBase: getSiteUrl(),
    title: {
      default: c.seo.title,
      template: `%s · ${c.brand.name}`,
    },
    description: c.seo.description,
    openGraph: {
      title: c.seo.title,
      description: c.seo.description,
      locale,
      type: "website",
    },
    alternates: {
      canonical: `/${locale}`,
      languages: {
        ms: "/ms",
        en: "/en",
        "x-default": "/ms",
      },
    },
    robots: { index: true, follow: true },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();
  const initialContent = getSiteContent(locale);

  return (
    <html
      lang={locale}
      className={`${syne.variable} ${outfit.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <NextIntlClientProvider messages={messages}>
          <SiteEditorProvider initialContent={initialContent}>
            {children}
          </SiteEditorProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
