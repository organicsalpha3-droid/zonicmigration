"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ArrowRight, MapPin, Clock, Globe } from "lucide-react";

const REGION_FLAGS: Record<string, string> = {
  europe: "/images/destinations/eu.svg",
  gulf: "/images/destinations/ae.svg",
  asia: "/images/destinations/jp.svg",
  oceania: "/images/destinations/au.svg",
};

const REGION_FILTER = ["All", "Europe", "Gulf", "Asia", "Oceania", "North America"] as const;

export default function DestinationsPage() {
  const [activeRegion, setActiveRegion] = useState<string>("All");

  const filteredCountries = siteConfig.destinations.filter((dest) => {
    if (activeRegion === "All") return true;
    return dest.region === activeRegion;
  });

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Global Destinations
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
              Explore Immigration Destinations Across 4 Key Regions
            </h1>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Whether you are targeting points-tested PR in Oceania, corporate employment in the UK or Germany,
              or zero-tax golden residency in Dubai, discover verified statutory pathways.
            </p>
          </RevealOnScroll>

          {/* Region Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {REGION_FILTER.map((r) => {
              const isActive = activeRegion === r;
              return (
                <button
                  key={r}
                  type="button"
                  onClick={() => setActiveRegion(r)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#78B9F5] text-[#0B1930] shadow-md"
                      : "bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 border border-white/15"
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4 Regions Overview Bar */}
      <section className="py-12 bg-[#F4F6F8] border-b border-[#E7EAEC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#667382] text-center mb-6">
            Featured Global Regions
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {siteConfig.regions.map((reg) => (
              <Link
                key={reg.id}
                href={`/destinations/${reg.id}`}
                className="group p-4 bg-white rounded-2xl border border-[#DCE7EE] hover:border-[#78B9F5] transition-all shadow-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <div className="relative w-7 h-5 rounded-sm overflow-hidden border border-[#DCE7EE] shrink-0">
                    <Image
                      src={REGION_FLAGS[reg.id] || "/images/destinations/eu.svg"}
                      alt={`${reg.name} flag`}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-sm text-[#14243A] group-hover:text-[#78B9F5] transition-colors">
                      {reg.name}
                    </h3>
                    <p className="text-[10px] text-[#667382] truncate max-w-[120px]">
                      {reg.countries.length} Destinations
                    </p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#78B9F5] group-hover:translate-x-0.5 transition-all" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* All Country Cards Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredCountries.map((dest, idx) => (
              <RevealOnScroll
                key={dest.id}
                variant="up"
                delay={idx * 40}
                className="h-full"
              >
                <div className="bg-white rounded-3xl p-6 border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="relative w-8 h-6 rounded-sm overflow-hidden border border-[#DCE7EE] shrink-0">
                          <Image
                            src={`/images/destinations/${dest.code.toLowerCase()}.svg`}
                            alt={`${dest.country} flag`}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <h3 className="font-display text-lg font-bold text-[#14243A]">
                            {dest.country}
                          </h3>
                          <span className="text-xs font-semibold text-[#78B9F5]">
                            {dest.region}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-mono font-bold text-gray-400 px-2.5 py-1 rounded-md bg-[#F4F6F8]">
                        {dest.code}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#667382] leading-relaxed mb-4">
                      {dest.overview}
                    </p>

                    <div className="space-y-1.5 pt-3 border-t border-[#E7EAEC]">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#14243A]">
                        Popular Visa Pathways:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {dest.popularVisas.map((visa, vIdx) => (
                          <span
                            key={vIdx}
                            className="px-2.5 py-1 rounded-md bg-[#EAF2F7] text-[#14243A] text-xs font-medium"
                          >
                            {visa}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 mt-4 border-t border-[#E7EAEC] flex items-center justify-between gap-3">
                    <Link
                      href={`/destinations/country/${dest.id}`}
                      className="text-xs font-semibold text-[#14243A] hover:text-[#78B9F5] flex items-center gap-1"
                    >
                      <span>View Requirements</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={getWhatsAppUrl(`Hello Zonic Migration, I would like to inquire about visa pathways for ${dest.country}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-bold text-[#0B1930] bg-[#EAF2F7] hover:bg-[#78B9F5] px-3.5 py-1.5 rounded-full transition-all"
                    >
                      Check Eligibility
                    </a>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Video CTA Banner */}
      <CtaBanner />
    </div>
  );
}
