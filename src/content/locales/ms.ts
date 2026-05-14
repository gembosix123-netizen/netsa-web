import type { SiteContent } from "../types";

export const siteContentMs: SiteContent = {
  brand: {
    name: "NETSA Digital Agency",
    tagline: "Networking Sabah",
  },
  nav: {
    items: [
      { id: "home", label: "Laman", href: "/" },
      { id: "services", label: "Perkhidmatan", href: "/services" },
      { id: "projects", label: "Projek", href: "/portfolio" },
      { id: "about", label: "Tentang", href: "/about" },
    ],
    portfolioLabel: "Portfolio",
    ctaSidebar: "Jadikan Kehadiran Digital Anda",
    ctaSidebarHref: "/about",
  },
  hero: {
    headline: "KAMI BINA DIGITAL.",
    subline:
      "Agensi digital premium — pembangunan web, reka bentuk grafik & percetakan digital.",
    cta: { label: "Transform Kehadiran Anda", href: "/portfolio" },
    whatWeDoTitle: "Apa kami buat",
    whatWeDoBody:
      "Kami menghantar sistem perniagaan, identiti jenama, dan collateral bercetak dengan standard tinggi — pantas, skala, dan kemas.",
  },
  portfolio: {
    title: "Projek terpilih",
    subtitle: "Sistem perniagaan, ahli, dan platform moden.",
    items: [
      {
        id: "says",
        title: "SAYS Enterprise",
        tagline: "Sales & Audit Yield System",
        description:
          "Platform jualan & audit untuk operasi perniagaan yang telus.",
        href: "#",
        span: "wide",
      },
      {
        id: "push",
        title: "PUSH",
        tagline: "Persatuan Usahawan Sabah",
        description: "Sistem keahlian dan portal ahli untuk organisasi.",
        href: "#",
        span: "default",
      },
      {
        id: "borneo",
        title: "Borneo Stay",
        tagline: "Platform tempahan",
        description: "Placeholder — pengalaman tempahan peringkat pantai.",
        span: "default",
      },
      {
        id: "agro",
        title: "AgroSmart",
        tagline: "Agri-SaaS",
        description: "Placeholder — pemantauan ladang & langganan.",
        span: "tall",
      },
    ],
  },
  founder: {
    title: "Pengasas",
    subtitle: "Full-Stack Engineer | Alumni GAIA Kohort 2",
    bio: "Membina produk digital yang tahan lasak, cantik, dan bermakna untuk Sabah dan rantau ini.",
    githubLabel: "GitHub",
    githubHref: "https://github.com",
    portfolioLabel: "Portfolio induk",
    portfolioHref: "https://example.com",
  },
  footer: {
    title: "Perkhidmatan teknikal",
    columns: [
      {
        title: "Pembangunan Web",
        lines: ["React", "Next.js", "TypeScript", "API & integrasi"],
      },
      {
        title: "Reka bentuk grafik",
        lines: ["Identiti jenama", "UI kit", "Collateral digital"],
      },
      {
        title: "Percetakan digital",
        lines: ["Large format", "Packaging", "Siri cetakan"],
      },
    ],
  },
  social: {
    label: "Ikuti kami",
    links: [
      { label: "LinkedIn", href: "https://linkedin.com" },
      { label: "Instagram", href: "https://instagram.com" },
    ],
  },
  seo: {
    title: "NETSA — Agensi Digital Sabah",
    description:
      "NETSA (Networking Sabah): web, reka bentuk & percetakan digital — premium, berprestasi tinggi.",
  },
  pages: {
    services: {
      title: "Perkhidmatan",
      description:
        "Pembangunan web, reka bentuk grafik, percetakan digital — NETSA Digital Agency.",
    },
    portfolio: {
      title: "Projek",
      description: "SAYS Enterprise, PUSH, dan kerja terpilih NETSA.",
    },
    about: {
      title: "Tentang",
      description: "Pengasas, GAIA, dan visi digital NETSA.",
    },
  },
};
