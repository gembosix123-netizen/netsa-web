import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { ServicesPageSection } from "@/components/sections/ServicesPageSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getSiteContent(locale);
  return {
    title: c.pages.services.title,
    description: c.pages.services.description,
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getSiteContent(locale);
  return <ServicesPageSection content={content} />;
}
