export type Locale = "ms" | "en";

export type NavItem = {
  id: string;
  label: string;
  href: string;
};

export type PortfolioItem = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  href?: string;
  imageSrc?: string;
  span?: "default" | "wide" | "tall";
};

export type Testimonial = {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
};

export type FaqItem = {
  id: string;
  question: string;
  answer: string;
};

export type SiteContent = {
  brand: { name: string; tagline: string };
  nav: {
    items: NavItem[];
    portfolioLabel: string;
    ctaSidebar: string;
    ctaSidebarHref: string;
  };
  hero: {
    headline: string;
    subline: string;
    cta: { label: string; href: string };
    whatWeDoTitle: string;
    whatWeDoBody: string;
  };
  portfolio: { title: string; subtitle: string; items: PortfolioItem[] };
  founder: {
    title: string;
    subtitle: string;
    bio: string;
    githubLabel: string;
    githubHref: string;
    portfolioLabel: string;
    portfolioHref: string;
    avatarSrc?: string;
  };
  testimonials: {
    title: string;
    subtitle: string;
    items: Testimonial[];
  };
  contact: {
    title: string;
    subtitle: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
    successMessage: string;
    phone: string;
    email: string;
    address: string;
    addressLabel: string;
    phoneLabel: string;
    emailContactLabel: string;
    whatsappLabel: string;
    whatsappNumber: string;
  };
  faq: {
    title: string;
    subtitle: string;
    items: FaqItem[];
  };
  footer: {
    title: string;
    columns: { title: string; lines: string[] }[];
    companyDescription: string;
    quickLinksTitle: string;
    servicesTitle: string;
    contactTitle: string;
  };
  social: { label: string; links: { label: string; href: string }[] };
  seo: { title: string; description: string };
  /** Tab meta untuk halaman berasingan */
  pages: {
    services: { title: string; description: string };
    portfolio: { title: string; description: string };
    about: { title: string; description: string };
    contact: { title: string; description: string };
  };
};
