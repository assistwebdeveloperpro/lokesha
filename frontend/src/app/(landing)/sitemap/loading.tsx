import Header from "@/components/shared/layout/Header";
import { SitemapSkeleton } from "@/components/landing/sitemap/SitemapSkeleton";

export default function SitemapLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col">
        <SitemapSkeleton />
      </main>
    </div>
  );
}
