"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import OfficesSection from "@/components/home/OfficesSection";
import CtaBanner from "@/components/home/CtaBanner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  ShieldCheck,
  Scale,
  Award,
  FileCheck,
  ArrowRight,
  Globe,
  Users,
  Building2,
  CheckCircle2,
} from "lucide-react";

const VERIFICATION_TIERS = [
  {
    tier: "01",
    title: "Preliminary Profile Qualification",
    desc: "Rigorous statutory benchmarking evaluating age, education credentials, language proficiencies, and career history against host nation immigration codes.",
    icon: <Scale className="w-5 h-5 text-[#14243A]" />,
  },
  {
    tier: "02",
    title: "Document Forensics & Discrepancy Audit",
    desc: "Comprehensive multi-point forensic review of employer references, financial solvency records, police clearances, and civil certificates to eliminate common refusal triggers.",
    icon: <FileCheck className="w-5 h-5 text-[#14243A]" />,
  },
  {
    tier: "03",
    title: "Pre-Filing Compliance Assurance",
    desc: "Senior advisory sign-off ensuring all forms, translations, certified apostilles, and legal declarations strictly comply with embassy and consular guidelines.",
    icon: <Award className="w-5 h-5 text-[#14243A]" />,
  },
];

const VALUES = [
  {
    title: "Honest Eligibility Audits",
    description: "We tell you exactly where you stand before you invest time or resources.",
  },
  {
    title: "Sovereign Quota Alignment",
    description: "Every pathway is aligned with current legal acts and official government shortage lists.",
  },
  {
    title: "100% Client Privacy",
    description: "Your confidential records and identifying proofs are handled under strict encryption protocols.",
  },
  {
    title: "Global Reach, Local Presence",
    description: "Coordinated support through our verified offices in the United Kingdom and Indonesia.",
  },
];

export default function AboutPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5 text-left">
              <RevealOnScroll variant="fade">
                <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                  About Zonic Migration
                </span>
              </RevealOnScroll>

              <RevealOnScroll variant="left" delay={50}>
                <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15]">
                  Your Trusted Partner in{" "}
                  <span className="text-[#78B9F5]">Global Immigration</span>
                </h1>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={100}>
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-xl font-normal">
                  Founded on transparency, integrity, and methodical legal precision, Zonic Migration
                  demystifies complex immigration rules for professionals, students, investors, and families worldwide.
                </p>
              </RevealOnScroll>

              <RevealOnScroll variant="up" delay={150}>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={getWhatsAppUrl("Hello Zonic Migration, I would like to learn more about your advisory services.")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full border border-white/20 transition-all"
                  >
                    <span>Request Free Assessment</span>
                  </Link>
                </div>
              </RevealOnScroll>
            </div>

            {/* Photo Container */}
            <div className="lg:col-span-5 relative">
              <RevealOnScroll variant="scale" delay={100}>
                <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                  <Image
                    src="/images/about/passport-airplane-map.webp"
                    alt="International Travel Passport and Model Airplane"
                    fill
                    priority
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 40vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission & Core Principles */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold text-[#14243A]">
              Our Foundation
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#14243A]">
              Principled Advisory. Zero False Promises.
            </h2>
            <p className="text-sm sm:text-base text-[#667382] leading-relaxed">
              We operate under an unshakeable ethical charter: providing honest, statutory-backed
              advice without misleading guarantees or hidden expenses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F4F6F8] border border-[#E7EAEC] flex flex-col justify-between"
              >
                <div>
                  <CheckCircle2 className="w-6 h-6 text-[#78B9F5] mb-3" />
                  <h3 className="font-display text-base font-bold text-[#14243A] mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667382] leading-relaxed">
                    {val.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Tier Verification Methodology */}
      <section className="py-16 sm:py-24 bg-[#F4F6F8] border-y border-[#E7EAEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold text-[#14243A]">
              Compliance Architecture
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#14243A]">
              Our 3-Tier Verification Standard
            </h2>
            <p className="text-sm sm:text-base text-[#667382] leading-relaxed">
              Before any application is lodged with sovereign immigration bodies, it passes through
              three independent levels of statutory scrutiny.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {VERIFICATION_TIERS.map((tier) => (
              <div
                key={tier.tier}
                className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E7EAEC] shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#EAF2F7] flex items-center justify-center">
                      {tier.icon}
                    </div>
                    <span className="font-mono text-sm font-bold text-[#78B9F5]">
                      STAGE {tier.tier}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#14243A] mb-2">
                    {tier.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667382] leading-relaxed">
                    {tier.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Verified Global Offices */}
      <OfficesSection />

      {/* Bottom CTA Banner with Video */}
      <CtaBanner />
    </div>
  );
}
