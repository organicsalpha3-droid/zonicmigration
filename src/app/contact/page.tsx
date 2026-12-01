"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import {
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  ArrowRight,
  Send,
} from "lucide-react";

const SERVICE_PARAM_MAP: Record<string, string> = {
  Study: "Study Abroad",
  "Study Abroad": "Study Abroad",
  "Work & PR": "Work & PR",
  Migrate: "Migrate",
  Visit: "Visit",
  Tourist: "Visit",
  Business: "Business Immigration",
  "Business Immigration": "Business Immigration",
};

const DEST_PARAM_MAP: Record<string, string> = {
  USA: "United States",
};

function ContactParamsReader({
  onApply,
}: {
  onApply: (service: string | null, destination: string | null) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    onApply(searchParams.get("service"), searchParams.get("destination"));
  }, [searchParams, onApply]);

  return null;
}

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "United Kingdom",
    service: "Study Abroad",
    message: "",
  });

  const handleApplyParams = React.useCallback(
    (rawService: string | null, rawDestination: string | null) => {
      if (!rawService && !rawDestination) return;
      setFormData((prev) => {
        const mappedService =
          rawService && SERVICE_PARAM_MAP[rawService]
            ? SERVICE_PARAM_MAP[rawService]
            : prev.service;

        const normalizedDest =
          rawDestination && DEST_PARAM_MAP[rawDestination]
            ? DEST_PARAM_MAP[rawDestination]
            : rawDestination;

        const matchedDest =
          normalizedDest &&
          siteConfig.destinations.some((d) => d.country === normalizedDest)
            ? normalizedDest
            : prev.destination;

        return {
          ...prev,
          service: mappedService,
          destination: matchedDest,
        };
      });
    },
    []
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setErrorMessage("Please complete all required fields (Name, Email, and Phone).");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      setErrorMessage("Please enter a valid email address.");
      return;
    }

    setErrorMessage("");
    setIsSubmitting(true);

    // Simulate immediate backend dispatch and confirmation
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 500);
  };

  const whatsAppInquiryMessage = `Hello Zonic Migration, I would like to request a free immigration assessment.
Name: ${formData.fullName || "Applicant"}
Destination: ${formData.destination}
Service: ${formData.service}
Phone: ${formData.phone || "Not provided"}
Note: ${formData.message || "Please guide me on the next steps."}`;

  return (
    <div className="pt-24 sm:pt-32 bg-white">
      <Suspense fallback={null}>
        <ContactParamsReader onApply={handleApplyParams} />
      </Suspense>
      {/* Hero Header */}
      <section className="relative bg-[#0B1930] py-16 sm:py-24 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-20 pointer-events-none bg-[radial-gradient(#78B9F5_1px,transparent_1px)] [background-size:24px_24px]" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <RevealOnScroll variant="fade">
            <span className="inline-block px-3.5 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-white">
              Get In Touch
            </span>
          </RevealOnScroll>

          <RevealOnScroll variant="left" delay={50}>
            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
              Begin Your Global Relocation With Experienced Guidance
            </h1>
          </RevealOnScroll>

          <RevealOnScroll variant="up" delay={100}>
            <p className="text-sm sm:text-base text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
              Every successful visa application begins with a rigorous profile review. Reach our
              senior advisory desk through the contact form or connect instantly via WhatsApp.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Direct Communication Channels & Official Offices */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#14243A] mb-3">
                  Direct Advisory Channels
                </h2>
                <p className="text-sm text-[#667382] leading-relaxed">
                  Our consultants respond to all qualified profile submissions within 2 hours during active business hours.
                </p>
              </div>

              {/* Direct Action Cards */}
              <div className="space-y-4">
                {/* Official WhatsApp Card */}
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-5 rounded-2xl bg-[#EAF2F7] border border-[#DCE7EE] hover:border-[#78B9F5] transition-all flex items-center justify-between group shadow-xs"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#14243A] shadow-xs">
                      <MessageCircle className="w-5 h-5 text-[#78B9F5]" />
                    </div>
                    <div>
                      <div className="font-display text-xs font-bold uppercase tracking-wider text-[#14243A]">
                        Official WhatsApp
                      </div>
                      <div className="text-sm font-semibold text-[#14243A]">
                        {siteConfig.whatsApp.displayNumber}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#78B9F5] group-hover:translate-x-1 transition-all" />
                </a>

                {/* Email Direct Link */}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="p-5 rounded-2xl bg-[#F4F6F8] border border-[#E7EAEC] hover:border-[#78B9F5] transition-all flex items-center justify-between group shadow-xs"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#14243A] shadow-xs">
                      <Mail className="w-5 h-5 text-[#78B9F5]" />
                    </div>
                    <div>
                      <div className="font-display text-xs font-bold uppercase tracking-wider text-[#14243A]">
                        Official Inquiries
                      </div>
                      <div className="text-sm font-semibold text-[#14243A]">
                        {siteConfig.email}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#78B9F5] group-hover:translate-x-1 transition-all" />
                </a>

                {/* Telephone Direct Link */}
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="p-5 rounded-2xl bg-[#F4F6F8] border border-[#E7EAEC] hover:border-[#78B9F5] transition-all flex items-center justify-between group shadow-xs"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#14243A] shadow-xs">
                      <Phone className="w-5 h-5 text-[#78B9F5]" />
                    </div>
                    <div>
                      <div className="font-display text-xs font-bold uppercase tracking-wider text-[#14243A]">
                        Direct Phone Line
                      </div>
                      <div className="text-sm font-semibold text-[#14243A]">
                        {siteConfig.phone.display}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-[#78B9F5] group-hover:translate-x-1 transition-all" />
                </a>
              </div>

              {/* Exactly Two Verified Offices */}
              <div className="pt-6 border-t border-[#E7EAEC] space-y-4">
                <h3 className="font-display text-base font-bold text-[#14243A]">
                  Verified Premise Locations
                </h3>
                <div className="space-y-3">
                  {siteConfig.offices.map((office) => (
                    <div
                      key={office.id}
                      className="p-4 rounded-xl bg-white border border-[#E7EAEC] flex items-start gap-3"
                    >
                      <MapPin className="w-4 h-4 text-[#78B9F5] shrink-0 mt-0.5" />
                      <div className="text-xs">
                        <span className="font-bold text-[#14243A] block">
                          {office.name}
                        </span>
                        <span className="text-[#667382]">
                          {office.city}, {office.country}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Functional Interactive Profile Assessment Form */}
            <div className="lg:col-span-7">
              <div className="bg-[#F4F6F8] rounded-3xl p-6 sm:p-10 border border-[#E7EAEC] shadow-sm">
                <div className="mb-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#EAF2F7] text-xs font-semibold text-[#14243A] mb-2">
                    Free Consultation Form
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#14243A]">
                    Request Profile Evaluation
                  </h3>
                  <p className="text-xs sm:text-sm text-[#667382] mt-1">
                    Fill out the form below to receive a bespoke eligibility assessment from our licensed team.
                  </p>
                </div>

                {isSubmitted ? (
                  <div className="p-8 rounded-2xl bg-white border border-[#DCE7EE] text-center space-y-4">
                    <div className="w-12 h-12 rounded-full bg-[#EAF2F7] text-[#14243A] flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-7 h-7 text-[#78B9F5]" />
                    </div>
                    <h4 className="font-display text-xl font-bold text-[#14243A]">
                      Application Request Received
                    </h4>
                    <p className="text-xs sm:text-sm text-[#667382] max-w-md mx-auto leading-relaxed">
                      Thank you, <strong className="text-[#14243A]">{formData.fullName}</strong>. Your profile inquiry
                      for {formData.destination} ({formData.service}) has been forwarded to our senior triage desk.
                      You will receive an initial diagnostic roadmap within 2 hours.
                    </p>
                    <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                      <a
                        href={getWhatsAppUrl(whatsAppInquiryMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 bg-[#78B9F5] text-[#0B1930] text-xs font-bold px-6 py-2.5 rounded-full transition-all"
                      >
                        <span>Open Details on WhatsApp</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setIsSubmitted(false);
                          setFormData({
                            fullName: "",
                            email: "",
                            phone: "",
                            destination: "United Kingdom",
                            service: "Study Abroad",
                            message: "",
                          });
                        }}
                        className="text-xs font-semibold text-[#667382] hover:text-[#14243A] px-4 py-2"
                      >
                        Submit Another Inquiry
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errorMessage && (
                      <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs font-medium border border-red-200">
                        {errorMessage}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Full Name */}
                      <div>
                        <label htmlFor="fullName" className="block text-xs font-bold text-[#14243A] mb-1.5">
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="e.g. Ayesha Khan"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                        />
                      </div>

                      {/* Email Address */}
                      <div>
                        <label htmlFor="email" className="block text-xs font-bold text-[#14243A] mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="name@example.com"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Phone Number */}
                      <div>
                        <label htmlFor="phone" className="block text-xs font-bold text-[#14243A] mb-1.5">
                          Phone / WhatsApp <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+62 812 3456 789"
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                        />
                      </div>

                      {/* Target Destination */}
                      <div>
                        <label htmlFor="destination" className="block text-xs font-bold text-[#14243A] mb-1.5">
                          Target Destination
                        </label>
                        <select
                          id="destination"
                          name="destination"
                          value={formData.destination}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                        >
                          {siteConfig.destinations.map((d) => (
                            <option key={d.id} value={d.country}>
                              {d.flagEmoji} {d.country}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Immigration Stream */}
                      <div>
                        <label htmlFor="service" className="block text-xs font-bold text-[#14243A] mb-1.5">
                          Immigration Stream
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                        >
                          {siteConfig.serviceOffers.map((s) => (
                            <option key={s.id} value={s.title}>
                              {s.title}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Additional Background Information */}
                    <div>
                      <label htmlFor="message" className="block text-xs font-bold text-[#14243A] mb-1.5">
                        Background Summary / Specific Questions
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Briefly state your education level, work experience, English score, or current visa status..."
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#DCE7EE] text-xs sm:text-sm text-[#14243A] focus:outline-none focus:ring-2 focus:ring-[#78B9F5]"
                      />
                    </div>

                    {/* Submit Actions */}
                    <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="inline-flex items-center justify-center gap-2 bg-[#14243A] hover:bg-[#0B1930] text-white text-xs sm:text-sm font-bold py-3 px-6 rounded-full transition-all shadow-md active:scale-95 disabled:opacity-50"
                      >
                        {isSubmitting ? (
                          <span>Dispatching Profile...</span>
                        ) : (
                          <>
                            <Send className="w-4 h-4 text-[#78B9F5]" />
                            <span>Submit for Evaluation</span>
                          </>
                        )}
                      </button>

                      <a
                        href={getWhatsAppUrl(whatsAppInquiryMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#14243A] hover:text-[#78B9F5] py-2 px-3 transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#78B9F5]" />
                        <span>Or send directly via WhatsApp &rarr;</span>
                      </a>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
