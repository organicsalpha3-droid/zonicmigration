"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import {
  GraduationCap,
  Briefcase,
  Users,
  Compass,
  TrendingUp,
  ArrowRight,
} from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  GraduationCap: <GraduationCap className="w-4 h-4 text-[#14243A]" />,
  Briefcase: <Briefcase className="w-4 h-4 text-[#14243A]" />,
  Users: <Users className="w-4 h-4 text-[#14243A]" />,
  Luggage: <Compass className="w-4 h-4 text-[#14243A]" />,
  TrendingUp: <TrendingUp className="w-4 h-4 text-[#14243A]" />,
};

export default function ServicesGrid({ isFullPage = false }: { isFullPage?: boolean }) {
  const featuredOffer = siteConfig.serviceOffers.find((s) => s.isFeatured) || siteConfig.serviceOffers[0];
  const standardOffers = siteConfig.serviceOffers.filter((s) => !s.isFeatured);

  return (
    <section className="relative py-16 sm:py-24 bg-white overflow-hidden" id="services">
      {/* Subtle world map background pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14243A_1px,transparent_1px)] [background-size:20px_20px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <RevealOnScroll variant="fade">
            <div className="inline-flex items-center gap-3">
              <span className="w-6 sm:w-8 h-0.5 bg-[#14243A]" />
              <span className="px-3 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                Our Services
              </span>
              <span className="w-6 sm:w-8 h-0.5 bg-[#14243A]" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#14243A] tracking-tight leading-tight text-balance">
              What We <span className="text-[#78B9F5]">Offer</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-[#667382] leading-relaxed text-pretty font-normal">
              Comprehensive immigration solutions for your global aspirations.
            </p>
          </RevealOnScroll>
        </div>

        {/* Approved Asymmetric Layout: 1 Wider Featured Card + 4 Slim Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-5 items-stretch">
          {/* Card 1: Wider Featured Card (Study Abroad) - lg:col-span-4 */}
          <RevealOnScroll variant="up" delay={50} className="lg:col-span-4 h-full">
            <Link
              href={featuredOffer.route}
              className="group relative flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300"
            >
              {/* Photo Banner with Wave Transition */}
              <div className="relative w-full h-48 sm:h-56 overflow-hidden">
                <Image
                  src={featuredOffer.image}
                  alt={featuredOffer.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
              </div>

              {/* Card Content with Floating Icon */}
              <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between bg-white relative">
                {/* Floating Icon Circle */}
                <div className="w-10 h-10 rounded-full bg-[#EAF2F7] flex items-center justify-center -mt-10 mb-3 shadow-md border border-white">
                  {SERVICE_ICONS[featuredOffer.icon]}
                </div>

                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#14243A] group-hover:text-[#78B9F5] transition-colors">
                    {featuredOffer.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#667382] leading-relaxed">
                    {featuredOffer.description}
                  </p>
                </div>

                {/* Dark Circle Arrow Button */}
                <div className="pt-4 flex justify-end">
                  <span className="w-8 h-8 rounded-full bg-[#14243A] group-hover:bg-[#78B9F5] text-white flex items-center justify-center transition-colors shadow-xs">
                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          </RevealOnScroll>

          {/* Cards 2-5: 4 Slim Cards - 2 cols each on lg (lg:col-span-2) */}
          {standardOffers.map((offer, idx) => (
            <RevealOnScroll
              key={offer.id}
              variant="up"
              delay={100 + idx * 50}
              className="lg:col-span-2 h-full"
            >
              <Link
                href={offer.route}
                className="group relative flex flex-col h-full bg-white rounded-3xl overflow-hidden border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Slim Photo Banner */}
                <div className="relative w-full h-40 sm:h-48 overflow-hidden">
                  <Image
                    src={offer.image}
                    alt={offer.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 16vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-80" />
                </div>

                {/* Card Content with Floating Icon */}
                <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-white relative">
                  {/* Floating Icon Circle */}
                  <div className="w-9 h-9 rounded-full bg-[#EAF2F7] flex items-center justify-center -mt-9 mb-2.5 shadow-md border border-white">
                    {SERVICE_ICONS[offer.icon]}
                  </div>

                  <div>
                    <h3 className="font-display text-sm sm:text-base font-bold text-[#14243A] group-hover:text-[#78B9F5] transition-colors leading-snug">
                      {offer.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#667382] leading-relaxed line-clamp-2">
                      {offer.description}
                    </p>
                  </div>

                  {/* Dark Circle Arrow Button */}
                  <div className="pt-3 flex justify-end">
                    <span className="w-7 h-7 rounded-full bg-[#14243A] group-hover:bg-[#78B9F5] text-white flex items-center justify-center transition-colors shadow-xs">
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        {/* View All Services Link */}
        {!isFullPage && (
          <RevealOnScroll variant="up" delay={250}>
            <div className="mt-10 sm:mt-14 text-center">
              <Link
                href="/services"
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#14243A] hover:text-[#78B9F5] py-2.5 px-6 rounded-full border border-[#DCE7EE] bg-white hover:bg-[#F4F6F8] transition-all shadow-xs"
              >
                <span>View Full Service Portfolios & Details</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
