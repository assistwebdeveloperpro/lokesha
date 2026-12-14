import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { AboutUsContent } from "@/components/landing/about-us/AboutUsContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us | Lokesha - Property Listings",
  ogTitle: "About Us",
  description:
    "Learn about Lokesha, our vision and the values behind a simple, transparent way to buy, rent and sell property across India.",
  path: "/about-us",
});

export default function AboutUsPage() {
  return (
    <div className="flex min-h-full w-full flex-1 shrink-0 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <AboutUsContent />
      </main>
    </div>
  );
}
