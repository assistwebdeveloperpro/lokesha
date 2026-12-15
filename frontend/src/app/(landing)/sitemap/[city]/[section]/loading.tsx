import Header from "@/components/shared/layout/Header";
import { SitemapSectionSkeleton } from "@/components/landing/sitemap/SitemapSkeleton";

export default function SectionSitemapLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col">
        <SitemapSectionSkeleton />
      </main>
    </div>
  );
}
