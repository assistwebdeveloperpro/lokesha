import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { ReviewFormCard } from "@/components/landing/review/ReviewFormCard";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Give Us Your Review | Lokesha - Property Listings",
  ogTitle: "Give Us Your Review",
  description: "Share your experience with Lokesha. Your feedback helps us improve for everyone.",
  path: "/review",
});

export default function ReviewPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="w-full flex-1">
        <ReviewFormCard />
      </main>
    </div>
  );
}
