import type { Metadata } from "next";
import Header from "@/components/shared/layout/Header";
import { SitemapContent } from "@/components/landing/sitemap/SitemapContent";
import {
  loadCityProperties,
  loadCitySitemap,
  loadSitemapCities,
} from "@/components/landing/sitemap/loadSitemap";
import { findCityBySlug } from "@/lib/sitemap/sitemapData";
import { isSitemapDeal } from "@/lib/sitemap/sitemapGroups";
import { buildPageMetadata } from "@/lib/seo/pageMetadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Sitemap | Lokesha - Property Listings",
  ogTitle: "Sitemap",
  description:
    "Browse every section of Lokesha. Explore property for sale, rent and lease by city, BHK, locality, project and developer, plus all our pages in one place.",
  path: "/sitemap",
});

// Rendered per request so a build never freezes an empty directory; fetches are cached
export const dynamic = "force-dynamic";

type SitemapPageProps = {
  searchParams: Promise<{ city?: string; deal?: string }>;
};

export default async function SitemapPage({ searchParams }: SitemapPageProps) {
  const [{ city: citySlug, deal }, cities] = await Promise.all([
    searchParams,
    loadSitemapCities(),
  ]);
  const activeCity =
    (citySlug ? findCityBySlug(cities, citySlug) : undefined) ?? cities[0];

  const data = activeCity ? await loadCitySitemap(activeCity.slug) : null;
  const properties = activeCity
    ? await loadCityProperties(activeCity.name, 1)
    : { links: [], total: 0 };

  return (
    <div className="flex w-full flex-1 flex-col bg-white font-sans">
      <Header fixed />
      <main className="flex w-full flex-1 flex-col bg-slate-50">
        <SitemapContent
          cities={cities}
          activeCity={activeCity}
          deal={isSitemapDeal(deal) ? deal : undefined}
          data={data}
          propertyLinks={properties.links}
          propertyTotal={properties.total}
        />
      </main>
    </div>
  );
}
