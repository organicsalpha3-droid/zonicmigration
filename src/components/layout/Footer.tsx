import React from "react";
import Link from "next/link";
import Image from "next/image";
import { siteConfig } from "@/config/site";
import { Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer id="footer" className="bg-[#0B1930] text-white pt-12 sm:pt-16 pb-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 4-Column Layout Matching Approved Footer Mockup */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 pb-10 sm:pb-12">
          {/* Column 1: Brand & Tagline - lg:col-span-4 */}
          <div className="lg:col-span-4 lg:pr-8 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0">
                <Image
                  src="/images/logo-mark.png"
                  alt="Zonic Migration Logo"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold tracking-tight text-white leading-tight">
                  Zonic <span className="text-[#78B9F5] font-medium">Migration</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gray-300 font-semibold -mt-0.5">
                  Immigration Consultancy
                </span>
              </div>
            </Link>

            <p className="text-xs sm:text-sm text-gray-300 font-normal">
              Your Global Future, Approved.
            </p>
          </div>

          {/* Column 2: Quick Links - lg:col-span-2 */}
          <div className="lg:col-span-2 lg:border-l lg:border-white/10 lg:pl-8 space-y-3">
            <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Our Services - lg:col-span-3 */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8 space-y-3">
            <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
              Our Services
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li>
                <Link href="/services/study-abroad" className="hover:text-white transition-colors">
                  Study
                </Link>
              </li>
              <li>
                <Link href="/services/work-pr" className="hover:text-white transition-colors">
                  Work & PR
                </Link>
              </li>
              <li>
                <Link href="/services/business-immigration" className="hover:text-white transition-colors">
                  Business
                </Link>
              </li>
              <li>
                <Link href="/services/visit" className="hover:text-white transition-colors">
                  Tourist
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Us - lg:col-span-3 */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8 space-y-3">
            <h4 className="text-xs sm:text-sm font-bold text-white tracking-wide">
              Contact Us
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-gray-300">
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Mail className="w-4 h-4 text-[#78B9F5] shrink-0" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone.primary}`}
                  className="flex items-center gap-2.5 hover:text-white transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#78B9F5] shrink-0" />
                  <span>{siteConfig.phone.display}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Legal Links */}
        <div className="pt-6 sm:pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; 2025 Zonic Migration. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <span className="text-white/20">|</span>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
