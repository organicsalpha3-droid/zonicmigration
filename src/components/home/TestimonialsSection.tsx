"use client";

import React from "react";
import { siteConfig } from "@/config/site";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function TestimonialsSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-white overflow-hidden" id="testimonials">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <RevealOnScroll variant="fade">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-0.5 bg-[#14243A]" />
              <span className="px-3.5 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                Testimonials
              </span>
              <span className="w-8 h-0.5 bg-[#14243A]" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#14243A] tracking-tight leading-tight text-balance">
              What <span className="text-[#78B9F5]">Our Clients</span> Say
            </h2>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-[#667382] leading-relaxed text-pretty font-normal">
              Real stories. Trusted support.
            </p>
          </RevealOnScroll>
        </div>

        {/* Three Clean Testimonial Cards in One Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {siteConfig.testimonials.map((item, idx) => (
            <RevealOnScroll
              key={item.id}
              variant="up"
              delay={50 + idx * 60}
              className="h-full"
            >
              <div className="relative flex flex-col justify-between h-full bg-gradient-to-br from-white via-white to-[#EAF2F7]/50 rounded-3xl p-6 sm:p-8 border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300">
                <div>
                  {/* Big Blue Quote Mark */}
                  <div className="text-[#78B9F5] text-5xl font-serif font-black leading-none mb-3">
                    &ldquo;
                  </div>

                  {/* Review Text */}
                  <p className="text-xs sm:text-sm text-[#14243A] leading-relaxed font-normal">
                    {item.review}
                  </p>
                </div>

                {/* Footer with Divider & Client Name */}
                <div className="pt-6 mt-6">
                  <div className="w-8 h-0.5 bg-[#78B9F5] mb-2.5" />
                  <h3 className="font-display text-xs sm:text-sm font-bold text-[#14243A]">
                    {item.name}
                  </h3>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>

        {/* Dot Pagination Indicator */}
        <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
          <span className="w-2.5 h-2.5 rounded-full bg-[#78B9F5]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE7EE]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#DCE7EE]" />
        </div>
      </div>
    </section>
  );
}
