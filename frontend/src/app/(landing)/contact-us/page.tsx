import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { ContactUsContent } from "@/components/landing/contact-us/ContactUsContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us | Lokesha - Property Listings",
  ogTitle: "Contact Us",
  description:
    "Questions about buying, renting or posting a property? Reach the Lokesha team by phone, email or our quick enquiry form.",
  path: "/contact-us",
});

export default function ContactUsPage() {
  return (
    <div className="flex min-h-full w-full flex-1 shrink-0 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <ContactUsContent />
      </main>
    </div>
  );
}
