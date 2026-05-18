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
      { id: "contact", label: "Contact", href: "/contact" },
    ],
    portfolioLabel: "Portfolio",
    ctaSidebar: "Get In Touch",
    ctaSidebarHref: "/contact",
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
        description:
          "Coastal hospitality booking experience for Sabah tourism.",
        span: "default",
      },
      {
        id: "agro",
        title: "AgroSmart",
        tagline: "Agri-SaaS",
        description:
          "Farm monitoring & subscription tooling for smart agriculture.",
        span: "tall",
      },
    ],
  },
  founder: {
    title: "Founder",
    subtitle: "Full-Stack Engineer | GAIA Alumnus (Cohort 2)",
    bio: "Building resilient, beautiful digital products for Sabah and the region.",
    githubLabel: "GitHub",
    githubHref: "https://github.com/gembosix123-netizen",
    portfolioLabel: "Master portfolio",
    portfolioHref: "https://port-folio-2-0-iota.vercel.app",
  },
  testimonials: {
    title: "What our clients say",
    subtitle: "Trusted by businesses across Sabah.",
    items: [
      {
        id: "t1",
        name: "Puan Pausia",
        role: "Co-Founder",
        company: "Yanong's",
        quote:
          "NETSA delivered the SAYS Enterprise system with excellent quality. Their understanding of our business operations and attention to detail made the project a success.",
      },
      {
        id: "t2",
        name: "Puan Jessie",
        role: "Chairperson",
        company: "Persatuan Usahawan Sabah (PUSH)",
        quote:
          "The membership portal they built for PUSH is exactly what our association needed. Professional, responsive, and easy for our members to use.",
      },
    ],
  },
  contact: {
    title: "Get in touch",
    subtitle:
      "Have a project in mind? We'd love to hear from you. Reach out and let's create something great together.",
    formTitle: "Send us a message",
    nameLabel: "Full name",
    namePlaceholder: "Your name",
    emailLabel: "Email",
    emailPlaceholder: "you@example.com",
    messageLabel: "Message",
    messagePlaceholder: "Tell us about your project...",
    submitLabel: "Send Message",
    successMessage:
      "Thank you! Your message has been sent. We'll get back to you soon.",
    phone: "011-1207 6533",
    email: "netsatechdigital@gmail.com",
    address:
      "Lot 13, Pusat Inkubator Perniagaan, SQ1, Tingkat 2, Wisma SEDCO, 88000 Kota Kinabalu, Sabah",
    addressLabel: "Our office",
    phoneLabel: "Phone",
    emailContactLabel: "Email",
    whatsappLabel: "WhatsApp",
    whatsappNumber: "601112076533",
  },
  faq: {
    title: "Frequently asked questions",
    subtitle: "Everything you need to know about working with us.",
    items: [
      {
        id: "faq1",
        question: "What services does NETSA offer?",
        answer:
          "We specialize in three core areas: web development (React, Next.js, TypeScript), graphic design (brand identity, UI kits, digital collateral), and digital printing (large format, packaging, print runs).",
      },
      {
        id: "faq2",
        question: "How long does a typical project take?",
        answer:
          "Project timelines vary depending on complexity. A simple website takes 2–4 weeks, while a full business system may take 1–3 months. We'll provide a detailed timeline during our initial consultation.",
      },
      {
        id: "faq3",
        question: "Do you work with clients outside of Sabah?",
        answer:
          "Absolutely! While we're based in Kota Kinabalu, Sabah, we work with clients across Malaysia and internationally. All communication and collaboration can be done remotely.",
      },
      {
        id: "faq4",
        question: "What is the process of starting a project?",
        answer:
          "Simply reach out via our contact form or WhatsApp. We'll schedule a free consultation to discuss your needs, then provide a proposal with scope, timeline, and pricing.",
      },
      {
        id: "faq5",
        question: "Do you provide ongoing maintenance and support?",
        answer:
          "Yes, we offer maintenance packages for all our web projects. This includes security updates, bug fixes, content updates, and performance optimization.",
      },
    ],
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
    companyDescription:
      "A premium digital agency based in Kota Kinabalu, Sabah — delivering web development, graphic design & digital printing solutions.",
    quickLinksTitle: "Quick links",
    servicesTitle: "Services",
    contactTitle: "Contact",
  },
  social: {
    label: "Follow us",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/allan-andan",
      },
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
      description: "Founder, GAIA, and NETSA's digital vision.",
    },
    contact: {
      title: "Contact",
      description:
        "Get in touch with NETSA Digital Agency. We're ready to help.",
    },
  },
};
