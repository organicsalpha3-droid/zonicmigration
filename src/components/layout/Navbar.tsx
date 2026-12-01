"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/config/site";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on path change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Navbar theme based on page and scroll position
  const isDarkNav = isHome && !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-[#0B1930]/95 backdrop-blur-md border-b border-white/10 shadow-lg py-3"
            : isDarkNav
            ? "bg-transparent py-4 sm:py-6"
            : "bg-[#0B1930]/95 backdrop-blur-md border-b border-white/10 py-3"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Glass-style pill navbar wrapper matching approved design */}
          <div
            className={`flex items-center justify-between transition-all duration-300 ${
              isDarkNav
                ? "bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-5 sm:px-7 py-3 shadow-xl"
                : "rounded-full px-2 sm:px-4 py-1"
            }`}
          >
            {/* Brand Logo */}
            <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group">
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 shrink-0 transition-transform duration-300 group-hover:scale-105">
                <Image
                  src="/images/logo-mark.png"
                  alt="Zonic Migration Logo"
                  fill
                  className="object-contain"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-base sm:text-lg font-bold tracking-tight text-white leading-tight">
                  Zonic <span className="text-[#78B9F5] font-medium">Migration</span>
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gray-300 font-semibold -mt-0.5">
                  Immigration Consultancy
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-7">
              {siteConfig.navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-xs sm:text-sm font-medium transition-colors relative py-1 ${
                      isActive
                        ? "text-white font-semibold"
                        : "text-gray-200 hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#78B9F5] rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right Action: Free Assessment CTA Button */}
            <div className="hidden sm:flex items-center gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 bg-[#0B1930] hover:bg-[#14243A] text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-white/20 transition-all duration-200 shadow-md hover:border-white/40 active:scale-95"
              >
                <span>Free Assessment</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#78B9F5]" />
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex lg:hidden">
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-2 text-white hover:text-[#78B9F5] transition-colors rounded-lg"
                aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0B1930]/95 backdrop-blur-xl pt-24 pb-8 px-6 flex flex-col justify-between animate-in fade-in duration-200 lg:hidden">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold px-3">
              Navigation
            </p>
            <nav className="flex flex-col space-y-1">
              {siteConfig.navLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`px-3 py-3 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? "bg-white/10 text-white font-semibold"
                        : "text-gray-300 hover:bg-white/5 hover:text-white"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-[#78B9F5]" />}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-4 pt-6 border-t border-white/10">
            <Link
              href="/contact"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-sm font-bold py-3.5 px-6 rounded-full transition-all shadow-lg active:scale-95"
            >
              <span>Book Free Consultation</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <div className="text-center text-xs text-gray-400">
              <span>Official WhatsApp: {siteConfig.whatsApp.displayNumber}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
