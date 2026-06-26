const toggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const burgerLines = document.querySelectorAll(".burger-line");
const languageButtons = document.querySelectorAll("[data-lang-option]");
const backToTopButton = document.querySelector("[data-back-to-top]");
const heroSection = document.querySelector("[data-hero-section]");
const contactAddress = document.querySelector("[data-contact-address]");
const contactEmailLinks = document.querySelectorAll("[data-contact-email]");
const contactPhone = document.querySelector("[data-contact-phone]");
const contactWhatsapp = document.querySelector("[data-contact-whatsapp]");
const contactSocials = document.querySelector("[data-contact-socials]");
let contactData = null;
let currentLanguage = localStorage.getItem("preferredLanguage") || "id";

const translations = {
  id: {
    pageTitle: "BAS Holding Capital Group | Holding Company & Strategic Investment",
    metaDescription:
      "BAS Holding Capital Group adalah holding company modern yang membangun portofolio bisnis berkelanjutan di berbagai sektor strategis.",
    skipLink: "Lewati ke konten utama",
    navAria: "Navigasi utama",
    menuButton: "Buka menu",
    menuClose: "Tutup menu",
    navAbout: "Tentang",
    navPortfolio: "Portofolio",
    navGroup: "Grup",
    navStrategy: "Strategi",
    navContact: "Kontak",
    heroEyebrow: "Holding company lintas sektor",
    heroTitle: "Membangun nilai jangka panjang untuk bisnis yang siap bertumbuh.",
    heroLead:
      "BAS Holding Capital Group mengelola, memperkuat, dan menghubungkan perusahaan portofolio dengan tata kelola modern, modal strategis, dan eksekusi yang terukur.",
    heroPrimary: "Lihat Portofolio",
    heroSecondary: "Unit Perusahaan",
    enterpriseValue: "Enterprise Value",
    enterpriseCaption: "Rata-rata pertumbuhan nilai portofolio",
    strategicSectors: "Sektor Strategis",
    metricCompanies: "Unit usaha aktif",
    metricSectors: "Sektor operasional",
    metricExperience: "Pengalaman kolektif",
    metricNetwork: "Jejaring operasional",
    aboutEyebrow: "Tentang kami",
    aboutTitle: "Partner pertumbuhan yang aktif, disiplin, dan berorientasi masa depan.",
    aboutBodyOne:
      "Kami percaya holding company yang baik bukan hanya menyediakan modal, tetapi menyatukan visi, tata kelola, talenta, dan akses pasar. Setiap keputusan portofolio dirancang untuk menciptakan bisnis yang lebih tangguh dan relevan.",
    aboutBodyTwo:
      "Pendekatan kami memadukan analisis investasi, keunggulan operasional, dan eksekusi transformasi agar perusahaan dalam ekosistem kami dapat bertumbuh secara sehat.",
    portfolioEyebrow: "Portofolio",
    portfolioTitle: "Fokus pada sektor operasional yang dekat dengan kebutuhan pasar harian.",
    portfolioTradingTitle: "Perdagangan & Distribusi",
    portfolioTradingBody:
      "Penguatan rantai pasok, pengadaan barang, dan distribusi komersial untuk berbagai kebutuhan bisnis.",
    portfolioCivilTitle: "Konstruksi & Infrastruktur Sipil",
    portfolioCivilBody:
      "Pelaksanaan pekerjaan sipil, renovasi, pemeliharaan aset, dan pengembangan fasilitas pendukung.",
    portfolioFnbTitle: "Food & Beverage",
    portfolioFnbBody:
      "Pengembangan produk, outlet, dan pengalaman kuliner yang relevan untuk pasar konsumen.",
    portfolioCateringTitle: "Katering Korporat & Event",
    portfolioCateringBody:
      "Penyediaan layanan makanan terkelola untuk perusahaan, acara, komunitas, dan kebutuhan operasional.",
    portfolioBoardingTitle: "Properti Hunian Sewa",
    portfolioBoardingBody:
      "Pengelolaan aset hunian sewa yang mengutamakan kenyamanan, keamanan, dan kualitas layanan penghuni.",
    portfolioDaycareTitle: "Layanan Keluarga & Rumah Tangga",
    portfolioDaycareBody:
      "Layanan pendukung kebutuhan keluarga modern, termasuk perawatan anak dan laundry harian.",
    portfolioAdvertisingTitle: "Advertising & Brand Activation",
    portfolioAdvertisingBody:
      "Solusi komunikasi pemasaran, media promosi, kampanye brand, dan aktivasi bisnis.",
    portfolioCta: "Lihat daftar unit perusahaan",
    subsidiariesEyebrow: "Unit perusahaan",
    subsidiariesTitle:
      "Beberapa unit perusahaan yang saling memperkuat di bawah BAS Holding Capital.",
    focusLabel: "Fokus",
    scopeLabel: "Cakupan",
    unitTradingBadge: "Trading",
    unitTradingTitle: "Trading",
    unitTradingBody:
      "Unit perdagangan yang mendukung distribusi produk, pengadaan barang, dan kebutuhan komersial lintas sektor.",
    unitTradingFocus: "Perdagangan umum",
    unitCivilBadge: "Sipil",
    unitCivilTitle: "Sipil",
    unitCivilBody:
      "Unit pekerjaan sipil untuk konstruksi, renovasi, pengembangan bangunan, dan pemeliharaan aset.",
    unitCivilFocus: "Konstruksi",
    unitFnbBody:
      "Unit makanan dan minuman yang mengembangkan produk, outlet, dan pengalaman konsumsi harian.",
    unitCateringBadge: "Catering",
    unitCateringTitle: "Catering",
    unitCateringBody:
      "Unit layanan katering untuk kebutuhan acara, kantor, komunitas, dan operasional harian.",
    unitCateringFocus: "Meal service",
    unitBoardingBadge: "Boarding House",
    unitBoardingTitle: "Boarding House",
    unitBoardingBody:
      "Unit hunian sewa yang mengelola boarding house dengan standar kenyamanan, keamanan, dan layanan penghuni.",
    unitBoardingFocus: "Hunian sewa",
    unitDaycareBadge: "Daycare & Laundry",
    unitDaycareTitle: "Daycare & Laundry",
    unitDaycareBody:
      "Unit layanan keluarga dan rumah tangga yang menggabungkan daycare serta laundry untuk kebutuhan harian.",
    unitAdvertisingBadge: "Advertising",
    unitAdvertisingTitle: "Advertising",
    unitAdvertisingBody:
      "Unit komunikasi pemasaran untuk kebutuhan branding, kampanye, media promosi, dan aktivasi bisnis.",
    unitAdvertisingFocus: "Brand campaign",
    scopeNational: "Nasional",
    scopeProject: "Proyek",
    scopeRetail: "Retail",
    scopeEvent: "Acara & kantor",
    scopeProperty: "Properti",
    scopeMarketing: "Marketing",
    partnershipCta: "Ajukan peluang kemitraan",
    strategyEyebrow: "Strategi",
    strategyTitle: "Cara kami menciptakan nilai.",
    strategyOneTitle: "Investasi selektif",
    strategyOneBody: "Memilih bisnis dengan fundamental sehat, pasar jelas, dan peluang scale-up.",
    strategyTwoTitle: "Transformasi operasional",
    strategyTwoBody:
      "Menguatkan proses, struktur biaya, sistem data, dan kualitas kepemimpinan.",
    strategyThreeTitle: "Sinergi ekosistem",
    strategyThreeBody:
      "Menghubungkan perusahaan portofolio agar saling membuka akses pasar dan sumber daya.",
    contactEyebrow: "Mari terhubung",
    contactTitle: "Siap membahas peluang kemitraan berikutnya?",
    contactBody:
      "Hubungi tim kami untuk investasi strategis, kemitraan portofolio, atau peluang pengembangan bisnis.",
    whatsappAria: "Hubungi BAS Holding Capital Group melalui WhatsApp",
    whatsappTooltip: "Chat WhatsApp",
    whatsappText:
      "Halo BAS Holding Capital Group, saya ingin berdiskusi tentang peluang kemitraan.",
    footerDescription:
      "Holding company modern yang membangun nilai jangka panjang melalui portofolio bisnis strategis.",
    footerOffice: "Kantor pusat",
    footerAddress:
      "JALAN RAYA KALIGAWE KM 4, Kota Semarang, Jawa Tengah, Indonesia",
    footerSocial: "Media sosial",
    footerRights: "© 2026 BAS Holding Capital Group. All rights reserved.",
    backToTop: "Kembali ke atas",
  },
  en: {
    pageTitle: "BAS Holding Capital Group | Holding Company & Strategic Investment",
    metaDescription:
      "BAS Holding Capital Capital Group is a modern holding company building sustainable business portfolios across strategic sectors.",
    skipLink: "Skip to main content",
    navAria: "Main navigation",
    menuButton: "Open menu",
    menuClose: "Close menu",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navGroup: "Group",
    navStrategy: "Strategy",
    navContact: "Contact",
    heroEyebrow: "Multi-sector holding company",
    heroTitle: "Building long-term value for businesses ready to grow.",
    heroLead:
      "BAS Holding Capital Group manages, strengthens, and connects portfolio companies through modern governance, strategic capital, and measured execution.",
    heroPrimary: "View Portfolio",
    heroSecondary: "Business Units",
    enterpriseValue: "Enterprise Value",
    enterpriseCaption: "Average portfolio value growth",
    strategicSectors: "Strategic Sectors",
    metricCompanies: "Active business units",
    metricSectors: "Operational sectors",
    metricExperience: "Collective experience",
    metricNetwork: "Operational network",
    aboutEyebrow: "About us",
    aboutTitle: "An active, disciplined, and future-oriented growth partner.",
    aboutBodyOne:
      "We believe a strong holding company provides more than capital. It aligns vision, governance, talent, and market access. Every portfolio decision is designed to create more resilient and relevant businesses.",
    aboutBodyTwo:
      "Our approach combines investment analysis, operational excellence, and transformation execution so companies in our ecosystem can grow sustainably.",
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Focused on operational sectors close to everyday market needs.",
    portfolioTradingTitle: "Trading & Distribution",
    portfolioTradingBody:
      "Strengthening supply chains, procurement, and commercial distribution for diverse business needs.",
    portfolioCivilTitle: "Civil Construction & Infrastructure",
    portfolioCivilBody:
      "Civil works, renovation, asset maintenance, and development of supporting facilities.",
    portfolioFnbTitle: "Food & Beverage",
    portfolioFnbBody:
      "Development of products, outlets, and culinary experiences relevant to consumer markets.",
    portfolioCateringTitle: "Corporate & Event Catering",
    portfolioCateringBody:
      "Managed food services for companies, events, communities, and operational needs.",
    portfolioBoardingTitle: "Rental Residential Property",
    portfolioBoardingBody:
      "Rental housing asset management focused on comfort, safety, and resident service quality.",
    portfolioDaycareTitle: "Family & Household Services",
    portfolioDaycareBody:
      "Support services for modern family needs, including childcare and daily laundry.",
    portfolioAdvertisingTitle: "Advertising & Brand Activation",
    portfolioAdvertisingBody:
      "Marketing communications, promotional media, brand campaigns, and business activation.",
    portfolioCta: "View business units",
    subsidiariesEyebrow: "Business units",
    subsidiariesTitle:
      "Several business units strengthening one another under BAS Holding Capital.",
    focusLabel: "Focus",
    scopeLabel: "Scope",
    unitTradingBadge: "Trading",
    unitTradingTitle: "Trading",
    unitTradingBody:
      "A trading unit supporting product distribution, procurement, and cross-sector commercial needs.",
    unitTradingFocus: "General trading",
    unitCivilBadge: "Civil",
    unitCivilTitle: "Civil",
    unitCivilBody:
      "A civil works unit for construction, renovation, building development, and asset maintenance.",
    unitCivilFocus: "Construction",
    unitFnbBody:
      "A food and beverage unit developing products, outlets, and daily consumption experiences.",
    unitCateringBadge: "Catering",
    unitCateringTitle: "Catering",
    unitCateringBody:
      "A catering service unit for events, offices, communities, and daily operational needs.",
    unitCateringFocus: "Meal service",
    unitBoardingBadge: "Boarding House",
    unitBoardingTitle: "Boarding House",
    unitBoardingBody:
      "A rental housing unit managing boarding houses with comfort, safety, and resident service standards.",
    unitBoardingFocus: "Rental housing",
    unitDaycareBadge: "Daycare & Laundry",
    unitDaycareTitle: "Daycare & Laundry",
    unitDaycareBody:
      "A family and household service unit combining daycare and laundry for daily needs.",
    unitAdvertisingBadge: "Advertising",
    unitAdvertisingTitle: "Advertising",
    unitAdvertisingBody:
      "A marketing communications unit for branding, campaigns, promotional media, and business activation.",
    unitAdvertisingFocus: "Brand campaign",
    scopeNational: "National",
    scopeProject: "Projects",
    scopeRetail: "Retail",
    scopeEvent: "Events & offices",
    scopeProperty: "Property",
    scopeMarketing: "Marketing",
    partnershipCta: "Submit partnership opportunity",
    strategyEyebrow: "Strategy",
    strategyTitle: "How we create value.",
    strategyOneTitle: "Selective investment",
    strategyOneBody:
      "Choosing businesses with sound fundamentals, clear markets, and scale-up opportunities.",
    strategyTwoTitle: "Operational transformation",
    strategyTwoBody:
      "Strengthening processes, cost structures, data systems, and leadership quality.",
    strategyThreeTitle: "Ecosystem synergy",
    strategyThreeBody:
      "Connecting portfolio companies so they can unlock market access and shared resources.",
    contactEyebrow: "Let’s connect",
    contactTitle: "Ready to discuss the next partnership opportunity?",
    contactBody:
      "Contact our team for strategic investment, portfolio partnerships, or business development opportunities.",
    whatsappAria: "Contact BAS Holding Capital Group via WhatsApp",
    whatsappTooltip: "Chat WhatsApp",
    whatsappText:
      "Hello BAS Holding Capital Group, I would like to discuss a partnership opportunity.",
    footerDescription:
      "A modern holding company building long-term value through strategic business portfolios.",
    footerOffice: "Head office",
    footerAddress:
      "JALAN RAYA KALIGAWE KM 4, Semarang City, Central Java, Indonesia",
    footerSocial: "Social media",
    footerRights: "© 2026 BAS Holding Capital Group. All rights reserved.",
    backToTop: "Back to top",
  },
};

