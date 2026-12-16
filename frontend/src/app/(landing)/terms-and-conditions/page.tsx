import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { TermsContent } from "@/components/landing/terms-and-conditions/TermsContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions | Lokesha - Property Listings",
  ogTitle: "Terms & Conditions",
  description:
    "Read the terms that govern your use of Lokesha Realty, including listings, paid services, user responsibilities and dispute resolution.",
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <TermsContent />
      </main>
    </div>
  );
}
