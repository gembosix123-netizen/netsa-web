import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { HeroSection } from "@/components/sections/HeroSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FaqSection } from "@/components/sections/FaqSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getSiteContent(locale);
  return {
    title: c.seo.title,
    description: c.seo.description,
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getSiteContent(locale);
  return (
    <>
      <HeroSection content={content} />
      <TestimonialsSection content={content} />
      <FaqSection content={content} />
    </>
  );
}
