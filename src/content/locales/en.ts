import type { SiteContent } from "../types";

export const siteContentEn: SiteContent = {
  brand: {
    name: "NETSA Digital Agency",
    tagline: "Networking Sabah",
  },
  nav: {
    items: [
      { id: "home", label: "Home", href: "/" },
      { id: "services", label: "Services", href: "/services" },
      { id: "projects", label: "Projects", href: "/portfolio" },
      { id: "about", label: "About", href: "/about" },
    ],
    portfolioLabel: "Portfolio",
    ctaSidebar: "Transform Your Digital Presence",
    ctaSidebarHref: "/about",
  },
  hero: {
    headline: "WE BUILD DIGITAL.",
    subline:
      "A premium digital agency — web development, graphic design & digital printing.",
    cta: { label: "Transform Your Presence", href: "/portfolio" },
    whatWeDoTitle: "What we do",
    whatWeDoBody:
      "We ship business systems, brand identity, and print-ready collateral — fast, scalable, and polished.",
  },
  portfolio: {
    title: "Selected work",
    subtitle: "Membership systems, enterprise tools, and modern platforms.",
    items: [
      {
        id: "says",
        title: "SAYS Enterprise",
        tagline: "Sales & Audit Yield System",
        description:
          "Sales & audit platform for transparent commercial operations.",
        href: "#",
        span: "wide",
      },
      {
        id: "push",
        title: "PUSH",
        tagline: "Persatuan Usahawan Sabah",
        description: "Membership system and member portal for the association.",
        href: "#",
        span: "default",
      },
      {
        id: "borneo",
        title: "Borneo Stay",
        tagline: "Booking platform",
        description: "Placeholder — coastal hospitality booking experience.",
        span: "default",
      },
      {
        id: "agro",
        title: "AgroSmart",
        tagline: "Agri-SaaS",
        description: "Placeholder — farm monitoring & subscription tooling.",
        span: "tall",
      },
    ],
  },
  founder: {
    title: "Founder",
    subtitle: "Full-Stack Engineer | GAIA Alumnus (Cohort 2)",
    bio: "Building resilient, beautiful digital products for Sabah and the region.",
    githubLabel: "GitHub",
    githubHref: "https://github.com",
    portfolioLabel: "Master portfolio",
    portfolioHref: "https://example.com",
  },
  footer: {
    title: "Technical services",
    columns: [
      {
        title: "Web development",
        lines: ["React", "Next.js", "TypeScript", "APIs & integrations"],
      },
      {
        title: "Graphic design",
        lines: ["Brand identity", "UI kits", "Digital collateral"],
      },
      {
        title: "Digital printing",
        lines: ["Large format", "Packaging", "Print runs"],
      },
    ],
  },
  social: {
    label: "Follow us",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
    ],
  },
  seo: {
    title: "NETSA — Sabah Digital Agency",
    description:
      "NETSA (Networking Sabah): web, design & digital printing — premium craft, high performance.",
  },
  pages: {
    services: {
      title: "Services",
      description: "Web, brand, and print — NETSA Digital Agency.",
    },
    portfolio: {
      title: "Work",
      description: "SAYS Enterprise, PUSH, and selected NETSA projects.",
    },
    about: {
      title: "About",
      description: "Founder, GAIA, and NETSA’s digital vision.",
    },
  },
};
