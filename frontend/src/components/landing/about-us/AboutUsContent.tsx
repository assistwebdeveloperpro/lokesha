import { AboutFaqSection } from "./AboutFaqSection";
import { AboutHeroSection } from "./AboutHeroSection";
import { AboutOpportunitySection } from "./AboutOpportunitySection";
import { AboutValuesSection } from "./AboutValuesSection";
import { AboutVisionSection } from "./AboutVisionSection";

export function AboutUsContent() {
  return (
    <>
      <AboutHeroSection />
      <AboutVisionSection />
      <AboutFaqSection />
      <AboutValuesSection />
      <AboutOpportunitySection />
    </>
  );
}
