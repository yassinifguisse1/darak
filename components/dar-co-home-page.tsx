import { HomeCitiesSection } from "./dar-co/home-cities-section";
import { HomeFaqSection } from "./dar-co/home-faq-section";
import { HomeFeaturedPropertiesSection } from "./dar-co/home-featured-properties-section";
import { HomeHeroSection } from "./dar-co/home-hero-section";
import { HomeOwnerCtaSection } from "./dar-co/home-owner-cta-section";
import { HomePropertyTypesSection } from "./dar-co/home-property-types-section";
import { HomeWhyUsSection } from "./dar-co/home-why-us-section";

export function DarCoHomePage() {
  return (
    <main className="bg-surface">
      <div className="relative bg-surface">
        <HomeHeroSection />
        <HomePropertyTypesSection />
      </div>
      <HomeFeaturedPropertiesSection />
      <HomeCitiesSection />
      <HomeWhyUsSection />
      <HomeFaqSection />
      <HomeOwnerCtaSection />
    </main>
  );
}
