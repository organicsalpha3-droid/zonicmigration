import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck,
  ShieldCheck,
  MapPin,
  HelpCircle,
} from "lucide-react";

interface Props {
  params: Promise<{ countryId: string }>;
}

export async function generateStaticParams() {
  return siteConfig.destinations.map((dest) => ({
    countryId: dest.id,
  }));
}

export default async function CountryDetailPage({ params }: Props) {
  const { countryId } = await params;
  const destination = siteConfig.destinations.find((d) => d.id === countryId);

  if (!destination) {
    notFound();
  }

  const requirements = destination.requirements || [
    "Valid passport with at least 6 months validity",
    "Certified educational credentials and official transcripts",
    "Demonstration of financial sufficiency or sponsor backing",
    "Police clearance certificate and health medical examination",
    "Standard visa application form and biometric enrolment",
  ];

  const regionSlug = destination.region.toLowerCase();
  const hasRegionPage = siteConfig.regions.some((r) => r.id === regionSlug);

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              <Link href="/destinations" className="hover:text-[#78B9F5]">
                Destinations
              </Link>
              <span>/</span>
              <Link href={hasRegionPage ? `/destinations/${regionSlug}` : "/destinations"} className="hover:text-[#78B9F5]">
                {destination.region}
              </Link>
              <span>/</span>
              <span className="text-[#78B9F5]">{destination.country}</span>
            </div>

            <div className="flex items-center gap-3.5">
              <div className="relative w-10 h-7 rounded-md overflow-hidden border border-white/25 shrink-0 shadow-md">
                <Image
                  src={`/images/destinations/${destination.code.toLowerCase()}.svg`}
                  alt={`${destination.country} flag`}
                  fill
                  className="object-cover"
                />
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                {destination.country} Visa & Immigration Pathways
              </h1>
            </div>

            <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal">
              {destination.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={getWhatsAppUrl(`Hello Zonic Migration, I would like to check my eligibility for moving to ${destination.country}.`)}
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
        </div>
      </section>

      {/* Pathways & Requirements Detail */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Popular Pathways & Requirements */}
            <div className="lg:col-span-8 space-y-10">
              {/* Popular Visas */}
              <div>
                <h2 className="font-display text-2xl font-bold text-[#14243A] mb-4">
                  Key Immigration & Visa Categories
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {destination.popularVisas.map((visa, vIdx) => (
                    <div
                      key={vIdx}
                      className="p-5 rounded-2xl bg-[#F4F6F8] border border-[#E7EAEC] flex flex-col justify-between"
                    >
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#78B9F5]">
                          CATEGORY #{vIdx + 1}
                        </span>
                        <h3 className="font-display font-bold text-base text-[#14243A] mt-1 mb-2">
                          {visa}
                        </h3>
                        <p className="text-xs text-[#667382]">
                          Official sovereign visa stream offering legal entry and residence in {destination.country}.
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Statutory Requirements Checklist */}
              <div className="p-6 sm:p-8 rounded-3xl bg-[#F4F6F8] border border-[#E7EAEC]">
                <h3 className="font-display text-lg font-bold text-[#14243A] mb-4 flex items-center gap-2">
                  <FileCheck className="w-5 h-5 text-[#78B9F5]" />
                  <span>Statutory Documentation & Prerequisite Checklist</span>
                </h3>
                <div className="space-y-3">
                  {requirements.map((req, rIdx) => (
                    <div key={rIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#78B9F5] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-[#14243A] font-medium leading-relaxed">
                        {req}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Processing Timeline Notice */}
              {destination.processingTime && (
                <div className="p-5 rounded-2xl bg-[#EAF2F7] border border-[#DCE7EE] flex items-center gap-4">
                  <Clock className="w-6 h-6 text-[#14243A] shrink-0" />
                  <div>
                    <h4 className="font-display font-bold text-sm text-[#14243A]">
                      Estimated Processing Timeline: {destination.processingTime}
                    </h4>
                    <p className="text-xs text-[#667382]">
                      Timelines vary according to consular caseload, season, and completeness of submitted evidence.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Assessment Sidebar */}
            <div className="lg:col-span-4 space-y-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0B1930] text-white space-y-5 shadow-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-[10px] font-bold text-[#78B9F5]">
                  {destination.country} Consultation
                </span>
                <h3 className="font-display text-xl font-bold text-white">
                  Ready to Start Your {destination.country} Case?
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed">
                  Connect with our dedicated {destination.region} advisory desk to verify your credentials against
                  the latest host government quota rules.
                </p>
                <a
                  href={getWhatsAppUrl(`Hello Zonic Migration, I would like to begin my consultation for moving to ${destination.country}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs font-bold py-3 px-5 rounded-full transition-all"
                >
                  <span>Inquire on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>

              <div className="p-6 rounded-3xl bg-white border border-[#E7EAEC] space-y-3">
                <h4 className="text-xs font-bold text-[#14243A] uppercase tracking-wider">
                  Our Verified Presence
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
