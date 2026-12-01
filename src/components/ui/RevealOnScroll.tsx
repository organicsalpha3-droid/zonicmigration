"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number; // milliseconds
  variant?: "up" | "left" | "right" | "fade" | "scale";
  threshold?: number;
  as?: "div" | "section" | "article" | "li" | "span";
}

export default function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  variant = "up",
  threshold = 0.05,
  as: Component = "div",
}: RevealOnScrollProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // If user prefers reduced motion, reveal immediately without animation
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsVisible(true);
      return;
    }

    const element = ref.current;
    if (!element) return;

    // If element is already in the viewport on mount, reveal it immediately
    const rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight + 80 && rect.bottom > -80) {
      setIsVisible(true);
      return;
    }

    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: "0px 0px 100px 0px",
      }
    );

    observer.observe(element);

    // Liveness fallback: ensure element is never stuck hidden
    const fallbackTimer = setTimeout(() => {
      setIsVisible(true);
    }, 1200);

    return () => {
      clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [threshold]);

  const variantClass =
    variant === "left"
      ? "reveal-left"
      : variant === "right"
      ? "reveal-right"
      : variant === "fade"
      ? "reveal-fade"
      : variant === "scale"
      ? "reveal-scale"
      : "";

  return (
    <Component
      ref={ref as any}
      style={{
        transitionDelay: isVisible ? `${delay}ms` : "0ms",
      }}
      className={`reveal-init ${variantClass} ${
        isVisible ? "reveal-active" : ""
      } ${className}`}
    >
      {children}
    </Component>
  );
}
