"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  GraduationCap,
  Briefcase,
  Users,
  Compass,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-5 h-5 text-[#14243A]" />,
  Briefcase: <Briefcase className="w-5 h-5 text-[#14243A]" />,
  Users: <Users className="w-5 h-5 text-[#14243A]" />,
  Luggage: <Compass className="w-5 h-5 text-[#14243A]" />,
  TrendingUp: <TrendingUp className="w-5 h-5 text-[#14243A]" />,
};

const CATEGORIES = ["All", "Study", "Work & PR", "Migrate", "Visit", "Business"] as const;

export default function ServicesPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredServices = siteConfig.services.filter((svc) => {
    if (activeCategory === "All") return true;
    return svc.category === activeCategory;
  });

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Immigration Services
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
              Specialized Pathways Tailored to Your Goals
            </h1>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
              From international education admissions to corporate workforce sponsorship and family settlement,
              our specialists provide structured, statutory-aligned guidance.
            </p>
          </RevealOnScroll>

          {/* Category Filter Pills */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-[#78B9F5] text-[#0B1930] shadow-md"
                      : "bg-white/10 text-gray-300 hover:text-white hover:bg-white/20 border border-white/15"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services Portfolio Grid */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {filteredServices.map((service, idx) => (
              <RevealOnScroll
                key={service.id}
                variant="up"
                delay={idx * 50}
                className="h-full"
              >
                <div className="bg-white rounded-3xl overflow-hidden border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group">
                  <div>
                    {/* Service Photo */}
                    <div className="relative w-full h-52 overflow-hidden">
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                      <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-[10px] font-bold text-[#14243A] shadow-xs">
                        {service.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-[#EAF2F7] flex items-center justify-center shrink-0">
                          {SERVICE_ICONS[service.iconName] || <Compass className="w-5 h-5 text-[#14243A]" />}
                        </div>
                        <h3 className="font-display text-lg font-bold text-[#14243A] group-hover:text-[#78B9F5] transition-colors">
                          {service.title}
                        </h3>
                      </div>

                      <p className="text-xs sm:text-sm text-[#667382] leading-relaxed mb-4">
                        {service.shortDesc}
                      </p>

                      {/* Key Features */}
                      <div className="space-y-2 pt-2 border-t border-[#E7EAEC]">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#14243A]">
                          Key Deliverables
                        </p>
                        {service.features.map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-start gap-2 text-xs text-[#14243A]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#78B9F5] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Footer Actions */}
                  <div className="p-6 pt-0 border-t border-[#E7EAEC] mt-4 flex items-center justify-between gap-3">
                    <Link
                      href={`/services/${service.slug}`}
                      className="text-xs font-semibold text-[#14243A] hover:text-[#78B9F5] flex items-center gap-1"
                    >
                      <span>Explore Pathway</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <a
                      href={getWhatsAppUrl(`Hello Zonic Migration, I would like to check my eligibility for ${service.title}.`)}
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
