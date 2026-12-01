import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import {
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Clock,
  Globe,
  FileCheck,
  HelpCircle,
} from "lucide-react";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return siteConfig.serviceOffers.map((offer) => ({
    slug: offer.slug,
  }));
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = siteConfig.services.find((s) => s.slug === slug) || siteConfig.services[0];
  const offer = siteConfig.serviceOffers.find((o) => o.slug === slug);

  if (!service && !offer) {
    notFound();
  }

  const title = service?.title || offer?.title || "Immigration Service";
  const desc = service?.fullDesc || offer?.details || "";
  const features = service?.features || [
    "Comprehensive profile and eligibility assessment",
    "Complete dossier compilation and document review",
    "Consular and online lodgement compliance check",
    "Dedicated case advisor from start to decision",
  ];

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <Link href="/services" className="hover:text-[#78B9F5]">
                  Services
                </Link>
                <span>/</span>
                <span className="text-[#78B9F5]">{title}</span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {title}
              </h1>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal max-w-xl">
                {service?.shortDesc || offer?.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(`Hello Zonic Migration, I would like to consult about the ${title} pathway.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
                >
                  <span>Check Eligibility on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full border border-white/20 transition-all"
                >
                  <span>Book Free Assessment</span>
                </Link>
              </div>
            </div>

            {/* Service Featured Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                <Image
                  src={service?.image || offer?.image || "/images/services/offer-study.webp"}
                  alt={title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930]/60 via-transparent to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathway Overview & Deliverables */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-8 space-y-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#14243A] mb-4">
                  Pathway Overview & Advisory Standard
                </h2>
                <p className="text-sm sm:text-base text-[#667382] leading-relaxed">
                  {desc}
                </p>
              </div>

              {/* Deliverables Checklist */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#F4F6F8] border border-[#E7EAEC]">
                <h3 className="font-display text-lg font-bold text-[#14243A] mb-4">
                  What Zonic Migration Handles
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-5 h-5 text-[#78B9F5] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#14243A] font-medium leading-snug">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Best Suited For */}
              {service?.bestFor && (
                <div className="p-6 rounded-2xl bg-[#EAF2F7]/50 border border-[#DCE7EE]">
                  <h4 className="font-display text-sm font-bold text-[#14243A] uppercase tracking-wider mb-2">
                    Ideal Candidate Profile
                  </h4>
                  <p className="text-xs sm:text-sm text-[#667382]">
                    {service.bestFor}
                  </p>
                </div>
              )}
            </div>

            {/* Sidebar with Fast Consultation Box */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0B1930] text-white space-y-5 shadow-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold text-[#78B9F5]">
                  Instant Profile Assessment
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Wondering if you qualify?
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Send your CV, qualifications, and intended destination to our licensed team for a
                  no-obligation assessment within 2 hours.
                </p>
                <a
                  href={getWhatsAppUrl(`Hello Zonic Migration, I would like to request an instant eligibility assessment for ${title}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs font-bold py-3 px-5 rounded-full transition-all"
                >
                  <span>Chat with an Advisor</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-[#E7EAEC] space-y-3">
                <h4 className="text-xs font-bold text-[#14243A] uppercase tracking-wider">
                  Our Verified Locations
                </h4>
                <div className="space-y-2 text-xs text-[#667382]">
                  <div className="flex items-center gap-2">
                    <Image src="/images/destinations/gb.svg" alt="UK" width={18} height={13} className="rounded-xs object-cover shrink-0" />
                    <span className="font-semibold text-[#14243A]">UK Head Office</span>
                    <span className="text-gray-400">— London</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Image src="/images/destinations/id.svg" alt="Indonesia" width={18} height={13} className="rounded-xs object-cover shrink-0" />
                    <span className="font-semibold text-[#14243A]">Indonesia Branch</span>
                    <span className="text-gray-400">— Jakarta</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video CTA Banner */}
      <CtaBanner />
    </div>
  );
}
