import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { FounderSection } from "@/components/sections/FounderSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getSiteContent(locale);
  return {
    title: c.pages.about.title,
    description: c.pages.about.description,
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getSiteContent(locale);
  return (
    <div className="px-4 pb-8 pt-10 md:px-10 md:pt-14 2xl:px-16">
      <FounderSection content={content} />
    </div>
  );
}
