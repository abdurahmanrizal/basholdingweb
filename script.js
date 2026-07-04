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
const carouselSlides = document.querySelectorAll("[data-carousel-slide]");
const carouselDots = document.querySelectorAll("[data-carousel-dot]");
let contactData = null;
let currentLanguage = localStorage.getItem("preferredLanguage") || "id";
let activeCarouselIndex = 0;
let carouselTimer = null;

const translations = {
  id: {
    pageTitle: "PT BAS (Barokah Anak Sultan) | Professional Business with Islamic Values",
    metaDescription:
      "PT BAS (Barokah Anak Sultan) adalah perusahaan profesional di bawah naungan YBWSA yang mengintegrasikan unit usaha boarding house, daycare, laundry, civil engineering, trading, F&B, outsourcing, mobitron, dan advertising.",
    skipLink: "Lewati ke konten utama",
    navAria: "Navigasi utama",
    menuButton: "Buka menu",
    menuClose: "Tutup menu",
    navAbout: "Tentang",
    navPortfolio: "Portofolio",
    navGroup: "Grup",
    navStrategy: "Visi & Misi",
    navContact: "Kontak",
    heroEyebrow: "Professional Business with Islamic Values",
    heroTitle: "Building Business, Creating Barokah.",
    heroLead:
      "PT BAS (Barokah Anak Sultan) mengintegrasikan berbagai lini usaha profesional di bawah naungan Yayasan Badan Wakaf Sultan Agung untuk menciptakan manfaat berkelanjutan bagi masyarakat, pendidikan, pemerintah, dan sektor industri.",
    heroPrimary: "Lihat Portofolio",
    heroSecondary: "Unit Perusahaan",
    enterpriseValue: "Berdiri Sejak",
    enterpriseCaption: "Di bawah naungan Yayasan Badan Wakaf Sultan Agung",
    strategicSectors: "Sektor Strategis",
    metricCompanies: "Unit usaha aktif",
    metricSectors: "Tahun pendirian",
    metricExperience: "Pengalaman kolektif",
    metricNetwork: "Jejaring operasional",
    homeFoundation: "Naungan kelembagaan",
    homeOverviewEyebrow: "Holding Perusahaan",
    homeOverviewTitle: "Satu ekosistem usaha untuk layanan yang lebih terintegrasi.",
    homeOverviewBody:
      "PT BAS hadir sebagai mitra profesional yang menghubungkan tata kelola, layanan operasional, dan unit usaha produktif dalam satu arah pertumbuhan yang berkelanjutan.",
    homeCardAboutTitle: "Profil Perusahaan",
    homeCardAboutBody: "Kenali dasar pendirian, komitmen, dan nilai profesional PT BAS.",
    homeCardUnitsTitle: "Unit Usaha",
    homeCardUnitsBody:
      "Lihat unit usaha boarding house, civil engineering, trading, F&B, outsourcing, dan advertising.",
    homeCardPartnerTitle: "Kemitraan Strategis",
    homeCardPartnerBody:
      "Diskusikan peluang kerja sama dengan tim PT BAS secara langsung.",
    aboutEyebrow: "Tentang kami",
    aboutTitle: "Perusahaan profesional yang mengintegrasikan berbagai lini usaha produktif.",
    aboutBodyOne:
      "PT BAS (Barokah Anak Sultan) merupakan perusahaan yang didirikan pada tahun 2026 dan berada di bawah naungan Yayasan Badan Wakaf Sultan Agung (YBWSA). PT BAS hadir untuk mendukung pertumbuhan ekonomi berkelanjutan, memberikan pelayanan terbaik, serta menciptakan nilai manfaat bagi masyarakat, dunia pendidikan, pemerintah, dan sektor industri.",
    aboutBodyTwo:
      "Berlandaskan nilai amanah, profesional, inovatif, dan berorientasi pada kebermanfaatan, PT BAS berkomitmen menjadi perusahaan yang mampu memberikan solusi terpadu melalui berbagai unit usaha yang saling terintegrasi.",
    portfolioEyebrow: "Portofolio",
    portfolioTitle: "Fokus pada sektor usaha yang produktif, relevan, dan berdampak luas.",
    portfolioBoardingTitle: "Residential & Student Housing",
    portfolioBoardingBody:
      "Hunian boarding house yang nyaman, aman, dan mendukung aktivitas belajar mahasiswa maupun siswa.",
    portfolioDaycareTitle: "Layanan Keluarga & Rumah Tangga",
    portfolioDaycareBody:
      "Layanan penitipan anak profesional dan laundry berkualitas untuk kebutuhan keluarga modern.",
    portfolioCivilTitle: "Civil Engineering & Infrastructure",
    portfolioCivilBody:
      "Konstruksi, perencanaan, pengawasan, renovasi, dan pembangunan infrastruktur.",
    portfolioTradingTitle: "Procurement & Facility Support",
    portfolioTradingBody:
      "Pengadaan barang dan jasa, maintenance AC, electrical, mechanical, general supplier, dan kebutuhan operasional.",
    portfolioFnbTitle: "Institutional Food & Beverage",
    portfolioFnbBody:
      "Catering, coffee shop, kantin, snack box, dan exclusive lunch box untuk institusi maupun korporasi.",
    portfolioOutsourcingTitle: "Workforce & Operational Services",
    portfolioOutsourcingBody:
      "Tenaga kerja profesional untuk cleaning service, office support, taman, security, parking management, dan pendukung operasional.",
    portfolioMobitronTitle: "Mobile Digital Advertising",
    portfolioMobitronBody:
      "Media promosi digital bergerak dengan jangkauan luas, modern, dan efektif.",
    portfolioAdvertisingTitle: "Advertising & Brand Activation",
    portfolioAdvertisingBody:
      "Branding, digital marketing, media promosi, desain kreatif, event branding, dan pengelolaan media komunikasi.",
    portfolioCta: "Lihat daftar unit perusahaan",
    subsidiariesEyebrow: "Unit perusahaan",
    subsidiariesTitle:
      "Unit usaha PT BAS yang saling terintegrasi untuk memberi solusi bisnis berkualitas.",
    focusLabel: "Fokus",
    scopeLabel: "Cakupan",
    unitBoardingBadge: "Boarding House",
    unitBoardingTitle: "Boarding House",
    unitBoardingBody:
      "Hunian untuk mahasiswa dan siswa dengan fasilitas yang nyaman, aman, dan mendukung kegiatan belajar.",
    unitDaycareBadge: "Daycare & Laundry",
    unitDaycareTitle: "Daycare & Laundry",
    unitDaycareBody:
      "Layanan penitipan anak profesional serta jasa laundry berkualitas untuk kebutuhan harian.",
    unitCivilBadge: "Civil Engineering",
    unitCivilTitle: "Civil Engineering",
    unitCivilBody:
      "Jasa konstruksi, perencanaan, pengawasan, renovasi, hingga pembangunan infrastruktur.",
    unitTradingBadge: "Trading",
    unitTradingTitle: "Trading",
    unitTradingBody:
      "Pengadaan barang dan jasa, maintenance service AC, electrical, mechanical, general supplier, serta kebutuhan operasional perusahaan.",
    unitTradingFocus: "Perdagangan umum",
    unitCivilFocus: "Konstruksi",
    unitFnbBadge: "Food & Beverage",
    unitFnbTitle: "Food & Beverage",
    unitFnbBody:
      "Catering, coffee shop, kantin, snack box, hingga exclusive lunch box untuk kebutuhan institusi maupun korporasi.",
    unitCateringBadge: "Catering",
    unitCateringTitle: "Catering",
    unitCateringBody:
      "Unit layanan katering untuk kebutuhan acara, kantor, komunitas, dan operasional harian.",
    unitCateringFocus: "Meal service",
    unitBoardingFocus: "Hunian sewa",
    unitOutsourcingBadge: "Outsourcing",
    unitOutsourcingTitle: "Outsourcing Services",
    unitOutsourcingBody:
      "Tenaga kerja profesional seperti cleaning service, office boy/girl, petugas taman, security, parking management, dan pendukung operasional lainnya.",
    unitMobitronBadge: "Mobitron",
    unitMobitronTitle: "Mobitron",
    unitMobitronBody:
      "Media promosi digital bergerak yang memberikan solusi advertising modern dengan jangkauan luas dan efektif.",
    unitAdvertisingBadge: "Advertising",
    unitAdvertisingTitle: "Advertising",
    unitAdvertisingBody:
      "Branding, digital marketing, media promosi, desain kreatif, event branding, hingga pengelolaan media komunikasi perusahaan.",
    unitAdvertisingFocus: "Brand campaign",
    scopeNational: "Nasional",
    scopeProject: "Proyek",
    scopeRetail: "Retail",
    scopeEvent: "Acara & kantor",
    scopeProperty: "Properti",
    scopeMarketing: "Marketing",
    partnershipCta: "Ajukan peluang kemitraan",
    strategyEyebrow: "Visi, Misi & Nilai",
    strategyTitle: "Professional Business with Islamic Values.",
    visionBody:
      "Menjadi perusahaan nasional yang profesional, inovatif, dan terpercaya dalam mengembangkan berbagai unit usaha, serta menjadi pilar penguatan ekonomi di bawah naungan Yayasan Badan Wakaf Sultan Agung yang memberikan manfaat bagi umat, bangsa, dan negara.",
    missionOne:
      "Menyelenggarakan unit usaha profesional dengan mengutamakan kualitas layanan, integritas, dan kepuasan pelanggan.",
    missionTwo:
      "Mengembangkan bisnis inovatif, adaptif, dan berkelanjutan sesuai kebutuhan masyarakat dan teknologi.",
    missionThree:
      "Menyediakan produk dan jasa berkualitas pada bidang konstruksi, perdagangan, outsourcing, F&B, media promosi, dan layanan pendukung.",
    missionFour: "Membangun SDM unggul, kompeten, berintegritas, dan berakhlak Islami.",
    missionFive:
      "Menerapkan tata kelola perusahaan yang profesional, transparan, akuntabel, dan berorientasi pada Good Corporate Governance.",
    missionSix:
      "Menjalin kemitraan strategis dengan pemerintah, pendidikan, dunia usaha, dan berbagai institusi.",
    missionSeven:
      "Mendukung kemandirian ekonomi di lingkungan Yayasan Badan Wakaf Sultan Agung.",
    missionEight:
      "Berkontribusi dalam penciptaan lapangan kerja, kesejahteraan masyarakat, dan pembangunan ekonomi nasional.",
    valueBarokahTitle: "B - Barokah",
    valueBarokahBody: "Menjalankan setiap usaha dengan niat ibadah, keberkahan, dan tanggung jawab.",
    valueAmanahTitle: "A - Amanah",
    valueAmanahBody:
      "Menjunjung tinggi kepercayaan, kejujuran, dan profesionalisme dalam setiap layanan.",
    valueSinergiTitle: "S - Sinergi",
    valueSinergiBody:
      "Membangun kolaborasi yang kuat untuk menciptakan pertumbuhan bersama dan pelayanan terbaik.",
    tagline: '"Building Business, Creating Barokah."',
    contactEyebrow: "Mari terhubung",
    contactTitle: "Siap membahas peluang kemitraan berikutnya?",
    contactBody:
      "Hubungi tim PT BAS untuk kemitraan strategis, layanan unit usaha, atau peluang pengembangan bisnis yang berkelanjutan.",
    whatsappAria: "Hubungi PT BAS melalui WhatsApp",
    whatsappTooltip: "Chat WhatsApp",
    whatsappText:
      "Halo PT BAS, saya ingin berdiskusi tentang peluang kemitraan.",
    footerDescription:
      "PT BAS mengembangkan unit usaha profesional berlandaskan amanah, sinergi, dan kebermanfaatan.",
    footerOffice: "Kantor pusat",
    footerAddress:
      "JALAN RAYA KALIGAWE KM 4, Kota Semarang, Jawa Tengah, Indonesia",
    footerSocial: "Media sosial",
    footerRights: "© 2026 PT BAS (Barokah Anak Sultan). All rights reserved.",
    backToTop: "Kembali ke atas",
  },
  en: {
    pageTitle: "PT BAS (Barokah Anak Sultan) | Professional Business with Islamic Values",
    metaDescription:
      "PT BAS (Barokah Anak Sultan) is a professional company under YBWSA that integrates boarding house, daycare, laundry, civil engineering, trading, F&B, outsourcing, mobitron, and advertising business units.",
    skipLink: "Skip to main content",
    navAria: "Main navigation",
    menuButton: "Open menu",
    menuClose: "Close menu",
    navAbout: "About",
    navPortfolio: "Portfolio",
    navGroup: "Group",
    navStrategy: "Vision & Mission",
    navContact: "Contact",
    heroEyebrow: "Professional Business with Islamic Values",
    heroTitle: "Building Business, Creating Barokah.",
    heroLead:
      "PT BAS (Barokah Anak Sultan) integrates professional business lines under Yayasan Badan Wakaf Sultan Agung to create sustainable value for communities, education, government, and industry.",
    heroPrimary: "View Portfolio",
    heroSecondary: "Business Units",
    enterpriseValue: "Founded In",
    enterpriseCaption: "Under Yayasan Badan Wakaf Sultan Agung",
    strategicSectors: "Strategic Sectors",
    metricCompanies: "Active business units",
    metricSectors: "Year established",
    metricExperience: "Collective experience",
    metricNetwork: "Operational network",
    homeFoundation: "Institutional foundation",
    homeOverviewEyebrow: "Corporate Holding",
    homeOverviewTitle: "One business ecosystem for more integrated services.",
    homeOverviewBody:
      "PT BAS serves as a professional partner connecting governance, operational services, and productive business units in one sustainable growth direction.",
    homeCardAboutTitle: "Company Profile",
    homeCardAboutBody: "Explore PT BAS founding basis, commitment, and professional values.",
    homeCardUnitsTitle: "Business Units",
    homeCardUnitsBody:
      "See boarding house, civil engineering, trading, F&B, outsourcing, and advertising units.",
    homeCardPartnerTitle: "Strategic Partnership",
    homeCardPartnerBody:
      "Discuss collaboration opportunities directly with the PT BAS team.",
    aboutEyebrow: "About us",
    aboutTitle: "A professional company integrating productive business lines.",
    aboutBodyOne:
      "PT BAS (Barokah Anak Sultan) was established in 2026 under Yayasan Badan Wakaf Sultan Agung (YBWSA). PT BAS supports sustainable economic growth, delivers excellent service, and creates value for communities, education, government, and industry.",
    aboutBodyTwo:
      "Guided by trustworthiness, professionalism, innovation, and meaningful impact, PT BAS is committed to delivering integrated solutions through mutually connected business units.",
    portfolioEyebrow: "Portfolio",
    portfolioTitle: "Focused on productive, relevant, and broadly impactful business sectors.",
    portfolioBoardingTitle: "Residential & Student Housing",
    portfolioBoardingBody:
      "Comfortable and safe boarding houses that support learning activities for university and school students.",
    portfolioDaycareTitle: "Family & Household Services",
    portfolioDaycareBody:
      "Professional childcare and quality laundry services for modern family needs.",
    portfolioCivilTitle: "Civil Engineering & Infrastructure",
    portfolioCivilBody:
      "Construction, planning, supervision, renovation, and infrastructure development.",
    portfolioTradingTitle: "Procurement & Facility Support",
    portfolioTradingBody:
      "Goods and services procurement, AC maintenance, electrical, mechanical, general supplier, and operational support.",
    portfolioFnbTitle: "Institutional Food & Beverage",
    portfolioFnbBody:
      "Catering, coffee shop, canteen, snack box, and exclusive lunch box services for institutions and corporations.",
    portfolioOutsourcingTitle: "Workforce & Operational Services",
    portfolioOutsourcingBody:
      "Professional workforce services for cleaning, office support, landscaping, security, parking management, and operations.",
    portfolioMobitronTitle: "Mobile Digital Advertising",
    portfolioMobitronBody:
      "Mobile digital promotional media with broad, modern, and effective reach.",
    portfolioAdvertisingTitle: "Advertising & Brand Activation",
    portfolioAdvertisingBody:
      "Branding, digital marketing, promotional media, creative design, event branding, and corporate communication management.",
    portfolioCta: "View business units",
    subsidiariesEyebrow: "Business units",
    subsidiariesTitle:
      "PT BAS business units are integrated to deliver quality business solutions.",
    focusLabel: "Focus",
    scopeLabel: "Scope",
    unitBoardingBadge: "Boarding House",
    unitBoardingTitle: "Boarding House",
    unitBoardingBody:
      "Housing for university and school students with comfortable, safe facilities that support learning activities.",
    unitDaycareBadge: "Daycare & Laundry",
    unitDaycareTitle: "Daycare & Laundry",
    unitDaycareBody:
      "Professional childcare and quality laundry services for daily needs.",
    unitCivilBadge: "Civil Engineering",
    unitCivilTitle: "Civil Engineering",
    unitCivilBody:
      "Construction, planning, supervision, renovation, and infrastructure development services.",
    unitTradingBadge: "Trading",
    unitTradingTitle: "Trading",
    unitTradingBody:
      "Goods and services procurement, AC maintenance service, electrical, mechanical, general supplier, and company operational needs.",
    unitTradingFocus: "General trading",
    unitCivilFocus: "Construction",
    unitFnbBadge: "Food & Beverage",
    unitFnbTitle: "Food & Beverage",
    unitFnbBody:
      "Catering, coffee shop, canteen, snack box, and exclusive lunch box services for institutions and corporations.",
    unitCateringBadge: "Catering",
    unitCateringTitle: "Catering",
    unitCateringBody:
      "A catering service unit for events, offices, communities, and daily operational needs.",
    unitCateringFocus: "Meal service",
    unitBoardingFocus: "Rental housing",
    unitOutsourcingBadge: "Outsourcing",
    unitOutsourcingTitle: "Outsourcing Services",
    unitOutsourcingBody:
      "Professional workforce such as cleaning service, office boy/girl, gardeners, security, parking management, and other operational support.",
    unitMobitronBadge: "Mobitron",
    unitMobitronTitle: "Mobitron",
    unitMobitronBody:
      "Mobile digital promotional media delivering modern advertising solutions with broad and effective reach.",
    unitAdvertisingBadge: "Advertising",
    unitAdvertisingTitle: "Advertising",
    unitAdvertisingBody:
      "Branding, digital marketing, promotional media, creative design, event branding, and corporate communication management.",
    unitAdvertisingFocus: "Brand campaign",
    scopeNational: "National",
    scopeProject: "Projects",
    scopeRetail: "Retail",
    scopeEvent: "Events & offices",
    scopeProperty: "Property",
    scopeMarketing: "Marketing",
    partnershipCta: "Submit partnership opportunity",
    strategyEyebrow: "Vision, Mission & Values",
    strategyTitle: "Professional Business with Islamic Values.",
    visionBody:
      "To become a professional, innovative, and trusted national company in developing various business units, and to become a pillar of economic strengthening under Yayasan Badan Wakaf Sultan Agung that benefits the community, nation, and country.",
    missionOne:
      "Operate professional business units by prioritizing service quality, integrity, and customer satisfaction.",
    missionTwo:
      "Develop innovative, adaptive, and sustainable businesses aligned with community needs and technological progress.",
    missionThree:
      "Provide high-quality products and services in construction, trading, outsourcing, food and beverage, promotional media, and supporting services.",
    missionFour:
      "Build excellent, competent, trustworthy human resources with Islamic character.",
    missionFive:
      "Apply professional, transparent, accountable corporate governance oriented toward Good Corporate Governance.",
    missionSix:
      "Build strategic partnerships with government, education, business, and institutions to create mutually beneficial synergy.",
    missionSeven:
      "Support economic independence within Yayasan Badan Wakaf Sultan Agung through productive and sustainable business units.",
    missionEight:
      "Contribute to job creation, community welfare, and national economic development.",
    valueBarokahTitle: "B - Barokah",
    valueBarokahBody:
      "Running every business with worshipful intention, blessing, and responsibility.",
    valueAmanahTitle: "A - Amanah",
    valueAmanahBody:
      "Upholding trust, honesty, and professionalism in every service.",
    valueSinergiTitle: "S - Synergy",
    valueSinergiBody:
      "Building strong collaboration to create shared growth and excellent service.",
    tagline: '"Building Business, Creating Barokah."',
    contactEyebrow: "Let’s connect",
    contactTitle: "Ready to discuss the next partnership opportunity?",
    contactBody:
      "Contact the PT BAS team for strategic partnerships, business unit services, or sustainable business development opportunities.",
    whatsappAria: "Contact PT BAS via WhatsApp",
    whatsappTooltip: "Chat WhatsApp",
    whatsappText:
      "Hello PT BAS, I would like to discuss a partnership opportunity.",
    footerDescription:
      "PT BAS develops professional business units based on trust, synergy, and meaningful impact.",
    footerOffice: "Head office",
    footerAddress:
      "JALAN RAYA KALIGAWE KM 4, Semarang City, Central Java, Indonesia",
    footerSocial: "Social media",
    footerRights: "© 2026 PT BAS (Barokah Anak Sultan). All rights reserved.",
    backToTop: "Back to top",
  },
};

