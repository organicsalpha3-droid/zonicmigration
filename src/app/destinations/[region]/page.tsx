import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import CtaBanner from "@/components/home/CtaBanner";
import { ArrowRight, MapPin, CheckCircle2, Globe, Clock, ShieldCheck } from "lucide-react";

interface Props {
  params: Promise<{ region: string }>;
}

export async function generateStaticParams() {
  return siteConfig.regions.map((reg) => ({
    region: reg.id,
  }));
}

const REGION_FLAGS: Record<string, string> = {
  europe: "/images/destinations/eu.svg",
  gulf: "/images/destinations/ae.svg",
  asia: "/images/destinations/jp.svg",
  oceania: "/images/destinations/au.svg",
};

export default async function RegionDetailPage({ params }: Props) {
  const { region: regionSlug } = await params;
  const region = siteConfig.regions.find((r) => r.id === regionSlug);

  if (!region) {
    notFound();
  }

  // Find all countries matching this region
  const regionNameLower = region.name.toLowerCase();
  const countries = siteConfig.destinations.filter(
    (d) => d.region.toLowerCase() === regionNameLower
  );

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
                <Link href="/destinations" className="hover:text-[#78B9F5]">
                  Destinations
                </Link>
                <span>/</span>
                <span className="text-[#78B9F5]">{region.name} Region</span>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="relative w-10 h-7 rounded-md overflow-hidden border border-white/25 shrink-0 shadow-md">
                  <Image
                    src={REGION_FLAGS[region.id] || "/images/destinations/eu.svg"}
                    alt={`${region.name} flag`}
                    fill
                    className="object-cover"
                  />
                </div>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
                  {region.name} Immigration Pathways
                </h1>
              </div>

              <p className="text-sm sm:text-base text-gray-300 leading-relaxed font-normal max-w-xl">
                {region.description}
              </p>

              <div className="p-3 rounded-xl bg-white/10 border border-white/15 inline-block text-xs font-medium text-gray-200">
                <span className="text-[#78B9F5] font-semibold">Available Streams: </span>
                {region.pathways}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(`Hello Zonic Migration, I would like to inquire about immigration options in ${region.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs sm:text-sm font-bold px-6 py-3 rounded-full transition-all shadow-md active:scale-95"
                >
                  <span>Chat with Region Specialist</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-semibold px-6 py-3 rounded-full border border-white/20 transition-all"
                >
                  <span>Free Eligibility Assessment</span>
                </Link>
              </div>
            </div>

            {/* Region Landmark Banner */}
            <div className="lg:col-span-5 relative">
              <div className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-white/20 shadow-2xl">
                <Image
                  src={region.image}
                  alt={`${region.name} landmark`}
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

      {/* Countries in this Region */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12 text-left">
            <span className="inline-block px-3.5 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold text-[#14243A] mb-3">
              Destination Countries
            </span>
            <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#14243A]">
              Explore Countries in {region.name}
            </h2>
            <p className="text-sm sm:text-base text-[#667382] leading-relaxed mt-2">
              Select any country below to review detailed statutory criteria, required documentation, and processing timelines.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
            {countries.map((country) => (
              <div
                key={country.id}
                className="bg-white rounded-3xl p-6 sm:p-7 border border-[#DCE7EE] hover:border-[#78B9F5] shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="relative w-8 h-6 rounded-sm overflow-hidden border border-[#DCE7EE] shrink-0">
                        <Image
                          src={`/images/destinations/${country.code.toLowerCase()}.svg`}
                          alt={`${country.country} flag`}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-[#14243A]">
                          {country.country}
                        </h3>
                        <span className="text-xs text-[#667382]">
                          ISO: {country.code}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#667382] leading-relaxed mb-4">
                    {country.overview}
                  </p>

                  <div className="space-y-2 pt-3 border-t border-[#E7EAEC]">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#14243A]">
                      Popular Visa Categories:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {country.popularVisas.map((v, vIdx) => (
                        <span
                          key={vIdx}
                          className="px-2.5 py-1 rounded-md bg-[#EAF2F7] text-[#14243A] text-xs font-medium"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>

                  {country.processingTime && (
                    <div className="mt-3 flex items-center gap-2 text-xs text-[#667382]">
                      <Clock className="w-3.5 h-3.5 text-[#78B9F5]" />
                      <span>Avg. Processing: {country.processingTime}</span>
                    </div>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-[#E7EAEC] flex items-center justify-between gap-3">
                  <Link
                    href={`/destinations/country/${country.id}`}
                    className="text-xs font-semibold text-[#14243A] hover:text-[#78B9F5] flex items-center gap-1"
                  >
                    <span>View Requirements</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  <a
                    href={getWhatsAppUrl(`Hello Zonic Migration, I would like to check my eligibility for ${country.country}.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#0B1930] bg-[#EAF2F7] hover:bg-[#78B9F5] px-3.5 py-1.5 rounded-full transition-all"
                  >
                    Check Eligibility
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video CTA Banner */}
      <CtaBanner />
    </div>
  );
}
