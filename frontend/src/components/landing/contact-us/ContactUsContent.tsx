import { ContactCtaSection } from "./ContactCtaSection";
import { ContactFormSection } from "./ContactFormSection";
import { ContactHeroSection } from "./ContactHeroSection";

export function ContactUsContent() {
  return (
    <>
      <ContactHeroSection />
      <ContactFormSection />
      <ContactCtaSection />
    </>
  );
}
