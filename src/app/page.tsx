import React from "react";
import Hero from "@/components/home/Hero";
import AboutSection from "@/components/home/AboutSection";
import ServicesGrid from "@/components/home/ServicesGrid";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import ProcessTimeline from "@/components/home/ProcessTimeline";
import OfficesSection from "@/components/home/OfficesSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import DestinationsExplorer from "@/components/home/DestinationsExplorer";
import CtaBanner from "@/components/home/CtaBanner";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <Hero />

      {/* Section 2: About Zonic Migration */}
      <AboutSection />

      {/* Section 3: What We Offer */}
      <ServicesGrid />

      {/* Section 4: Why Choose Zonic */}
      <WhyChooseUs />

      {/* Section 5: Our Process */}
      <ProcessTimeline />

      {/* Section 6: Our Global Presence */}
      <OfficesSection />

      {/* Section 7: Testimonials */}
      <TestimonialsSection />

      {/* Section 8: Migrate to Your Dream Country */}
      <DestinationsExplorer />

      {/* Section 9: Consultation CTA Banner with Video Background */}
      <CtaBanner />
    </>
  );
}
