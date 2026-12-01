"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function ProcessTimeline() {
  return (
    <section className="relative py-16 sm:py-24 bg-[#0B1930] text-white overflow-hidden" id="process">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <RevealOnScroll variant="fade">
            <div className="inline-flex items-center gap-3">
              <span className="w-8 h-0.5 bg-white/30" />
              <span className="px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                Our Process
              </span>
              <span className="w-8 h-0.5 bg-white/30" />
            </div>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight text-balance">
              Your Immigration Journey, <span className="text-[#78B9F5]">Made Simple</span>
            </h2>
          </RevealOnScroll>
        </div>

        {/* Exactly 5 Process Cards with Step Numbers and Connecting Arrows */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-3 items-stretch relative">
          {siteConfig.processSteps.map((step, idx) => {
            const isLast = idx === siteConfig.processSteps.length - 1;

            return (
              <div key={step.step} className="relative flex flex-col h-full">
                <RevealOnScroll variant="up" delay={50 + idx * 40} className="h-full">
                  <div className="bg-white rounded-2xl overflow-hidden shadow-xl border border-white/20 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl">
                    {/* Step Photo */}
                    <div className="relative w-full h-32 sm:h-36 overflow-hidden">
                      <Image
                        src={step.image}
                        alt={step.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                    </div>

                    {/* Step Content */}
                    <div className="p-4 flex flex-col flex-1 items-center text-center justify-start">
                      {/* Number Pill */}
                      <span className="w-8 h-8 rounded-full bg-[#EAF2F7] text-[#0B1930] text-xs font-extrabold flex items-center justify-center -mt-7 mb-2.5 shadow-md border-2 border-white shrink-0">
                        {step.stepNumber}
                      </span>

                      {/* Step Title */}
                      <h3 className="font-display text-xs sm:text-sm font-bold text-[#14243A] leading-snug">
                        {step.title}
                      </h3>
                    </div>
                  </div>
                </RevealOnScroll>

                {/* Connecting Arrow for Desktop (between cards) */}
                {!isLast && (
                  <div className="hidden lg:flex absolute top-1/2 -right-2 transform -translate-y-1/2 z-20 pointer-events-none text-white/50">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* CTA Button */}
        <RevealOnScroll variant="up" delay={250}>
          <div className="mt-12 sm:mt-16 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs sm:text-sm font-bold px-7 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl active:scale-95"
            >
              <span>Book Your Free Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
