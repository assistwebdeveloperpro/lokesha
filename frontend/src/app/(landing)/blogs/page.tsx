import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { BlogsComingSoon } from "@/components/landing/blogs/BlogsComingSoon";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Blogs | Lokesha - Property Listings",
  ogTitle: "Blogs",
  description: "Real estate insights and the latest property updates from Lokesha are coming soon.",
  path: "/blogs",
});

export default function BlogsPage() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col">
        <BlogsComingSoon />
      </main>
    </div>
  );
}