const fallbackContactData = {
  company: "BAS Holding Capital Group",
  headOffice: {
    id: "JALAN RAYA KALIGAWE KM 4, Kota Semarang, Jawa Tengah, Indonesia",
    en: "JALAN RAYA KALIGAWE KM 4, Semarang City, Central Java, Indonesia",
  },
  email: "hello@bascapital.co",
  phone: {
    label: "+62 21 5011 2345",
    href: "+622150112345",
  },
  whatsapp: {
    label: "+62 812 3456 7890",
    number: "6281234567890",
  },
  socialMedia: [
    {
      platform: "linkedin",
      label: "LinkedIn",
      url: "https://www.linkedin.com/company/bas-holding-capital-group",
    },
    {
      platform: "instagram",
      label: "Instagram",
      url: "https://www.instagram.com/basholdingcapital",
    },
    {
      platform: "x",
      label: "X",
      url: "https://x.com/basholding",
    },
  ],
};

function setLanguage(language) {
  const selectedLanguage = translations[language] ? language : "id";
  const dictionary = translations[selectedLanguage];
  currentLanguage = selectedLanguage;

  document.documentElement.lang = selectedLanguage;
  document.title = dictionary.pageTitle;
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute("content", dictionary.metaDescription);

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    if (dictionary[key]) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    const key = element.dataset.i18nAriaLabel;
    if (dictionary[key]) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  renderContactData();

  languageButtons.forEach((button) => {
    const isActive = button.dataset.langOption === selectedLanguage;
    button.setAttribute("aria-pressed", String(isActive));
    button.classList.remove("bg-skybrand-900", "text-white", "text-skybrand-900", "text-[#657684]");
    button.classList.add(isActive ? "bg-skybrand-900" : "text-[#657684]");
    if (isActive) {
      button.classList.add("text-white");
    }
  });

  localStorage.setItem("preferredLanguage", selectedLanguage);
  setMenuOpen(false);
}

