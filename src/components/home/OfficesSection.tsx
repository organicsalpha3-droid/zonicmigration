"use client";

import React from "react";
import Image from "next/image";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function OfficesSection() {
  return (
    <section className="relative py-12 sm:py-16 bg-white border-y border-[#E7EAEC] overflow-hidden" id="global-presence">
      {/* Subtle world map background watermark */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#14243A_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 lg:gap-12">
          {/* Left Column: Badge, Heading & Underline Accent */}
          <div className="max-w-md space-y-3">
            <RevealOnScroll variant="fade">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold text-[#14243A]">
                Our Global Presence
              </span>
            </RevealOnScroll>

            <RevealOnScroll variant="left" delay={50}>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-[#14243A] tracking-tight leading-tight">
                Expanding Opportunities <br className="hidden sm:inline" />
                <span className="text-[#78B9F5]">Across the World</span>
              </h2>
            </RevealOnScroll>

            <RevealOnScroll variant="fade" delay={100}>
              <div className="w-12 h-1 bg-[#78B9F5] rounded-full" />
            </RevealOnScroll>
          </div>

          {/* Vertical Divider for Desktop */}
          <div className="hidden lg:block w-px h-16 bg-[#DCE7EE]" />

          {/* Right Column: Exactly Two Verified Offices in Side-by-Side Clean Layout */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-10 w-full lg:w-auto">
            {/* UK Head Office */}
            <RevealOnScroll variant="up" delay={100}>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#DCE7EE] bg-[#F4F6F8] shadow-sm flex items-center justify-center shrink-0">
                  <Image
                    src="/images/destinations/gb.svg"
                    alt="United Kingdom Flag"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#14243A]">
                    UK – Head Office
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667382]">
                    London, United Kingdom
                  </p>
                </div>
              </div>
            </RevealOnScroll>

            {/* Subtle Divider for Tablet / Desktop */}
            <div className="hidden sm:block w-px h-12 bg-[#DCE7EE]" />

            {/* Indonesia Branch Office */}
            <RevealOnScroll variant="up" delay={150}>
              <div className="flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-[#DCE7EE] bg-[#F4F6F8] shadow-sm flex items-center justify-center shrink-0">
                  <Image
                    src="/images/destinations/id.svg"
                    alt="Indonesia Flag"
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-[#14243A]">
                    Indonesia – Branch Office
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667382]">
                    Jakarta, Indonesia
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
