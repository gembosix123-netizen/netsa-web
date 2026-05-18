import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getSiteContent } from "@/content";
import { ContactSection } from "@/components/sections/ContactSection";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const c = getSiteContent(locale);
  return {
    title: c.pages.contact.title,
    description: c.pages.contact.description,
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const content = getSiteContent(locale);
  return <ContactSection content={content} />;
}
