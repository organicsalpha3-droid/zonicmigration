"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  FileCheck,
  Users,
  Award,
} from "lucide-react";

const DETAILED_STEPS = [
  {
    step: 1,
    stepNumber: "01",
    title: "Free Initial Consultation",
    summary: "Establish your eligibility baseline without financial obligation.",
    image: "/images/process/step1-consultation.webp",
    whatYouProvide: "CV/Resume, educational certificates, target destination preference, and travel history.",
    whatZonicDelivers: "Preliminary qualification check against prevailing shortage occupation codes and points thresholds.",
    timeframe: "Within 2 Hours",
  },
  {
    step: 2,
    stepNumber: "02",
    title: "Profile Evaluation & Eligibility Assessment",
    summary: "In-depth scoring matrix analysis and evidentiary strategy.",
    image: "/images/process/step2-checklist.webp",
    whatYouProvide: "Detailed employment reference letters, salary slips, bank statements, and English proficiency test scores.",
    whatZonicDelivers: "Formal statutory roadmap outlining viable visa streams, point projections, and risk mitigation advice.",
    timeframe: "2 to 3 Business Days",
  },
  {
    step: 3,
    stepNumber: "03",
    title: "Strategic Planning & Documentation",
    summary: "Meticulous dossier assembly and multi-point audit.",
    image: "/images/process/step3-documents.webp",
    whatYouProvide: "Civil identity documents, police clearances, medical certificates, and apostilled translations.",
    whatZonicDelivers: "Comprehensive document verification to ensure zero formatting errors, missing evidence, or discrepancies.",
    timeframe: "1 to 2 Weeks",
  },
  {
    step: 4,
    stepNumber: "04",
    title: "Application Filing & Legal Representation",
    summary: "Compliant formal submission with sovereign immigration authorities.",
    image: "/images/process/step4-passport.webp",
    whatYouProvide: "Biometric enrolment attendance at authorized visa application centre (VFS/TLScontact).",
    whatZonicDelivers: "Official application lodgement, legal cover letter drafting, government fee remittance, and consular correspondence.",
    timeframe: "Per Sovereign Quota",
  },
  {
    step: 5,
    stepNumber: "05",
    title: "Visa Approval & Relocation Assistance",
    summary: "Celebrating your positive outcome and preparing your arrival.",
    image: "/images/process/step5-plane.webp",
    whatYouProvide: "Passport submission for vignette stamping or digital eVisa biometric registration.",
    whatZonicDelivers: "Visa grant verification, compliance briefing, pre-departure orientation, and relocation assistance.",
    timeframe: "Immediate on Decision",
  },
];

export default function ProcessPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              The Zonic Methodology
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
              Your Immigration Journey, <span className="text-[#78B9F5]">Made Simple</span>
            </h1>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
              A transparent, 5-stage roadmap designed to eliminate bureaucratic uncertainty,
              prevent avoidable refusals, and guide you with confidence from first consultation to arrival.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Step by Step Breakdown */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {DETAILED_STEPS.map((item, idx) => (
            <RevealOnScroll key={item.step} variant="up" delay={idx * 40}>
              <div className="bg-[#F4F6F8] rounded-3xl p-6 sm:p-8 border border-[#E7EAEC] flex flex-col md:flex-row gap-6 sm:gap-8 items-center">
                {/* Image */}
                <div className="relative w-full md:w-56 h-44 rounded-2xl overflow-hidden shrink-0 border border-[#DCE7EE] shadow-sm">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 250px"
                  />
                  <span className="absolute top-2.5 left-2.5 px-3 py-1 rounded-full bg-white text-[#0B1930] text-xs font-mono font-bold shadow-md">
                    {item.stepNumber}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-3 text-left">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-lg sm:text-xl font-bold text-[#14243A]">
                      {item.title}
                    </h3>
                    <span className="text-xs font-semibold text-[#78B9F5] flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {item.timeframe}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#667382]">
                    {item.summary}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-[#E7EAEC] text-xs">
                    <div>
                      <span className="font-bold text-[#14243A] block mb-1">
                        Client Contribution:
                      </span>
                      <p className="text-[#667382] leading-relaxed">
                        {item.whatYouProvide}
                      </p>
                    </div>
                    <div>
                      <span className="font-bold text-[#78B9F5] block mb-1">
                        Zonic Deliverable:
                      </span>
                      <p className="text-[#14243A] font-medium leading-relaxed">
                        {item.whatZonicDelivers}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* Video CTA Banner */}
      <CtaBanner />
    </div>
  );
}