const fallbackContactData = {
  company: "PT BAS (Barokah Anak Sultan)",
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

function setCarouselSlide(index) {
  if (!carouselSlides.length) {
    return;
  }

  activeCarouselIndex = (index + carouselSlides.length) % carouselSlides.length;

  carouselSlides.forEach((slide, slideIndex) => {
    const isActive = slideIndex === activeCarouselIndex;
    slide.classList.toggle("opacity-100", isActive);
    slide.classList.toggle("opacity-0", !isActive);
  });

  carouselDots.forEach((dot, dotIndex) => {
    const isActive = dotIndex === activeCarouselIndex;
    const indicator = dot.querySelector("[data-carousel-dot-indicator]");
    indicator?.classList.toggle("w-8", isActive);
    indicator?.classList.toggle("w-2.5", !isActive);
    indicator?.classList.toggle("bg-white", isActive);
    indicator?.classList.toggle("bg-white/50", !isActive);
  });
}

function startCarousel() {
  if (carouselSlides.length <= 1) {
    return;
  }

  window.clearInterval(carouselTimer);
  carouselTimer = window.setInterval(() => {
    setCarouselSlide(activeCarouselIndex + 1);
  }, 5200);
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
  document.body.classList.toggle("overflow-hidden", isOpen && window.innerWidth < 1024);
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
  if (window.innerWidth >= 1024) {
    setMenuOpen(false);
  }
});

languageButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setLanguage(button.dataset.langOption);
  });
});

carouselDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    setCarouselSlide(index);
    startCarousel();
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
setCarouselSlide(0);
startCarousel();

setLanguage(currentLanguage);
loadContactData();
