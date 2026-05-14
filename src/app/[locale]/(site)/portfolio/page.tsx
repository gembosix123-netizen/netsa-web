import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { PortfolioBento } from "@/components/sections/PortfolioBento";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getSiteContent(locale);
  return {
    title: c.pages.portfolio.title,
    description: c.pages.portfolio.description,
  };
}

export default async function PortfolioPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getSiteContent(locale);
  return (
    <div className="border-b border-white/5 px-4 py-14 md:px-10 md:py-20 2xl:px-16">
      <PortfolioBento content={content} />
    </div>
  );
}
