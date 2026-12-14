import { HelpCenterSection } from "./HelpCenterSection";
import { HelpHeroSection } from "./HelpHeroSection";
import { HelpSupportSection } from "./HelpSupportSection";

export function HelpContent() {
  return (
    <>
      <HelpHeroSection />
      <HelpCenterSection />
      <HelpSupportSection />
    </>
  );
}
