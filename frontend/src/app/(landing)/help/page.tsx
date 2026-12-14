import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { HelpContent } from "@/components/landing/help/HelpContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Help Center | Lokesha - Property Listings",
  ogTitle: "Help Center",
  description:
    "Find answers about searching, posting and managing properties on Lokesha, or reach our support team by phone, email or enquiry form.",
  path: "/help",
});

export default function HelpPage() {
  return (
    <div className="flex min-h-full w-full flex-1 shrink-0 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <HelpContent />
      </main>
    </div>
  );
}
