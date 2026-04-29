"use client";

import Header from "@/components/Header";
import Hero from "@/components/Hero";
import WhySection from "@/components/WhySection";
import StepsSection from "@/components/StepsSection";
import MethodologySection from "@/components/MethodologySection";
import ScheduleSection from "@/components/ScheduleSection";
import RadarSection from "@/components/RadarSection";
import IndicatorsSection from "@/components/IndicatorsSection";
import TeamSection from "@/components/TeamSection";
import RisksSection from "@/components/RisksSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";

export default function Home() {
  return (
    <>
      <ScrollReveal />
      <Header />
      <main>
        <Hero />
        <WhySection />
        <StepsSection />
        <MethodologySection />
        <ScheduleSection />
        <RadarSection />
        <IndicatorsSection />
        <TeamSection />
        <RisksSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
