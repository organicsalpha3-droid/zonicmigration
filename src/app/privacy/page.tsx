import React from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ShieldCheck, ArrowLeft, Lock } from "lucide-react";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="text-xs sm:text-sm text-gray-300">
            Last Updated: November 2026 • Governing Data Protection & Confidentiality Standards
          </p>
        </div>
      </section>

      {/* Policy Content */}
      <section className="py-12 sm:py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-xs sm:text-sm text-[#4A5964] leading-relaxed space-y-8">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            1. Commitment to Client Confidentiality
          </h2>
          <p>
            At Zonic Migration (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;), protecting the privacy and confidentiality of your personal,
            biographical, occupational, and financial records is paramount. This Privacy Policy details how we collect,
            utilize, store, and safeguard the information you provide during profile assessments and visa consultations.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            2. Information We Collect
          </h2>
          <p className="mb-2">
            In order to provide accurate statutory eligibility reviews, we may collect the following categories of information:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-[#29333A]">
            <li>Personal identification: Full legal names, dates of birth, nationality, and contact details (email, phone).</li>
            <li>Immigration data: Current immigration status, travel history, passport validity, and past visa application outcomes.</li>
            <li>Educational and professional records: Academic diplomas, professional credentials, CVs, and language test results.</li>
            <li>Financial proofs: General solvency ranges required to verify statutory maintenance funds for host nations.</li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            3. How We Use Your Data
          </h2>
          <p>
            Your information is used strictly to evaluate your visa options against official government acts, prepare application
            dossiers, communicate case milestones, and comply with sovereign consular requirements. We never sell, lease, or
            monetize client information to external third parties or marketing organizations.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            4. Data Redaction and Protection Standards
          </h2>
          <p>
            All electronic files are maintained under industry-standard encryption protocols. Any documents referenced as
            procedural samples have all identifying markers (photographs, identification digits, barcodes, full names)
            permanently redacted in compliance with international privacy covenants.
          </p>
        </div>

        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#14243A] mb-3">
            5. Contacting Our Data Privacy Desk
          </h2>
          <p>
            If you have questions regarding the retention or deletion of your records, contact our global compliance officer at:{" "}
            <a href={`mailto:${siteConfig.email}`} className="text-[#14243A] font-semibold underline">
              {siteConfig.email}
            </a>.
          </p>
        </div>
      </section>
    </div>
  );
}
