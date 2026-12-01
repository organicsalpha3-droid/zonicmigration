"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  GraduationCap,
  ShieldCheck,
  Globe,
  Users,
  ArrowRight,
} from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

const BENEFITS = [
  {
    icon: <GraduationCap className="w-5 h-5 text-[#14243A]" />,
    title: "Expert Guidance",
    description: "Get advice from immigration professionals.",
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-[#14243A]" />,
    title: "Trusted & Transparent",
    description: "Honest process, no hidden costs.",
  },
  {
    icon: <Globe className="w-5 h-5 text-[#14243A]" />,
    title: "Global Reach",
    description: "Opportunities across the world.",
  },
  {
    icon: <Users className="w-5 h-5 text-[#14243A]" />,
    title: "Personalized Support",
    description: "A dedicated team by your side.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative py-16 sm:py-24 bg-white overflow-hidden" id="why-choose">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Heading, Subtitle, 2x2 Benefits Grid & CTA */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Badge with Line Accent */}
            <RevealOnScroll variant="fade">
              <div className="inline-flex items-center gap-3">
                <span className="w-8 h-0.5 bg-[#14243A]" />
                <span className="px-3 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold uppercase tracking-wider text-[#14243A]">
                  Why Choose Zonic
                </span>
              </div>
            </RevealOnScroll>

            {/* Heading */}
            <RevealOnScroll variant="left" delay={50}>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#14243A] tracking-tight leading-tight text-balance">
                Why Choose <span className="text-[#78B9F5]">Zonic Migration?</span>
              </h2>
            </RevealOnScroll>

            {/* Subtitle */}
            <RevealOnScroll variant="up" delay={100}>
              <p className="text-sm sm:text-base text-[#667382] leading-relaxed text-pretty font-normal">
                We go beyond paperwork — offering expert guidance, personalized support, and a commitment to your global future.
              </p>
            </RevealOnScroll>

            {/* 2x2 Benefits Grid */}
            <RevealOnScroll variant="up" delay={150}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6 pt-2">
                {BENEFITS.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-full bg-[#EAF2F7] flex items-center justify-center shrink-0 border border-white shadow-xs">
                      {item.icon}
                    </div>
                    <div>
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#14243A]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs text-[#667382] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </RevealOnScroll>

            {/* Start Your Journey CTA Button */}
            <RevealOnScroll variant="up" delay={200}>
              <div className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#14243A] hover:bg-[#0B1930] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all duration-300 shadow-md hover:shadow-lg active:scale-95 group"
                >
                  <span>Start Your Journey</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </RevealOnScroll>
          </div>

          {/* Right Column: Large Photo with Soft Blue Backdrop */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <RevealOnScroll variant="scale" delay={100} className="w-full flex justify-center">
              <div className="relative w-full max-w-lg aspect-[4/3] sm:aspect-[1.15/1]">
                {/* Soft Organic Decorative Background Shapes */}
                <div className="absolute -top-4 -right-4 w-32 h-32 rounded-3xl bg-[#EAF2F7] -z-10" />
                <div className="absolute -bottom-6 -left-6 w-48 h-48 rounded-full bg-[#EAF2F7]/70 filter blur-xl -z-10" />
                <div className="absolute top-1/2 -left-8 w-24 h-48 rounded-3xl bg-[#78B9F5]/10 -z-10" />

                {/* Main Photo Container */}
                <div className="relative w-full h-full rounded-3xl overflow-hidden border border-[#E7EAEC] shadow-xl group">
                  <Image
                    src="/images/why-choose/woman-traveler-airport.webp"
                    alt="Traveler with backpack in airport terminal looking at airplanes"
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/30 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
