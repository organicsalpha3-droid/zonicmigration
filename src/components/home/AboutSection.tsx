"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function AboutSection() {
  return (
    <section className="relative py-16 sm:py-24 bg-white overflow-hidden" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Large Image with Soft Organic Blue Backdrop */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <RevealOnScroll variant="scale" className="w-full flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] sm:aspect-[1.15/1]">
                {/* Soft Organic Decorative Background Shapes */}
                <div className="absolute -top-4 -left-4 w-32 h-32 rounded-3xl bg-[#EAF2F7] -z-10" />
                <div className="absolute -bottom-6 -right-6 w-48 h-48 rounded-full bg-[#EAF2F7]/70 filter blur-xl -z-10" />
                <div className="absolute top-1/2 -right-8 w-24 h-48 rounded-3xl bg-[#78B9F5]/10 -z-10" />

                {/* Main Photo Container */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#E7EAEC] shadow-xl group">
                  <Image
                    src="/images/about/passport-airplane-map.webp"
                    alt="International Travel Passport and Model Airplane on World Map"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/40 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Editorial Text & Discovery CTA */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6 text-left">
            {/* Badge Pill with Line Accent */}
            <RevealOnScroll variant="fade">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#14243A]" />
                <span className="px-3 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                  About Zonic Migration
                </span>
              </div>
            </RevealOnScroll>

            {/* Heading */}
            <RevealOnScroll variant="left" delay={50}>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#14243A] tracking-tight leading-tight text-balance">
                Your Trusted Partner in{" "}
                <span className="text-[#78B9F5]">Global Immigration</span>
              </h2>
            </RevealOnScroll>

            {/* Description Copy */}
            <RevealOnScroll variant="up" delay={100}>
              <p className="text-sm sm:text-base text-[#667382] leading-relaxed text-pretty font-normal">
                At Zonic Migration, we make international opportunities easier to navigate. From
                study and work to travel and migration, our team provides personalized guidance to
                help you move forward with clarity and confidence.
              </p>
            </RevealOnScroll>

            {/* Discover Button */}
            <RevealOnScroll variant="up" delay={150}>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-[#14243A] hover:bg-[#0B1930] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group"
                >
                  <span>Discover Our Story</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
