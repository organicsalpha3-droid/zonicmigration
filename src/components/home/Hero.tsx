"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import {
  ShieldCheck,
  MapPin,
  ArrowRight,
  Users,
  FileText,
  Globe,
} from "lucide-react";

const HERO_TABS = ["Study", "Work & PR", "Business", "Tourist"] as const;
type HeroTab = (typeof HERO_TABS)[number];

const POPULAR_DESTINATIONS = [
  { label: "Canada", value: "Canada" },
  { label: "United Kingdom", value: "United Kingdom" },
  { label: "Australia", value: "Australia" },
  { label: "United States", value: "United States" },
  { label: "UAE (Dubai)", value: "UAE" },
  { label: "Qatar", value: "Qatar" },
  { label: "Germany", value: "Germany" },
  { label: "Japan", value: "Japan" },
  { label: "Singapore", value: "Singapore" },
  { label: "New Zealand", value: "New Zealand" },
];

export default function Hero() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<HeroTab>("Study");
  const [selectedDestination, setSelectedDestination] = useState<string>("Destination");

  const handleCheckEligibility = (e: React.FormEvent) => {
    e.preventDefault();
    const dest = selectedDestination === "Destination" ? "General" : selectedDestination;
    router.push(`/contact?service=${encodeURIComponent(activeTab)}&destination=${encodeURIComponent(dest)}`);
  };

  return (
    <section id="hero" className="relative min-h-[90vh] lg:min-h-screen bg-[#0B1930] pt-28 sm:pt-36 lg:pt-40 pb-12 sm:pb-20 overflow-hidden flex flex-col justify-between">
      {/* Background with Airport Bokeh Image & Navy Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero/hero-bg.webp"
          alt="International Airport Terminal Bokeh"
          fill
          priority
          className="object-cover opacity-35 filter brightness-75 contrast-125"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1930]/95 via-[#0B1930]/85 to-[#0B1930]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930] via-transparent to-[#0B1930]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Heading, Subtitle & Interactive Glassmorphism Widget */}
          <div className="lg:col-span-7 space-y-5 sm:space-y-6 text-left">
            {/* Top Translucent Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs text-white shadow-sm">
              <ShieldCheck className="w-4 h-4 text-[#78B9F5]" />
              <span className="font-medium tracking-wide">Trusted Global Advisory</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] text-balance">
              Your Global Future, <span className="text-[#78B9F5]">Approved.</span>
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 leading-relaxed max-w-xl text-pretty font-normal">
              {siteConfig.supportingText}
            </p>

            {/* Glassmorphism Visa Category Tabs & Destination Selector Box */}
            <div className="mt-4 sm:mt-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-2xl max-w-xl">
              {/* Category Tabs */}
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-3.5 sm:mb-4">
                {HERO_TABS.map((tab) => {
                  const isActive = activeTab === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setActiveTab(tab)}
                      className={`tap-feedback px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-white text-[#0B1930] shadow-md scale-100"
                          : "text-gray-300 hover:text-white hover:bg-white/10"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              {/* Destination Dropdown & Check Eligibility CTA */}
              <form onSubmit={handleCheckEligibility} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
                <div className="relative flex-1">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#78B9F5]">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <select
                    value={selectedDestination}
                    onChange={(e) => setSelectedDestination(e.target.value)}
                    aria-label="Select Destination"
                    className="w-full pl-9 pr-8 py-2.5 rounded-xl bg-white/90 text-[#0B1930] text-xs sm:text-sm font-semibold border border-white/40 focus:outline-none focus:ring-2 focus:ring-[#78B9F5] shadow-xs cursor-pointer appearance-none"
                  >
                    <option value="Destination" disabled>
                      Destination
                    </option>
                    {POPULAR_DESTINATIONS.map((d) => (
                      <option key={d.value} value={d.value} className="text-[#0B1930]">
                        {d.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-500">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 bg-[#0B1930] hover:bg-[#14243A] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl border border-white/25 hover:border-white/50 transition-all duration-200 shadow-md active:scale-98 shrink-0"
                >
                  <span>Check Eligibility</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#78B9F5]" />
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: 4 Floating Rectangular Destination Image Cards */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-3.5 sm:block sm:relative sm:h-96 lg:h-[440px]">
            {/* Card 1: USA (Statue of Liberty) */}
            <Link
              href="/destinations/country/united-states"
              aria-label="Explore United States visa pathways"
              className="relative h-40 sm:h-52 sm:w-44 sm:absolute sm:top-4 sm:left-10 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl transition-transform duration-500 hover:scale-105 z-20 group"
            >
              <Image
                src="/images/hero/usa-statue.webp"
                alt="USA - Statue of Liberty"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 160px, 180px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/80 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0B1930] text-[10px] font-bold shadow-md">
                <MapPin className="w-3 h-3 text-[#78B9F5]" />
                <span>USA</span>
              </div>
            </Link>

            {/* Card 2: UK (Big Ben) */}
            <Link
              href="/destinations/country/united-kingdom"
              aria-label="Explore United Kingdom visa pathways"
              className="relative h-40 sm:h-44 sm:w-36 sm:absolute sm:top-0 sm:right-6 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl transition-transform duration-500 hover:scale-105 z-10 group"
            >
              <Image
                src="/images/hero/uk-bigben.webp"
                alt="United Kingdom - Big Ben"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 160px, 150px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/90 backdrop-blur-md text-[#0B1930] text-[10px] font-bold shadow-md">
                <MapPin className="w-2.5 h-2.5 text-[#78B9F5]" />
                <span>UK</span>
              </div>
            </Link>

            {/* Card 3: Canada (CN Tower) */}
            <Link
              href="/destinations/country/canada"
              aria-label="Explore Canada visa pathways"
              className="relative h-40 sm:h-44 sm:w-40 sm:absolute sm:bottom-6 sm:left-4 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl transition-transform duration-500 hover:scale-105 z-30 group"
            >
              <Image
                src="/images/hero/canada-cntower.webp"
                alt="Canada - Toronto Skyline"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 160px, 160px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/80 via-transparent to-transparent" />
              <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0B1930] text-[10px] font-bold shadow-md">
                <MapPin className="w-2.5 h-2.5 text-[#78B9F5]" />
                <span>Canada</span>
              </div>
            </Link>

            {/* Card 4: Australia (Sydney Opera House) */}
            <Link
              href="/destinations/country/australia"
              aria-label="Explore Australia visa pathways"
              className="relative h-40 sm:h-48 sm:w-48 sm:absolute sm:bottom-0 sm:right-4 rounded-2xl overflow-hidden border-2 border-white/40 shadow-2xl transition-transform duration-500 hover:scale-105 z-20 group"
            >
              <Image
                src="/images/hero/australia-sydney.webp"
                alt="Australia - Sydney Opera House"
                fill
                className="object-cover"
                sizes="(max-width: 640px) 160px, 200px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/80 via-transparent to-transparent" />
              <div className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-md text-[#0B1930] text-[10px] font-bold shadow-md">
                <MapPin className="w-3 h-3 text-[#78B9F5]" />
                <span>Australia</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Bottom Trust & Statistics Strip */}
        <div className="mt-12 sm:mt-16 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-4 sm:p-5 shadow-xl flex flex-wrap items-center justify-between gap-4 sm:gap-6 text-white">
          {/* Stat 1: Approval Rate */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#78B9F5] shrink-0 border border-white/10">
              <Users className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-white">98.4%</div>
              <div className="text-[11px] text-gray-300">Visa Approval Rate</div>
            </div>
          </div>

          <div className="hidden md:block h-8 w-px bg-white/15" />

          {/* Stat 2: Visas Granted */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#78B9F5] shrink-0 border border-white/10">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-white">15,000+</div>
              <div className="text-[11px] text-gray-300">Visas Granted</div>
            </div>
          </div>

          <div className="hidden md:block h-8 w-px bg-white/15" />

          {/* Stat 3: Countries */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center text-[#78B9F5] shrink-0 border border-white/10">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <div className="font-display font-bold text-sm sm:text-base text-white">50+</div>
              <div className="text-[11px] text-gray-300">Countries</div>
            </div>
          </div>

          <div className="hidden lg:block h-8 w-px bg-white/15" />

          {/* Country Flag Pills */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
            <Link href="/destinations/country/canada" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1.5 transition-colors">
              <Image src="/images/destinations/ca.svg" alt="Canada" width={16} height={16} className="w-4 h-4 rounded-full object-cover shrink-0" />
              <span>Canada</span>
            </Link>
            <Link href="/destinations/country/united-kingdom" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1.5 transition-colors">
              <Image src="/images/destinations/gb.svg" alt="UK" width={16} height={16} className="w-4 h-4 rounded-full object-cover shrink-0" />
              <span>UK</span>
            </Link>
            <Link href="/destinations/country/australia" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1.5 transition-colors">
              <Image src="/images/destinations/au.svg" alt="Australia" width={16} height={16} className="w-4 h-4 rounded-full object-cover shrink-0" />
              <span>Australia</span>
            </Link>
            <Link href="/destinations/country/uae" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1.5 transition-colors">
              <Image src="/images/destinations/ae.svg" alt="UAE" width={16} height={16} className="w-4 h-4 rounded-full object-cover shrink-0" />
              <span>UAE</span>
            </Link>
            <Link href="/destinations/europe" className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-medium text-white flex items-center gap-1.5 transition-colors">
              <Image src="/images/destinations/eu.svg" alt="Schengen" width={16} height={16} className="w-4 h-4 rounded-full object-cover shrink-0" />
              <span>Schengen</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