function getSocialIcon(platform) {
  const icons = {
    linkedin:
      '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.94 8.98H3.76V20h3.18V8.98ZM5.35 4a1.84 1.84 0 1 0 0 3.68A1.84 1.84 0 0 0 5.35 4Zm8.02 4.98h-3.04V20h3.18v-5.78c0-1.52.29-2.99 2.17-2.99 1.85 0 1.87 1.73 1.87 3.08V20h3.18v-6.42c0-3.15-.68-5.57-4.36-5.57-1.77 0-2.96.97-3.44 1.89h-.04V8.98Z" /></svg>',
    instagram:
      '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm8.7 2.25a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" /></svg>',
    x:
      '<svg class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.53 3h3.08l-6.72 7.68L21.8 21h-6.19l-4.85-6.34L5.21 21H2.12l7.19-8.22L1.72 3h6.35l4.38 5.79L17.53 3Zm-1.08 16.18h1.7L7.14 4.72H5.31l11.14 14.46Z" /></svg>',
  };

  return icons[platform] || icons.x;
}

function renderContactData() {
  const data = contactData || fallbackContactData;
  const dictionary = translations[currentLanguage];

  if (contactAddress) {
    contactAddress.textContent = data.headOffice?.[currentLanguage] || data.headOffice?.id || "";
  }

  contactEmailLinks.forEach((link) => {
    link.textContent = data.email;
    link.href = `mailto:${data.email}`;
  });

  if (contactPhone) {
    contactPhone.textContent = data.phone?.label || data.phone?.href || "";
    contactPhone.href = `tel:${data.phone?.href || ""}`;
  }

  if (contactWhatsapp) {
    const number = data.whatsapp?.number || fallbackContactData.whatsapp.number;
    contactWhatsapp.textContent = data.whatsapp?.label || number;
    contactWhatsapp.href = `https://wa.me/${number}?text=${encodeURIComponent(dictionary.whatsappText)}`;
  }

  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const number = data.whatsapp?.number || fallbackContactData.whatsapp.number;
    link.href = `https://wa.me/${number}?text=${encodeURIComponent(dictionary.whatsappText)}`;
  });

  if (contactSocials) {
    contactSocials.innerHTML = "";
    data.socialMedia?.forEach((item) => {
      const link = document.createElement("a");
      link.className =
        "grid h-11 w-11 place-items-center rounded-full border border-skybrand-600/15 bg-white text-skybrand-900 shadow-sm transition hover:-translate-y-0.5 hover:bg-skybrand-50";
      link.href = item.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `${item.label} ${data.company}`);
      link.innerHTML = getSocialIcon(item.platform);
      contactSocials.appendChild(link);
    });
  }
}

