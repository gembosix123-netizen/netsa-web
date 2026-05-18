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
      { id: "contact", label: "Hubungi", href: "/contact" },
    ],
    portfolioLabel: "Portfolio",
    ctaSidebar: "Hubungi Kami",
    ctaSidebarHref: "/contact",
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
        description:
          "Pengalaman tempahan pelancongan pantai untuk pelancongan Sabah.",
        span: "default",
      },
      {
        id: "agro",
        title: "AgroSmart",
        tagline: "Agri-SaaS",
        description:
          "Pemantauan ladang & alat langganan untuk pertanian pintar.",
        span: "tall",
      },
    ],
  },
  founder: {
    title: "Pengasas",
    subtitle: "Full-Stack Engineer | Alumni GAIA Kohort 2",
    bio: "Membina produk digital yang tahan lasak, cantik, dan bermakna untuk Sabah dan rantau ini.",
    githubLabel: "GitHub",
    githubHref: "https://github.com/gembosix123-netizen",
    portfolioLabel: "Portfolio induk",
    portfolioHref: "https://port-folio-2-0-iota.vercel.app",
  },
  testimonials: {
    title: "Apa kata pelanggan kami",
    subtitle: "Dipercayai oleh perniagaan di seluruh Sabah.",
    items: [
      {
        id: "t1",
        name: "Puan Pausia",
        role: "Pengasas Bersama",
        company: "Yanong's",
        quote:
          "NETSA menyiapkan sistem SAYS Enterprise dengan kualiti yang cemerlang. Pemahaman mereka terhadap operasi perniagaan kami dan perhatian terhadap detail menjadikan projek ini berjaya.",
      },
      {
        id: "t2",
        name: "Puan Jessie",
        role: "Pengerusi",
        company: "Persatuan Usahawan Sabah (PUSH)",
        quote:
          "Portal keahlian yang mereka bina untuk PUSH memang tepat seperti yang persatuan kami perlukan. Profesional, responsif, dan mudah digunakan oleh ahli kami.",
      },
    ],
  },
  contact: {
    title: "Hubungi kami",
    subtitle:
      "Ada projek dalam fikiran? Kami ingin mendengar daripada anda. Hubungi kami dan mari cipta sesuatu yang hebat bersama.",
    formTitle: "Hantar mesej kepada kami",
    nameLabel: "Nama penuh",
    namePlaceholder: "Nama anda",
    emailLabel: "Emel",
    emailPlaceholder: "anda@contoh.com",
    messageLabel: "Mesej",
    messagePlaceholder: "Ceritakan tentang projek anda...",
    submitLabel: "Hantar Mesej",
    successMessage:
      "Terima kasih! Mesej anda telah dihantar. Kami akan menghubungi anda segera.",
    phone: "011-1207 6533",
    email: "netsatechdigital@gmail.com",
    address:
      "Lot 13, Pusat Inkubator Perniagaan, SQ1, Tingkat 2, Wisma SEDCO, 88000 Kota Kinabalu, Sabah",
    addressLabel: "Pejabat kami",
    phoneLabel: "Telefon",
    emailContactLabel: "Emel",
    whatsappLabel: "WhatsApp",
    whatsappNumber: "601112076533",
  },
  faq: {
    title: "Soalan lazim",
    subtitle: "Semua yang anda perlu tahu tentang bekerja dengan kami.",
    items: [
      {
        id: "faq1",
        question: "Apakah perkhidmatan yang NETSA tawarkan?",
        answer:
          "Kami pakar dalam tiga bidang utama: pembangunan web (React, Next.js, TypeScript), reka bentuk grafik (identiti jenama, UI kit, collateral digital), dan percetakan digital (large format, pembungkusan, siri cetakan).",
      },
      {
        id: "faq2",
        question: "Berapa lama tempoh projek biasa?",
        answer:
          "Tempoh projek bergantung pada kerumitan. Laman web ringkas mengambil masa 2–4 minggu, manakala sistem perniagaan penuh mungkin mengambil masa 1–3 bulan. Kami akan berikan jadual terperinci semasa konsultasi awal.",
      },
      {
        id: "faq3",
        question: "Adakah anda menerima klien di luar Sabah?",
        answer:
          "Sudah tentu! Walaupun kami berpangkalan di Kota Kinabalu, Sabah, kami bekerja dengan klien di seluruh Malaysia dan antarabangsa. Semua komunikasi dan kerjasama boleh dilakukan secara dalam talian.",
      },
      {
        id: "faq4",
        question: "Bagaimana proses untuk memulakan projek?",
        answer:
          "Hubungi kami melalui borang hubungi atau WhatsApp. Kami akan jadualkan konsultasi percuma untuk membincangkan keperluan anda, kemudian berikan proposal dengan skop, jadual, dan harga.",
      },
      {
        id: "faq5",
        question:
          "Adakah anda menyediakan penyelenggaraan dan sokongan berterusan?",
        answer:
          "Ya, kami menawarkan pakej penyelenggaraan untuk semua projek web kami. Ini termasuk kemaskini keselamatan, pembaikan pepijat, kemaskini kandungan, dan pengoptimuman prestasi.",
      },
    ],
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
    companyDescription:
      "Agensi digital premium berpangkalan di Kota Kinabalu, Sabah — menyediakan pembangunan web, reka bentuk grafik & penyelesaian percetakan digital.",
    quickLinksTitle: "Pautan pantas",
    servicesTitle: "Perkhidmatan",
    contactTitle: "Hubungi",
  },
  social: {
    label: "Ikuti kami",
    links: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/allan-andan",
      },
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
    contact: {
      title: "Hubungi",
      description: "Hubungi NETSA Digital Agency. Kami sedia membantu.",
    },
  },
};
