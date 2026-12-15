import Header from "@/components/shared/layout/Header";
import { SitemapCitySkeleton } from "@/components/landing/sitemap/SitemapSkeleton";

export default function CitySitemapLoading() {
  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col">
        <SitemapCitySkeleton />
      </main>
    </div>
  );
}
