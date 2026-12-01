export interface OfficeLocation {
  id: string;
  name: string;
  type: "Head Office" | "Branch Office";
  country: string;
  city: string;
  addressLines: string[];
  note?: string;
  isHeadquarters: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  category: "Study" | "Work & PR" | "Migrate" | "Visit" | "Business";
  shortDesc: string;
  fullDesc: string;
  features: string[];
  bestFor: string;
  iconName: string;
  image: string;
}

export interface DestinationItem {
  id: string;
  country: string;
  region: "Gulf" | "Europe" | "Asia" | "Oceania" | "North America";
  code: string;
  flagEmoji: string;
  popularVisas: string[];
  overview: string;
  requirements?: string[];
  processingTime?: string;
}

export interface RegionItem {
  id: "europe" | "gulf" | "asia" | "oceania";
  name: string;
  flag: string;
  pathways: string;
  image: string;
  description: string;
  countries: string[];
}

export interface ProcessStep {
  step: number;
  stepNumber: string;
  title: string;
  description: string;
  image: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  location?: string;
  review: string;
}

export interface PermitSample {
  id: string;
  title: string;
  country: string;
  permitType: string;
  redactedNotice: string;
  statusBadge: string;
  imageFileName: string;
  aspect: string;
}

export const siteConfig = {
  name: "Zonic Migration",
  tagline: "Your Global Future, Approved.",
  headline: "Your Global Future, Approved.",
  supportingText:
    "Personalized immigration guidance to help you understand your options and prepare for your next step.",
  metaDescription:
    "Zonic Migration is a premier immigration consultancy offering personalized guidance for Study, Work & PR, Migration, Visit, and Business Immigration across the UK, Europe, the Gulf, Asia, and Oceania.",

  // Approved palette constants
  colors: {
    midnightNavy: "#14243A",
    deepNavy: "#0B1930",
    iceBlue: "#EAF2F7",
    accentBlue: "#78B9F5",
    white: "#FFFFFF",
    softGray: "#F4F6F8",
    bodyGray: "#667382",
  },

  // WhatsApp & Contact Configuration
  whatsApp: {
    phoneNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "6287810960554",
    displayNumber: "+62 878-1096-0554",
    directUrl: "https://wa.me/6287810960554",
    defaultMessage:
      "Hello Zonic Migration, I would like to request a free immigration assessment. Please guide me through the next steps.",
  },

  phone: {
    primary: "+62 878-1096-0554",
    display: "+62 878-1096-0554",
  },

  // Official Company Email
  email: "info@zonicmigration.com",

  // Exactly two offices
  offices: [
    {
      id: "uk-hq",
      name: "UK – Head Office",
      type: "Head Office",
      country: "United Kingdom",
      city: "London",
      addressLines: ["London, United Kingdom"],
      note: "Global headquarters coordinating UK and European immigration pathways.",
      isHeadquarters: true,
    },
    {
      id: "indonesia-branch",
      name: "Indonesia – Branch Office",
      type: "Branch Office",
      country: "Indonesia",
      city: "Jakarta",
      addressLines: ["Jakarta, Indonesia"],
      note: "Southeast Asia regional operations supporting Asia and Oceania applicants.",
      isHeadquarters: false,
    },
  ] as OfficeLocation[],

  navLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Destinations", href: "/destinations" },
    { label: "Our Process", href: "/process" },
    { label: "Contact", href: "/contact" },
  ],

  // 5 Main Service Offerings matching Approved Asymmetric Layout
  serviceOffers: [
    {
      id: "study-abroad",
      title: "Study Abroad",
      slug: "study-abroad",
      description: "Turn your academic dreams into reality.",
      icon: "GraduationCap",
      image: "/images/services/offer-study.webp",
      isFeatured: true,
      route: "/services/study-abroad",
      details:
        "Comprehensive support for international admissions, tier-4 student visas, post-study work authorization, and genuine student documentation.",
    },
    {
      id: "work-pr",
      title: "Work & PR",
      slug: "work-pr",
      description: "Build your career and future abroad.",
      icon: "Briefcase",
      image: "/images/services/offer-work.webp",
      isFeatured: false,
      route: "/services/work-pr",
      details:
        "Employer sponsorships, point-tested skilled migration, job-seeker visas, and indefinite leave to remain pathways for skilled professionals.",
    },
    {
      id: "migrate",
      title: "Migrate",
      slug: "migrate",
      description: "Start a new chapter in a new country.",
      icon: "Users",
      image: "/images/services/offer-migrate.webp",
      isFeatured: false,
      route: "/services/migrate",
      details:
        "Full family settlement, permanent residency programs, spouse & dependent sponsorship, and multi-generational relocation support.",
    },
    {
      id: "visit",
      title: "Visit",
      slug: "visit",
      description: "Explore the world with confidence.",
      icon: "Luggage",
      image: "/images/services/offer-visit.webp",
      isFeatured: false,
      route: "/services/visit",
      details:
        "Tourist visas, visitor permissions, family reunion travel, and business conference entry with foolproof ties-to-home documentation.",
    },
    {
      id: "business-immigration",
      title: "Business Immigration",
      slug: "business-immigration",
      description: "Expand your business opportunities globally.",
      icon: "TrendingUp",
      image: "/images/services/offer-business.webp",
      isFeatured: false,
      route: "/services/business-immigration",
      details:
        "Investor streams, golden residency, start-up visas, and corporate cross-border entity establishment with lawful source-of-funds verification.",
    },
  ],

  // 5 Process Steps matching Approved Section 5
  processSteps: [
    {
      step: 1,
      stepNumber: "01",
      title: "Free Initial Consultation",
      description:
        "Initial discovery to understand your background, educational credentials, and target immigration goals.",
      image: "/images/process/step1-consultation.webp",
    },
    {
      step: 2,
      stepNumber: "02",
      title: "Profile Evaluation & Eligibility Assessment",
      description:
        "Rigorous points calculation, qualifications benchmarking, and statutory quota alignment.",
      image: "/images/process/step2-checklist.webp",
    },
    {
      step: 3,
      stepNumber: "03",
      title: "Strategic Planning & Documentation",
      description:
        "Comprehensive dossier preparation, police clearance checks, financial solvency proofs, and apostilles.",
      image: "/images/process/step3-documents.webp",
    },
    {
      step: 4,
      stepNumber: "04",
      title: "Application Filing & Legal Representation",
      description:
        "Accurate online and consular lodgement backed by compliant legal representation and case tracking.",
      image: "/images/process/step4-passport.webp",
    },
    {
      step: 5,
      stepNumber: "05",
      title: "Visa Approval & Relocation Assistance",
      description:
        "Celebration of positive visa decision, post-grant compliance briefing, and pre-departure settlement guidance.",
      image: "/images/process/step5-plane.webp",
    },
  ] as ProcessStep[],

  // 4 Regions matching Approved Section 8
  regions: [
    {
      id: "europe",
      name: "Europe",
      flag: "🇪🇺",
      pathways: "Study · Work · Visit · Residency",
      image: "/images/destinations/region-europe.webp",
      description:
        "World-renowned academic institutions, dynamic economies, and seamless mobility across the Schengen area.",
      countries: ["United Kingdom", "Germany", "France", "Spain", "Portugal", "Italy"],
    },
    {
      id: "gulf",
      name: "Gulf",
      flag: "🇦🇪",
      pathways: "Work · Business · Residence",
      image: "/images/destinations/region-gulf.webp",
      description:
        "Tax-advantaged commercial centers, futuristic infrastructure, and long-term golden visas in Dubai and the Gulf.",
      countries: ["UAE", "Qatar", "Saudi Arabia"],
    },
    {
      id: "asia",
      name: "Asia",
      flag: "🇯🇵",
      pathways: "Study · Work · Business · Visit",
      image: "/images/destinations/region-asia.webp",
      description:
        "Rapidly growing technological hubs, rich cultural heritage, and thriving digital nomad and investor routes.",
      countries: ["Japan", "Singapore", "Indonesia", "Malaysia"],
    },
    {
      id: "oceania",
      name: "Oceania",
      flag: "🇦🇺",
      pathways: "Study · Work · Skilled Migration · Visit",
      image: "/images/destinations/region-oceania.webp",
      description:
        "Exceptional quality of life, pristine natural landscapes, and clear transparent points-based permanent residency.",
      countries: ["Australia", "New Zealand"],
    },
  ] as RegionItem[],

  // Genuine Testimonials matching Approved Section 7
  testimonials: [
    {
      id: "ayesha-khan",
      name: "Ayesha Khan",
      review:
        "Zonic Migration made my dream of settling abroad a reality. Their professional guidance and support were outstanding throughout the process.",
    },
    {
      id: "ali-rehman",
      name: "Ali Rehman",
      review:
        "From consultation to visa approval, every step was smooth and transparent. Highly recommend Zonic Migration!",
    },
    {
      id: "sara-dewi",
      name: "Sara Dewi",
      review:
        "The team is incredibly supportive and knowledgeable. Thanks to Zonic, I'm now living my new life in the UK.",
    },
  ] as TestimonialItem[],

  // Detailed Country Items for dedicated country pages
  destinations: [
    {
      id: "united-states",
      country: "United States",
      region: "North America",
      code: "US",
      flagEmoji: "🇺🇸",
      popularVisas: ["H-1B Specialty Occupation", "EB-1/EB-2 Green Card", "F-1 Student Visa", "L-1 Intracompany Transfer"],
      overview: "World's largest innovation economy, Ivy League universities, and diverse permanent resident immigrant streams.",
      requirements: [
        "Approved Form I-129 or I-140 petition from USCIS",
        "Qualifying educational degree equivalence evaluation",
        "Consular DS-160 processing and interview appointment",
      ],
      processingTime: "2 to 9 months",
    },
    {
      id: "canada",
      country: "Canada",
      region: "North America",
      code: "CA",
      flagEmoji: "🇨🇦",
      popularVisas: ["Express Entry (FSWP/CEC)", "Provincial Nominee (PNP)", "Study Permit", "Intra-Company Transferee"],
      overview: "Safe multicultural cities, universal healthcare, and world-renowned Express Entry points-based permanent residency.",
      requirements: [
        "Educational Credential Assessment (ECA) report",
        "Language proficiency test results (IELTS / TEF)",
        "Minimum Comprehensive Ranking System (CRS) score",
        "Police certificates and immigration medical exam",
      ],
      processingTime: "4 to 6 months",
    },
    {
      id: "united-kingdom",
      country: "United Kingdom",
      region: "Europe",
      code: "GB",
      flagEmoji: "🇬🇧",
      popularVisas: ["Skilled Worker Visa", "Student Visa", "Scale-up / Innovator"],
      overview: "Global financial powerhouse, world-leading universities, and clear settlement routes.",
      requirements: [
        "Certificate of Sponsorship or university CAS letter",
        "Valid English language proficiency (IELTS for UKVI / B2 level)",
        "Proof of financial maintenance and Tuberculosis clearance",
        "Standard immigration health surcharge (IHS) payment",
      ],
      processingTime: "3 to 8 weeks",
    },
    {
      id: "germany",
      country: "Germany",
      region: "Europe",
      code: "DE",
      flagEmoji: "🇩🇪",
      popularVisas: ["Opportunity Card (Chancenkarte)", "EU Blue Card", "Skilled Employment"],
      overview: "Europe's largest economy with modern points-based immigration for skilled talent.",
      requirements: [
        "Recognized tertiary degree or vocational credentials (Anabin/ZAB)",
        "Minimum points score on Chancenkarte matrix or qualifying job contract",
        "Adequate blocked account financial funds",
        "German or English language proficiency certification",
      ],
      processingTime: "4 to 12 weeks",
    },
    {
      id: "france",
      country: "France",
      region: "Europe",
      code: "FR",
      flagEmoji: "🇫🇷",
      popularVisas: ["Talent Passport", "Long-Stay Work Visa", "Student Visa"],
      overview: "Rich cultural heritage combined with thriving tech hubs and EU-wide mobility.",
      requirements: [
        "Qualifying employment contract or business enterprise project",
        "Higher education diploma recognized in the EU",
        "Standard accommodation proof and comprehensive travel insurance",
      ],
      processingTime: "3 to 6 weeks",
    },
    {
      id: "portugal",
      country: "Portugal",
      region: "Europe",
      code: "PT",
      flagEmoji: "🇵🇹",
      popularVisas: ["D8 Digital Nomad", "D2 Entrepreneur", "D7 Passive Income"],
      overview: "Warm Mediterranean climate, safe living, and attractive European residency pathways.",
      requirements: [
        "Proof of monthly remote income meeting statutory minimums",
        "Clean international criminal record check",
        "12-month lease agreement in Portugal",
      ],
      processingTime: "6 to 12 weeks",
    },
    {
      id: "uae",
      country: "UAE",
      region: "Gulf",
      code: "AE",
      flagEmoji: "🇦🇪",
      popularVisas: ["Golden Visa 10-Year", "Green Visa", "Employment Visa"],
      overview: "World-class commerce, finance, zero-tax earnings, and cosmopolitan living in Dubai and Abu Dhabi.",
      requirements: [
        "Valid passport with at least 6 months validity",
        "Ministry of Human Resources labor permit or qualifying property investment",
        "Emirates ID medical fitness examination and health insurance",
      ],
      processingTime: "5 to 15 business days",
    },
    {
      id: "qatar",
      country: "Qatar",
      region: "Gulf",
      code: "QA",
      flagEmoji: "🇶🇦",
      popularVisas: ["Work Residence Permit", "Investor Visa", "Family Visit"],
      overview: "Dynamic Arabian Gulf economic center with state-of-the-art infrastructure and commercial growth.",
      requirements: [
        "Qatar employer sponsorship and verified employment agreement",
        "Authenticated academic degrees via Qatar Embassy and MOFA",
        "Police clearance certificate and medical commission test",
      ],
      processingTime: "2 to 4 weeks",
    },
    {
      id: "saudi-arabia",
      country: "Saudi Arabia",
      region: "Gulf",
      code: "SA",
      flagEmoji: "🇸🇦",
      popularVisas: ["Premium Residency", "Work Visa", "Business Visit"],
      overview: "Vision 2030 initiatives opening historic opportunities across mega-projects and tech sectors.",
      requirements: [
        "Verified Saudi chamber of commerce invitation or contract",
        "Attested degrees and Enjaz electronic registration",
        "Pre-departure authorized clinic medical check",
      ],
      processingTime: "1 to 3 weeks",
    },
    {
      id: "japan",
      country: "Japan",
      region: "Asia",
      code: "JP",
      flagEmoji: "🇯🇵",
      popularVisas: ["Highly Skilled Professional", "Specified Skilled Worker", "Business Manager"],
      overview: "Advanced technological infrastructure, unparalleled safety, and streamlined talent visas.",
      requirements: [
        "Certificate of Eligibility (COE) issued by Japanese Immigration",
        "Japanese host organization contract",
        "Points evaluation for Highly Skilled Foreign Professional route",
      ],
      processingTime: "4 to 8 weeks",
    },
    {
      id: "south-korea",
      country: "South Korea",
      region: "Asia",
      code: "KR",
      flagEmoji: "🇰🇷",
      popularVisas: ["E-7 Specially Designated Activities", "D-10 Job Seeker", "F-2 Long Term Residency", "D-2 Student"],
      overview: "Vibrant technological innovation, dynamic industrial landscape, and expanding foreign professional employment.",
      requirements: [
        "Qualified employment contract with registered Korean company",
        "Degree certificate apostilled or consul-authenticated",
        "Immigration clearance and health check",
      ],
      processingTime: "3 to 6 weeks",
    },
    {
      id: "singapore",
      country: "Singapore",
      region: "Asia",
      code: "SG",
      flagEmoji: "🇸🇬",
      popularVisas: ["Employment Pass (EP)", "ONE Pass", "EntrePass"],
      overview: "Top-tier Asian financial epicenter known for safety, governance, and business innovation.",
      requirements: [
        "Job offer meeting Ministry of Manpower salary benchmark",
        "Passing COMPASS framework criteria (qualifications & salary)",
        "Background verification check",
      ],
      processingTime: "3 to 6 weeks",
    },
    {
      id: "indonesia",
      country: "Indonesia",
      region: "Asia",
      code: "ID",
      flagEmoji: "🇮🇩",
      popularVisas: ["Second Home Visa", "KITAS Work Permit", "Investor Visa"],
      overview: "Southeast Asia's fastest-growing digital economy and tropical lifestyle hub.",
      requirements: [
        "Indonesian company sponsorship or bank deposit proof",
        "Valid health insurance policy",
        "Valid passport with at least 18 months validity for KITAS",
      ],
      processingTime: "2 to 4 weeks",
    },
    {
      id: "australia",
      country: "Australia",
      region: "Oceania",
      code: "AU",
      flagEmoji: "🇦🇺",
      popularVisas: ["Subclass 189/190 Skilled", "Employer Sponsored (482)", "Student (500)"],
      overview: "High living standards, multicultural society, and clear points-tested permanent residency.",
      requirements: [
        "Positive skills assessment from authorized assessing body",
        "Minimum 65 points on Department of Home Affairs matrix",
        "Competent English test score (IELTS / PTE Academic)",
        "Health and character clearances (Form 80)",
      ],
      processingTime: "3 to 9 months",
    },
    {
      id: "new-zealand",
      country: "New Zealand",
      region: "Oceania",
      code: "NZ",
      flagEmoji: "🇳🇿",
      popularVisas: ["Skilled Migrant Category", "Accredited Employer Work", "Post-Study Work"],
      overview: "Breathtaking landscapes, pristine quality of life, and family-oriented migrant programs.",
      requirements: [
        "Accredited Employer job offer or points threshold",
        "NZQA recognized qualifications assessment",
        "English language proficiency (IELTS 6.5 minimum)",
      ],
      processingTime: "2 to 6 months",
    },
  ] as DestinationItem[],

  // Preserved services list for backwards compatibility
  services: [
    {
      id: "study-visas",
      title: "Study Abroad",
      slug: "study-abroad",
      category: "Study",
      shortDesc: "End-to-end support for international students pursuing higher education at accredited universities.",
      fullDesc:
        "Guidance on financial proof standards, genuine student requirements, university acceptance compliance, and accompanying dependent rights for world-class academic destinations.",
      features: [
        "University admission guidance & course matching",
        "Financial solvency requirement audits",
        "Genuine Temporary Entrant (GTE) statement structuring",
        "Post-study work authorization roadmap",
      ],
      bestFor: "Undergraduate and postgraduate students securing global degrees.",
      iconName: "GraduationCap",
      image: "/images/services/offer-study.webp",
    },
    {
      id: "work-permits",
      title: "Work & PR",
      slug: "work-pr",
      category: "Work & PR",
      shortDesc: "Comprehensive assistance for employer-sponsored work authorizations and overseas job visa routes.",
      fullDesc:
        "Navigating corporate sponsorships, labor market requirements, and foreign worker authorizations across competitive global markets.",
      features: [
        "Sponsorship eligibility review & employer compliance",
        "Skills assessment and credential verification",
        "Points-based calculator diagnostics",
        "Transition pathways to Indefinite Leave to Remain / PR",
      ],
      bestFor: "Professionals with job offers or seeking sponsored work authorization abroad.",
      iconName: "Briefcase",
      image: "/images/services/offer-work.webp",
    },
    {
      id: "family-dependant",
      title: "Migrate",
      slug: "migrate",
      category: "Migrate",
      shortDesc: "Reunite with family members or establish permanent residence in your chosen destination.",
      fullDesc:
        "Meticulous verification of relationship authenticity, accommodation thresholds, and financial support thresholds required by immigration statutes.",
      features: [
        "Spouse and dependent child visa filing",
        "Income threshold and accommodation audits",
        "Permanent residency application representation",
        "Settlement and civil integration guidance",
      ],
      bestFor: "Families, spouses, and permanent relocation candidates.",
      iconName: "Users",
      image: "/images/services/offer-migrate.webp",
    },
    {
      id: "visit-visas",
      title: "Visit",
      slug: "visit",
      category: "Visit",
      shortDesc: "Short-term entry permits for tourism, business summits, medical visits, and family reunions.",
      fullDesc:
        "Structuring clear travel itineraries, substantial home-tie demonstrations, and bank statement proofs to overcome common refusal pitfalls.",
      features: [
        "Home ties & financial sufficiency documentation",
        "Sponsor invitation and itinerary review",
        "Multi-entry application planning",
        "Fast-track consular appointment filing",
      ],
      bestFor: "Vacationers, conference attendees, and family visitors.",
      iconName: "Luggage",
      image: "/images/services/offer-visit.webp",
    },
    {
      id: "business-investor",
      title: "Business Immigration",
      slug: "business-immigration",
      category: "Business",
      shortDesc: "Strategic routes for entrepreneurs, startup innovators, and high-net-worth capital investors.",
      fullDesc:
        "Aligning your venture with government-endorsed business visa streams, golden visas, and innovation hubs with lawful source-of-funds verification.",
      features: [
        "Source of funds audit & compliance verification",
        "Endorsement body business plan alignment",
        "Golden Visa and residency-by-investment routes",
        "Corporate establishment and tax residency planning",
      ],
      bestFor: "Entrepreneurs, venture founders, and accredited investors.",
      iconName: "TrendingUp",
      image: "/images/services/offer-business.webp",
    },
  ] as ServiceItem[],

  permitSamples: [
    {
      id: "permit-uk-skilled",
      title: "UK Skilled Worker Visa",
      country: "United Kingdom",
      permitType: "Tier 2 / Skilled Worker BRP",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-1.svg",
      aspect: "3/2",
    },
    {
      id: "permit-qatar-work",
      title: "Qatar Work Residence Permit",
      country: "Qatar",
      permitType: "QID Employment Card",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-2.svg",
      aspect: "3/2",
    },
    {
      id: "permit-germany-bluecard",
      title: "Germany EU Blue Card",
      country: "Germany",
      permitType: "Aufenthaltstitel Fachkraft",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-3.svg",
      aspect: "3/2",
    },
    {
      id: "permit-uae-employment",
      title: "UAE Employment Residence",
      country: "United Arab Emirates",
      permitType: "Emirates ID Residence Visa",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-4.svg",
      aspect: "3/2",
    },
    {
      id: "permit-aus-work",
      title: "Australia Subclass 482 Visa",
      country: "Australia",
      permitType: "Temporary Skill Shortage Grant",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-5.svg",
      aspect: "3/2",
    },
    {
      id: "permit-saudi-iqama",
      title: "Saudi Arabia Work Iqama",
      country: "Saudi Arabia",
      permitType: "Muqeem Employment Residence",
      redactedNotice: "Redacted Document Preview",
      statusBadge: "Verified Client File",
      imageFileName: "permit-sample-6.svg",
      aspect: "3/2",
    },
  ] as PermitSample[],

  legalDisclaimer:
    "Zonic Migration is an independent private immigration consultancy. We provide professional advisory and document preparation guidance. Eligibility and final visa issuance are solely determined by the sovereign immigration authorities of each respective government. We do not issue visas or guarantee approval.",
};

/**
 * Generate official WhatsApp consultation link
 */
export function getWhatsAppUrl(customMessage?: string): string {
  const phone = siteConfig.whatsApp.phoneNumber.replace(/[^0-9]/g, "");

  if (customMessage === "") {
    return `https://wa.me/${phone}`;
  }

  const message = customMessage || siteConfig.whatsApp.defaultMessage;
  if (!message) {
    return `https://wa.me/${phone}`;
  }

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encoded}`;
}
