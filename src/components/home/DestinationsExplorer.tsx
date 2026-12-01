"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const REGION_FLAGS: Record<string, string> = {
  europe: "/images/destinations/eu.svg",
  gulf: "/images/destinations/ae.svg",
  asia: "/images/destinations/jp.svg",
  oceania: "/images/destinations/au.svg",
};

export default function DestinationsExplorer() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#0B1930] text-white overflow-hidden" id="destinations">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Explore Destinations
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
              Migrate to Your <span className="text-[#78B9F5]">Dream Country</span>
            </h2>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed text-pretty font-normal">
              Explore destinations and discover immigration pathways that match your future goals.
            </p>
          </RevealOnScroll>
        </div>

        {/* 4 Region Cards: Europe, Gulf, Asia, Oceania */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {siteConfig.regions.map((region, idx) => (
            <RevealOnScroll
              key={region.id}
              variant="up"
              delay={50 + idx * 50}
              className="h-full"
            >
              <div className="group bg-white rounded-3xl overflow-hidden shadow-xl border border-white/20 h-full flex flex-col justify-between transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
                <div>
                  {/* Region Photo */}
                  <div className="relative w-full h-44 sm:h-48 overflow-hidden">
                    <Image
                      src={region.image}
                      alt={`${region.name} landmark`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Card Content */}
                  <div className="p-5 text-left">
                    {/* Flag & Region Name */}
                    <div className="flex items-center gap-2.5 mb-1.5">
                      <div className="relative w-7 h-5 rounded-sm overflow-hidden border border-[#DCE7EE] shrink-0 shadow-2xs">
                        <Image
                          src={REGION_FLAGS[region.id] || "/images/destinations/eu.svg"}
                          alt={`${region.name} flag`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#14243A]">
                        {region.name}
                      </h3>
                    </div>

                    {/* Pathways Subtext */}
                    <p className="text-xs text-[#667382] leading-relaxed">
                      {region.pathways}
                    </p>
                  </div>
                </div>

                {/* Explore Button */}
                <div className="p-5 pt-0">
                  <Link
                    href={`/destinations/${region.id}`}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#0B1930] hover:bg-[#14243A] text-white text-xs sm:text-sm font-semibold py-2.5 px-4 rounded-full transition-all duration-200 shadow-xs active:scale-98 group/btn"
                  >
                    <span>Explore</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1 text-[#78B9F5]" />
                  </Link>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