async function loadContactData() {
  try {
    const response = await fetch("data/contact.json");
    if (!response.ok) {
      throw new Error(`Unable to load contact data: ${response.status}`);
    }
    contactData = await response.json();
  } catch (error) {
    contactData = fallbackContactData;
  }

  renderContactData();
}

function setMenuOpen(isOpen) {
  navLinks?.classList.toggle("hidden", !isOpen);
  navLinks?.classList.toggle("flex", isOpen);
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute(
    "aria-label",
    translations[currentLanguage][isOpen ? "menuClose" : "menuButton"],
  );

  burgerLines[0]?.classList.toggle("translate-y-2", isOpen);
  burgerLines[0]?.classList.toggle("rotate-45", isOpen);
  burgerLines[1]?.classList.toggle("opacity-0", isOpen);
  burgerLines[2]?.classList.toggle("-translate-y-2", isOpen);
  burgerLines[2]?.classList.toggle("-rotate-45", isOpen);
}

toggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.contains("hidden");
  setMenuOpen(isOpen);
});

navLinks?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenuOpen(false);
  }
});

document.addEventListener("click", (event) => {
  const target = event.target;
  const clickedInsideMenu = navLinks?.contains(target);
  const clickedToggle = toggle?.contains(target);

  if (!clickedInsideMenu && !clickedToggle && !navLinks?.classList.contains("hidden")) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (window.innerWidth >= 768) {
    setMenuOpen(false);
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.langOption);
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

backToTopButton?.addEventListener("click", (event) => {
  event.preventDefault();
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

function updateBackToTopVisibility() {
  const heroBottom = heroSection?.getBoundingClientRect().bottom ?? 0;
  const shouldShow = heroBottom <= 80;

  backToTopButton?.classList.toggle("pointer-events-none", !shouldShow);
  backToTopButton?.classList.toggle("opacity-0", !shouldShow);
  backToTopButton?.classList.toggle("translate-y-3", !shouldShow);
  backToTopButton?.classList.toggle("opacity-100", shouldShow);
  backToTopButton?.classList.toggle("translate-y-0", shouldShow);
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
window.addEventListener("resize", updateBackToTopVisibility);
updateBackToTopVisibility();

setLanguage(currentLanguage);
loadContactData();
