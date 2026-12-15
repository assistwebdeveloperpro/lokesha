import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { RequirementContent } from "@/components/landing/requirement/RequirementContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Share Your Requirement | Lokesha - Property Listings",
  ogTitle: "Share Your Requirement",
  description:
    "Tell us the city, locality, budget and property type you are looking for and Lokesha will connect you with matching sellers.",
  path: "/requirement",
});

export default function RequirementPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <RequirementContent />
      </main>
    </div>
  );
}
