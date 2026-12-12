import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { CompanyIntroSection } from "@/components/home/CompanyIntroSection";
import { ServicesShowcaseSection } from "@/components/home/ServicesShowcaseSection";
import { ApproachSection } from "@/components/home/ApproachSection";
import { PropertiesShowcaseSection } from "@/components/home/PropertiesShowcaseSection";
import { WhyRegalCrestSection } from "@/components/home/WhyRegalCrestSection";
import { ClosingCta } from "@/components/sections/ClosingCta";

export const metadata: Metadata = {
  title: "Regal Crest Realty | Property decisions, made with clarity.",
  description:
    "Regal Crest Realty is a Nigerian real estate company offering property acquisition, real estate advisory, property sales and marketing, and investment opportunity assessment.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CompanyIntroSection />
      <ServicesShowcaseSection />
      <ApproachSection />
      <PropertiesShowcaseSection />
      <WhyRegalCrestSection />
      <ClosingCta />
    </>
  );
}
