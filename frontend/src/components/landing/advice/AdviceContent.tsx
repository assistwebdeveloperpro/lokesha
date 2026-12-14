import { AdviceCtaSection } from "./AdviceCtaSection";
import { AdviceEmiCalculatorSection } from "./AdviceEmiCalculatorSection";
import { AdviceGuidesSection } from "./AdviceGuidesSection";
import { AdviceHeroSection } from "./AdviceHeroSection";
import { AdviceStepsSection } from "./AdviceStepsSection";

export function AdviceContent() {
  return (
    <>
      <AdviceHeroSection />
      <AdviceGuidesSection />
      <AdviceEmiCalculatorSection />
      <AdviceStepsSection />
      <AdviceCtaSection />
    </>
  );
}
