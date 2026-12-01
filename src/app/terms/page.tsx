import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ArrowLeft, ShieldAlert } from "lucide-react";

export default function TermsAndConditionsPage() {
  return (
    <div className="pt-24 sm:pt-32 bg-white">
      {/* Header */}
      <section className="bg-[#0B1930] py-14 sm:py-20 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs text-gray-300 hover:text-white transition-colors mb-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Terms & Conditions
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">
            Last Updated: November 2026 • Scope of Advisory & Consultancy Representation
          </p>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-[#4A5964] leading-relaxed space-y-8">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            1. Scope of Immigration Consultancy Services
          </h2>
          <p>
            Zonic Migration operates exclusively as an independent immigration consultancy. We provide expert advisory,
            statutory qualification benchmarking, document verification, and administrative representation for visa and
            relocation streams across our designated jurisdictions.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            2. Sovereign Immigration Authority Disclaimer
          </h2>
          <div className="p-4 rounded-xl bg-[#EAF2F7] border border-[#DCE7EE] text-[#14243A] font-medium mb-3">
            Important Notice: Final visa issuance, residence grants, entry authorizations, and quota thresholds are
            determined solely and exclusively by the sovereign immigration departments, home ministries, and consulates of
            each respective nation.
          </div>
          <p>
            No private consultancy can lawfully guarantee the approval of an immigration visa. Zonic Migration guarantees
            the highest quality of evidential audit and statutory alignment to minimize risk and eliminate procedural
            grounds for refusal.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            3. Client Responsibilities & Truthfulness of Evidence
          </h2>
          <p>
            Clients are required to provide genuine, unadulterated certificates, financial records, employment proofs,
            and background history. Submission of forged, altered, or fraudulent evidence to sovereign immigration bodies
            constitutes a serious legal violation and terminates consultancy agreements immediately without refund.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            4. Government Application Fees
          </h2>
          <p>
            Consultancy retainer fees are distinct from sovereign government visa application fees, biometric enrolment
            charges, healthcare surcharges (such as UK IHS), and apostille costs. All statutory fees are remitted directly
            to authorized government portals or visa application centers.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            5. Jurisdictional Inquiries
          </h2>
          <p>
            For terms inquiries or retainer verifications, write to our corporate legal desk at:{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-[#14243A] font-semibold underline">
              {siteConfig.email}
            </a>.
          </p>
        </div>
      </section>
    </div>
  );
}
