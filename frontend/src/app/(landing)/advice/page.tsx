import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { AdviceContent } from "@/components/landing/advice/AdviceContent";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Lokesha Advice | Property Guides & EMI Calculator",
  ogTitle: "Lokesha Advice",
  description:
    "Practical guides for buying, renting, home loans and legal checks, plus a free home loan EMI calculator from Lokesha.",
  path: "/advice",
});

export default function AdvicePage() {
  return (
    <div className="flex min-h-full w-full flex-1 shrink-0 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <AdviceContent />
      </main>
    </div>
  );
}
