import HeroSection from "@/components/landing/HeroSection";
import LogoCloud from "@/components/landing/LogoCloud";
import FeaturesSection from "@/components/landing/FeaturesSection";
import RolesSection from "@/components/landing/RolesSection";
import PricingSection from "@/components/PricingSection";
import CTASection from "@/components/landing/CTASection";
import Footer from "@/components/landing/Footer";
import {
  SectionLabel,
  SectionHeading,
} from "@/components/reusables";

export default function LandingPage() {
  return (
    <div className="bg-black overflow-x-hidden">
      {/* HERO */}
      <HeroSection />

      {/* LOGOS */}
      <LogoCloud />

      {/* FEATURES */}
      <FeaturesSection />

      {/* ROLES */}
      <RolesSection />

      {/* PRICING */}
      <section className="relative z-10 pb-28 max-w-5xl mx-auto px-6">
        <div className="text-center mb-16">
          <SectionLabel>Pricing</SectionLabel>
          <SectionHeading
            gray="Simple, transparent"
            gold="credit-based plans"
          />
          <p className="text-stone-400 mt-3 text-sm">
            Each credit = one session. Unused credits roll over.
          </p>
        </div>

        <PricingSection />
      </section>

      {/* CTA */}
      <CTASection />

      {/* FOOTER */}
      <Footer />
    </div>
  );
}