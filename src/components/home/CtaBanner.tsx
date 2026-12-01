"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

export default function CtaBanner() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const listener = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };

    mediaQuery.addEventListener("change", listener);
    return () => mediaQuery.removeEventListener("change", listener);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      if (prefersReducedMotion) {
        videoRef.current.pause();
      } else {
        videoRef.current.play().catch(() => {
          // Autoplay policy fallback
        });
      }
    }
  }, [prefersReducedMotion]);

  return (
    <section id="cta" className="relative py-16 sm:py-24 bg-[#0B1930] text-white overflow-hidden">
      {/* Moving Video Background Container */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {!prefersReducedMotion ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/cta/airplane-sunset-clouds.webp"
            className="w-full h-full object-cover object-center filter brightness-90 contrast-110"
          >
            <source src="/videos/airplane-clouds.webm" type="video/webm" />
          </video>
        ) : (
          <Image
            src="/images/cta/airplane-sunset-clouds.webp"
            alt="Airplane wing over sunset clouds"
            fill
            className="object-cover object-center"
            sizes="100vw"
          />
        )}

        {/* Cinematic Dark Navy Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B1930]/90 via-[#0B1930]/75 to-[#0B1930]/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0B1930] via-transparent to-[#0B1930]/60" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-6">
        {/* Badge Line Accent */}
        <RevealOnScroll variant="fade">
          <div className="inline-flex items-center gap-3">
            <span className="w-8 h-0.5 bg-[#78B9F5]" />
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-gray-200">
              Your Global Journey Awaits
            </span>
            <span className="w-8 h-0.5 bg-[#78B9F5]" />
          </div>
        </RevealOnScroll>

        {/* Headline */}
        <RevealOnScroll variant="left" delay={50}>
          <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-tight text-balance">
            Ready to Start Your{" "}
            <span className="text-[#78B9F5]">Global Journey?</span>
          </h2>
        </RevealOnScroll>

        {/* Short Supporting Text */}
        <RevealOnScroll variant="up" delay={100}>
          <p className="text-sm sm:text-base lg:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed text-pretty font-normal">
            Book a consultation with our team and discover the right pathway for your future.
          </p>
        </RevealOnScroll>

        {/* CTA Button */}
        <RevealOnScroll variant="up" delay={150}>
          <div className="pt-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#78B9F5] hover:bg-[#5EA7EE] text-[#0B1930] text-xs sm:text-sm font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl active:scale-95 group"
            >
              <span>Book a Free Consultation</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
