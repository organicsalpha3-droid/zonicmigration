"use client";

import React, { useState } from "react";
import Link from "next/link";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import { ChevronDown, ArrowRight, HelpCircle } from "lucide-react";

const FAQS = [
  {
    q: "How does the Free Profile Assessment work?",
    a: "We conduct an initial review of your age, educational credentials, occupational history, and target country. We then verify whether your profile aligns with current shortage occupation lists or immigration quotas without any upfront financial commitment.",
  },
  {
    q: "Can any immigration consultancy guarantee visa approval?",
    a: "No ethical immigration consultancy can guarantee a sovereign visa approval. Approvals remain the exclusive statutory prerogative of sovereign immigration ministries. What Zonic Migration guarantees is meticulous, audit-ready dossier preparation that eliminates procedural and evidential grounds for refusal.",
  },
  {
    q: "What documents do I need to prepare for my initial review?",
    a: "For an initial consultation, having your updated CV/Resume, copies of degree certificates, and details of any previous international travel or visa refusals is sufficient. Financial statements and reference letters are only required once an actionable pathway is selected.",
  },
  {
    q: "How long does the visa application process typically take?",
    a: "Processing times vary significantly depending on the destination and visa stream. For example, UAE work visas typically process within 5 to 15 business days, UK Skilled Worker visas in 3 to 8 weeks, and Australian skilled permanent residency in 3 to 9 months.",
  },
  {
    q: "Which office will handle my application?",
    a: "You may reach out to either of our two official premises (UK Headquarters in London or Indonesia Branch in Jakarta). Both operate as synchronized hubs, and our global WhatsApp automatically routes your inquiry to the appropriate jurisdictional desk.",
  },
  {
    q: "Are my personal and financial documents kept confidential?",
    a: "Absolutely. In strict accordance with international data protection standards and client confidentiality covenants, all records provided to Zonic Migration are held on encrypted storage and permanently redacted before any sample demonstration.",
  },
];

export default function FaqsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Client Support & Knowledge Base
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
              Frequently Asked Questions
            </h1>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Find transparent answers to common questions about visa eligibility, document requirements,
              processing timelines, and our ethical consultancy standard.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Accordion List */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl border border-[#DCE7EE] overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 bg-white hover:bg-[#F4F6F8] transition-colors"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#14243A]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#78B9F5] shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-2 bg-[#F4F6F8]/60 text-xs sm:text-sm text-[#4A5964] leading-relaxed border-t border-[#E7EAEC]">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}

          <div className="pt-8 text-center">
            <p className="text-xs sm:text-sm text-[#667382] mb-3">
              Have a specific inquiry that isn&apos;t covered here?
            </p>
            <a
              href={getWhatsAppUrl("Hello Zonic Migration, I have a specific question about visa pathways.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#14243A] hover:bg-[#0B1930] text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full transition-all shadow-md"
            >
              <span>Ask Our Advisory Desk on WhatsApp</span>
              <ArrowRight className="w-4 h-4 text-[#78B9F5]" />
            </a>
          </div>
        </div>
      </section>

      {/* Video CTA Banner */}
      <CtaBanner />
    </div>
  );
}
